import { getPost } from '../../../lib/api';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { slug } = req.query;

  try {
    const post = await getPost(slug);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.status(200).json(post);
  } catch (error) {
    console.error(`Error in /api/posts/${slug}:`, error);
    res.status(500).json({ message: 'Error fetching post', error: error.message });
  }
}