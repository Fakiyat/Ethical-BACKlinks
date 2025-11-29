import { createHash } from 'crypto';
import fs from 'fs';
import path from 'path';

// Simple file-based storage for subscribers
const SUBSCRIBERS_FILE = path.join(process.cwd(), 'data', 'subscribers.json');

// Ensure data directory exists
const ensureDataDirectory = () => {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
};

// Read subscribers from file
const readSubscribers = () => {
  ensureDataDirectory();
  try {
    if (fs.existsSync(SUBSCRIBERS_FILE)) {
      const data = fs.readFileSync(SUBSCRIBERS_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error reading subscribers file:', error);
  }
  return [];
};

// Write subscribers to file
const writeSubscribers = (subscribers) => {
  ensureDataDirectory();
  try {
    fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing subscribers file:', error);
    return false;
  }
};

// Generate unsubscribe token
const generateUnsubscribeToken = (email) => {
  const secret = process.env.UNSUBSCRIBE_SECRET || 'ethicalbacklinks-unsubscribe-secret';
  return createHash('sha256').update(email + secret).digest('hex');
};

// Email validation
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Send welcome email using EmailJS
const sendWelcomeEmail = async (email, subscriberName, unsubscribeToken) => {
  try {
    // We'll use fetch to call our EmailJS endpoint from the server
    const unsubscribeLink = `${process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ethicalbacklinks.com'}/unsubscribe?token=${unsubscribeToken}&email=${encodeURIComponent(email)}`;
    
    // For server-side, we'll store the email details and send via frontend
    // Return the email data to be sent by the frontend
    return {
      email,
      subscriberName,
      unsubscribeLink,
      shouldSendEmail: true
    };
  } catch (error) {
    console.error('Error preparing welcome email:', error);
    return { shouldSendEmail: false };
  }
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, name } = req.body;

    // Validation
    if (!email || !isValidEmail(email)) {
      return res.status(400).json({ error: 'Valid email address is required' });
    }

    const subscribers = readSubscribers();
    
    // Check if already subscribed
    const existingSubscriber = subscribers.find(sub => sub.email.toLowerCase() === email.toLowerCase());
    if (existingSubscriber) {
      return res.status(400).json({ error: 'Email is already subscribed' });
    }

    // Generate unsubscribe token
    const unsubscribeToken = generateUnsubscribeToken(email);

    // Add new subscriber
    const newSubscriber = {
      id: Date.now().toString(),
      email: email.toLowerCase(),
      name: name || '',
      subscribedAt: new Date().toISOString(),
      unsubscribeToken,
      active: true
    };

    subscribers.push(newSubscriber);

    // Save to file
    const saved = writeSubscribers(subscribers);
    if (!saved) {
      return res.status(500).json({ error: 'Failed to save subscription' });
    }

    // Prepare welcome email data
    const emailData = await sendWelcomeEmail(email, name, unsubscribeToken);

    res.status(200).json({ 
      message: 'Successfully subscribed to newsletter!',
      email: email,
      emailData: emailData // Send email data to frontend for EmailJS
    });

  } catch (error) {
    console.error('Subscription error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}