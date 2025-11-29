import { getServerSideSitemap } from 'next-sitemap';
import { getAllPosts } from '../../lib/api';

export async function getServerSideProps(ctx) {
  // Fetch all blog posts
  let fields = [];

  try {
    const result = await Promise.race([
      getAllPosts(1, 100),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timeout')), 5000)
      )
    ]);

    if (result?.posts) {
      fields = result.posts.map((post) => ({
        loc: `https://www.ethicalbacklinks.com/blog/${post.slug}`,
        lastmod: post.modified || post.date || new Date().toISOString(),
        changefreq: 'weekly',
        priority: 0.8,
      }));
    }
  } catch (error) {
    console.error('Error generating server sitemap:', error);
  }

  return getServerSideSitemap(ctx, fields);
}

export default function Sitemap() {}
