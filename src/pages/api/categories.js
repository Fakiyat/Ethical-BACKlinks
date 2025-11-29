import { getCategories } from '../../lib/api';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const categories = await getCategories();
    res.status(200).json(categories);
  } catch (error) {
    console.error('Error in /api/categories:', error);
    // Return empty array on error so the blog page doesn't crash
    res.status(200).json([]);
  }
}
