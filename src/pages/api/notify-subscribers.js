import { createHash } from 'crypto';
import fs from 'fs';
import path from 'path';

const SUBSCRIBERS_FILE = path.join(process.cwd(), 'data', 'subscribers.json');

// Read active subscribers from file
const getActiveSubscribers = () => {
  try {
    if (fs.existsSync(SUBSCRIBERS_FILE)) {
      const data = fs.readFileSync(SUBSCRIBERS_FILE, 'utf8');
      const subscribers = JSON.parse(data);
      return subscribers.filter(sub => sub.active);
    }
  } catch (error) {
    console.error('Error reading subscribers file:', error);
  }
  return [];
};

// Generate unsubscribe token
const generateUnsubscribeToken = (email) => {
  const secret = process.env.UNSUBSCRIBE_SECRET || 'ethicalbacklinks-unsubscribe-secret';
  return createHash('sha256').update(email + secret).digest('hex');
};

// Send email to subscriber (integrate with your email service)
const sendArticleNotification = async (subscriber, articleData) => {
  const unsubscribeLink = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ethicalbacklinks.com'}/unsubscribe?token=${subscriber.unsubscribeToken}&email=${encodeURIComponent(subscriber.email)}`;
  
  // Email content
  const emailSubject = `New Article: ${articleData.title}`;
  const emailBody = `
    Hi ${subscriber.name || 'there'},

    We've published a new article that you might find interesting:

    📄 "${articleData.title}"
    
    ${articleData.excerpt}

    Read the full article: ${articleData.url}

    ---
    
    Best regards,
    The Ethical Backlinks Team

    Unsubscribe: ${unsubscribeLink}
  `;

  // For now, we'll log the email that would be sent

  // TODO: Integrate with actual email service (EmailJS, SendGrid, Mailgun, etc.)
  // Example with SendGrid:
  /*
  try {
    await sgMail.send({
      to: subscriber.email,
      from: 'noreply@ethicalbacklinks.com',
      subject: emailSubject,
      text: emailBody,
      html: `
        <div style="max-width: 600px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif;">
          <h2 style="color: #054ADA;">New Article from Ethical Backlinks</h2>
          <p>Hi ${subscriber.name || 'there'},</p>
          <p>We've published a new article that you might find interesting:</p>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0;">
            <h3 style="margin: 0 0 10px 0; color: #1a1a1a;">${articleData.title}</h3>
            <p style="margin: 0; color: #666;">${articleData.excerpt}</p>
          </div>
          
          <a href="${articleData.url}" style="display: inline-block; background: linear-gradient(45deg, #F80, #FFB84D); color: white; padding: 12px 24px; text-decoration: none; border-radius: 25px; font-weight: 600;">Read Full Article</a>
          
          <hr style="margin: 40px 0; border: none; border-top: 1px solid #eee;">
          
          <p style="font-size: 14px; color: #888;">
            Best regards,<br>
            The Ethical Backlinks Team
          </p>
          
          <p style="font-size: 12px; color: #999;">
            <a href="${unsubscribeLink}" style="color: #999;">Unsubscribe from these emails</a>
          </p>
        </div>
      `
    });
    return true;
  } catch (error) {
    console.error('Failed to send email to', subscriber.email, error);
    return false;
  }
  */
  
  return true; // Return true for now
};

// Batch send notifications with rate limiting
const sendBatchNotifications = async (subscribers, articleData, batchSize = 10, delayMs = 1000) => {
  const results = [];
  
  for (let i = 0; i < subscribers.length; i += batchSize) {
    const batch = subscribers.slice(i, i + batchSize);
    
    const batchPromises = batch.map(subscriber => 
      sendArticleNotification(subscriber, articleData)
    );
    
    const batchResults = await Promise.allSettled(batchPromises);
    results.push(...batchResults);
    
    // Add delay between batches to avoid rate limiting
    if (i + batchSize < subscribers.length) {
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }
  
  return results;
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Simple API key authentication
    const apiKey = req.headers['x-api-key'];
    const expectedApiKey = process.env.NOTIFICATION_API_KEY || 'your-secret-api-key';
    
    if (apiKey !== expectedApiKey) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { title, excerpt, slug, url } = req.body;

    // Validation
    if (!title || !slug) {
      return res.status(400).json({ error: 'Title and slug are required' });
    }

    const articleData = {
      title,
      excerpt: excerpt || '',
      url: url || `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ethicalbacklinks.com'}/blog/${slug}`,
      slug
    };

    // Get active subscribers
    const subscribers = getActiveSubscribers();
    
    if (subscribers.length === 0) {
      return res.status(200).json({ 
        message: 'No active subscribers to notify',
        subscriberCount: 0 
      });
    }


    // Send notifications in batches
    const results = await sendBatchNotifications(subscribers, articleData);
    
    // Count successes and failures
    const successful = results.filter(result => result.status === 'fulfilled').length;
    const failed = results.filter(result => result.status === 'rejected').length;

    res.status(200).json({
      message: 'Notification process completed',
      subscriberCount: subscribers.length,
      successful,
      failed,
      article: {
        title: articleData.title,
        url: articleData.url
      }
    });

  } catch (error) {
    console.error('Notification error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

// Usage example:
// POST /api/notify-subscribers
// Headers: { "x-api-key": "your-secret-api-key" }
// Body: {
//   "title": "New Article Title",
//   "excerpt": "Article excerpt or description",
//   "slug": "article-slug"
// }