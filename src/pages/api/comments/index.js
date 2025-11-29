import { getComments, postComment } from '../../../lib/comments-api';

export default async function handler(req, res) {
  switch (req.method) {
    case 'GET':
      return handleGetComments(req, res);
    case 'POST':
      return handlePostComment(req, res);
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).json({ message: 'Method not allowed' });
  }
}

async function handleGetComments(req, res) {
  const { post_id, page = 1, per_page = 10 } = req.query;

  if (!post_id) {
    return res.status(400).json({ message: 'post_id is required' });
  }

  try {
    const commentsData = await getComments(post_id, parseInt(page), parseInt(per_page));
    
    // Filter out spam and pending comments
    const filteredComments = commentsData.comments.filter(comment => 
      comment.status === 'approved'
    );

    res.status(200).json({
      ...commentsData,
      comments: filteredComments
    });
  } catch (error) {
    console.error('Error fetching comments:', error);
    res.status(500).json({ message: 'Error fetching comments', error: error.message });
  }
}

async function handlePostComment(req, res) {
  const { post_id, name, email, content } = req.body;

  // Log the incoming request for debugging

  // Validate required fields
  if (!post_id || !name || !email || !content) {
    return res.status(400).json({
      message: 'Missing required fields',
      required: ['post_id', 'name', 'email', 'content']
    });
  }

  // Enhanced validation
  if (name.length < 2) {
    return res.status(400).json({ message: 'Name must be at least 2 characters long' });
  }

  if (content.length < 10) {
    return res.status(400).json({ message: 'Comment must be at least 10 characters long' });
  }

  // Enhanced email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  // Check for spam indicators
  const spamIndicators = ['viagra', 'casino', 'lottery', 'winner', 'free money'];
  const hasSpam = spamIndicators.some(indicator => 
    content.toLowerCase().includes(indicator)
  );

  if (hasSpam) {
    return res.status(400).json({ message: 'Comment appears to be spam' });
  }

  try {
    // Ensure post_id is a number
    const numericPostId = parseInt(post_id, 10);
    if (isNaN(numericPostId)) {
      return res.status(400).json({ message: 'Invalid post ID format' });
    }

    const comment = await postComment(numericPostId, { 
      name, 
      email, 
      content,
      status: 'pending' // All comments require moderation
    });
    

    // Return a sanitized version of the comment
    res.status(201).json({
      id: comment.id,
      author_name: comment.author_name,
      content: {
        rendered: comment.content.rendered
      },
      date: comment.date,
      status: 'pending'
    });
  } catch (error) {
    console.error('Error posting comment:', error);
    // Return a more detailed error message
    res.status(500).json({ 
      message: 'Error posting comment', 
      error: error.message,
      details: error.stack
    });
  }
}
