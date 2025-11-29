import emailjs from '@emailjs/browser';

// EmailJS configuration (same as your contact form)
const EMAIL_CONFIG = {
  SERVICE_ID: 'service_dex8tni',
  WELCOME_TEMPLATE_ID: 'template_newsletter_welcome', // You'll need to create this
  NOTIFICATION_TEMPLATE_ID: 'template_newsletter_notify', // You'll need to create this
  PUBLIC_KEY: 'MOpH-ocDt-ksQ-1Z4'
};

// Send welcome email to new subscriber
export const sendWelcomeEmail = async (subscriberData) => {
  try {
    const templateParams = {
      to_name: subscriberData.subscriberName || 'Subscriber',
      to_email: subscriberData.email,
      from_name: 'Ethical Backlinks Team',
      subject: 'Welcome to Ethical Backlinks Newsletter!',
      unsubscribe_link: subscriberData.unsubscribeLink,
      reply_to: 'noreply@ethicalbacklinks.com',
      current_year: new Date().getFullYear().toString(),
    };

    const result = await emailjs.send(
      EMAIL_CONFIG.SERVICE_ID,
      EMAIL_CONFIG.WELCOME_TEMPLATE_ID,
      templateParams,
      EMAIL_CONFIG.PUBLIC_KEY
    );

    return { success: true, result };
  } catch (error) {
    console.error('Failed to send welcome email:', error);
    return { success: false, error: error.message };
  }
};

// Send new article notification to subscriber
export const sendArticleNotification = async (subscriberData, articleData) => {
  try {
    const templateParams = {
      to_name: subscriberData.name || 'Subscriber',
      to_email: subscriberData.email,
      from_name: 'Ethical Backlinks Team',
      subject: `New Article: ${articleData.title}`,
      article_title: articleData.title,
      article_excerpt: articleData.excerpt || '',
      article_url: articleData.url,
      unsubscribe_link: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ethicalbacklinks.com'}/unsubscribe?token=${subscriberData.unsubscribeToken}&email=${encodeURIComponent(subscriberData.email)}`,
      reply_to: 'noreply@ethicalbacklinks.com',
      current_year: new Date().getFullYear().toString(),
    };

    const result = await emailjs.send(
      EMAIL_CONFIG.SERVICE_ID,
      EMAIL_CONFIG.NOTIFICATION_TEMPLATE_ID,
      templateParams,
      EMAIL_CONFIG.PUBLIC_KEY
    );

    return { success: true, result };
  } catch (error) {
    console.error('Failed to send article notification:', error);
    return { success: false, error: error.message };
  }
};

// Batch send notifications with rate limiting (client-side)
export const sendBatchNotifications = async (subscribers, articleData, batchSize = 5, delayMs = 2000) => {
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