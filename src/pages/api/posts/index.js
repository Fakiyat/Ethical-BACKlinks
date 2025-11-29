import { getAllPosts } from '../../../lib/api';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { page = 1, per_page = 6, category, search } = req.query;

    const result = await getAllPosts(
      parseInt(page),
      parseInt(per_page),
      category ? parseInt(category) : null,
      search
    );

    res.status(200).json(result);
  } catch (error) {
    console.error('Error in /api/posts:', error);
    res.status(200).json({
      posts: [],
      pagination: {
        currentPage: 1,
        totalPages: 0,
        totalPosts: 0,
        hasMore: false
      }
    });
  }
}