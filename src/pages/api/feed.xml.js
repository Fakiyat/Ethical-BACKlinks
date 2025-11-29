import { getAllPosts } from '../../lib/api';
import { generateExcerpt, extractTextContent } from '../../lib/seo-utils';

const SITE_URL = 'https://www.ethicalbacklinks.com';
const SITE_NAME = 'Ethical Backlinks';
const SITE_DESCRIPTION = 'Professional ethical link building services and expert SEO insights. Get high-quality backlinks and improve your search rankings.';

// Helper function to escape XML content
const escapeXml = (unsafe) => {
  if (!unsafe) return '';
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

// Generate RSS feed XML
const generateRSSFeed = (posts) => {
  const lastBuildDate = new Date().toUTCString();

  const rssItems = posts.map(post => {
    const title = post.title?.rendered || post.title || '';
    const content = post.content?.rendered || post.content || '';
    const excerpt = generateExcerpt(content, 200);
    const plainTextContent = extractTextContent(content);

    const author = post._embedded?.author?.[0]?.name || 'Ethical Backlinks Team';
    const category = post._embedded?.['wp:term']?.[0]?.[0]?.name || 'Link Building';
    const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '';

    const postUrl = `${SITE_URL}/blog/${post.slug}`;
    const pubDate = new Date(post.date).toUTCString();

    return `
    <item>
      <title><![CDATA[${escapeXml(title)}]]></title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <description><![CDATA[${escapeXml(excerpt)}]]></description>
      <content:encoded><![CDATA[${content}]]></content:encoded>
      <pubDate>${pubDate}</pubDate>
      <author>noreply@ethicalbacklinks.com (${escapeXml(author)})</author>
      <category><![CDATA[${escapeXml(category)}]]></category>
      ${featuredImage ? `<enclosure url="${featuredImage}" type="image/jpeg" />` : ''}
      <dc:creator><![CDATA[${escapeXml(author)}]]></dc:creator>
      <wfw:commentRss>${SITE_URL}/blog/${post.slug}/feed</wfw:commentRss>
      <slash:comments>0</slash:comments>
    </item>`;
  }).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:wfw="http://wellformedweb.org/CommentAPI/"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:sy="http://purl.org/rss/1.0/modules/syndication/"
  xmlns:slash="http://purl.org/rss/1.0/modules/slash/">

  <channel>
    <title><![CDATA[${SITE_NAME}]]></title>
    <link>${SITE_URL}</link>
    <description><![CDATA[${SITE_DESCRIPTION}]]></description>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <language>en-US</language>
    <sy:updatePeriod>hourly</sy:updatePeriod>
    <sy:updateFrequency>1</sy:updateFrequency>
    <generator>Next.js RSS Generator</generator>
    <managingEditor>noreply@ethicalbacklinks.com (Ethical Backlinks Team)</managingEditor>
    <webMaster>noreply@ethicalbacklinks.com (Ethical Backlinks Team)</webMaster>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <image>
      <title><![CDATA[${SITE_NAME}]]></title>
      <url>${SITE_URL}/logo/logo.png</url>
      <link>${SITE_URL}</link>
      <width>144</width>
      <height>144</height>
      <description><![CDATA[${SITE_DESCRIPTION}]]></description>
    </image>
    ${rssItems}
  </channel>
</rss>`;
};

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Fetch latest 50 posts for RSS feed
    const postsData = await getAllPosts(1, 50);
    const posts = postsData.posts || [];

    if (posts.length === 0) {
      return res.status(404).json({ message: 'No posts found' });
    }

    const rssXml = generateRSSFeed(posts);

    // Set appropriate headers
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400');
    res.status(200).send(rssXml);

  } catch (error) {
    console.error('RSS Feed generation error:', error);
    res.status(500).json({ error: 'Failed to generate RSS feed' });
  }
}