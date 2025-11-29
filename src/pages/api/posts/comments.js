import { postComment } from '../../../lib/comments-api';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  const { post_id, name, email, content } = req.body;

  if (!post_id || !name || !email || !content) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    // The postComment function in lib/comments-api.js handles the secure request to WordPress
    const newComment = await postComment({
      postId: post_id,
      authorName: name,
      authorEmail: email,
      content: content
    });
    
    // WordPress returns the new comment object on success
    return res.status(200).json(newComment);

  } catch (error) {
    console.error('Error in /api/comments:', error);
    // Send back a more generic error message to the client
    return res.status(500).json({ message: 'Failed to submit comment. Please try again later.' });
  }
} 