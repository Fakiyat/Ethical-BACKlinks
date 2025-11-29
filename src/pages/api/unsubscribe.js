import { createHash } from 'crypto';
import fs from 'fs';
import path from 'path';

const SUBSCRIBERS_FILE = path.join(process.cwd(), 'data', 'subscribers.json');

// Read subscribers from file
const readSubscribers = () => {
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
  try {
    fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing subscribers file:', error);
    return false;
  }
};

// Verify unsubscribe token
const verifyUnsubscribeToken = (email, token) => {
  const secret = process.env.UNSUBSCRIBE_SECRET || 'ethicalbacklinks-unsubscribe-secret';
  const expectedToken = createHash('sha256').update(email + secret).digest('hex');
  return token === expectedToken;
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { email, token } = req.body;

    // Validation
    if (!email || !token) {
      return res.status(400).json({ error: 'Email and token are required' });
    }

    // Verify token
    if (!verifyUnsubscribeToken(email, token)) {
      return res.status(400).json({ error: 'Invalid unsubscribe token' });
    }

    const subscribers = readSubscribers();
    
    // Find subscriber
    const subscriberIndex = subscribers.findIndex(sub => 
      sub.email.toLowerCase() === email.toLowerCase() && sub.active
    );

    if (subscriberIndex === -1) {
      return res.status(404).json({ error: 'Subscriber not found or already unsubscribed' });
    }

    // Mark as inactive instead of deleting (for analytics)
    subscribers[subscriberIndex].active = false;
    subscribers[subscriberIndex].unsubscribedAt = new Date().toISOString();

    // Save to file
    const saved = writeSubscribers(subscribers);
    if (!saved) {
      return res.status(500).json({ error: 'Failed to process unsubscribe request' });
    }

    res.status(200).json({ 
      message: 'Successfully unsubscribed from newsletter',
      email: email 
    });

  } catch (error) {
    console.error('Unsubscribe error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}