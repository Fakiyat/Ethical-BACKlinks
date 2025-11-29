import { isCommentsEnabled } from '../../../lib/api';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { post_id } = req.query;

  if (!post_id) {
    return res.status(400).json({ message: 'post_id is required' });
  }

  try {
    const enabled = await isCommentsEnabled(post_id);
    res.status(200).json({ enabled });
  } catch (error) {
    console.error('Error checking comments status:', error);
    res.status(500).json({ message: 'Error checking comments status', error: error.message });
  }
}