/**
 * WordPress SEO Metadata Extractor
 * Automatically extracts SEO data from WordPress posts (Yoast SEO, Rank Math, etc.)
 * Provides WordPress-level SEO automation for Next.js
 */

/**
 * Replace WordPress domain with canonical domain
 */
const replaceDomain = (url, targetDomain = 'https://www.ethicalbacklinks.com') => {
  if (!url || typeof url !== 'string') return url;

  // Replace blog.ethicalbacklinks.com with www.ethicalbacklinks.com
  return url.replace(/https?:\/\/blog\.ethicalbacklinks\.com/g, targetDomain);
};

/**
 * Replace WordPress domain in schema/structured data
 */
const replaceSchemaUrls = (schema, targetDomain = 'https://www.ethicalbacklinks.com') => {
  if (!schema) return schema;

  // Convert schema to JSON string, replace URLs, and parse back
  try {
    const schemaStr = JSON.stringify(schema);
    const replacedStr = schemaStr.replace(/https?:\/\/blog\.ethicalbacklinks\.com/g, targetDomain);
    return JSON.parse(replacedStr);
  } catch (error) {
    console.warn('Failed to replace schema URLs:', error);
    return schema;
  }
};

/**
 * Extract Yoast SEO metadata from WordPress post
 */
export const extractYoastSEO = (post) => {
  if (!post) return null;

  const yoastHead = post.yoast_head_json || post.yoast_head || {};

  return {
    title: yoastHead.title || post.title?.rendered || '',
    description: yoastHead.description || yoastHead.og_description || '',
    canonical: replaceDomain(yoastHead.canonical) || '',
    ogTitle: yoastHead.og_title || yoastHead.title || '',
    ogDescription: yoastHead.og_description || yoastHead.description || '',
    ogImage: replaceDomain(yoastHead.og_image?.[0]?.url) || '',
    ogUrl: replaceDomain(yoastHead.og_url) || '',
    ogLocale: yoastHead.og_locale || 'en_US',
    ogSiteName: yoastHead.og_site_name || '',
    ogType: yoastHead.og_type || 'article',
    twitterCard: yoastHead.twitter_card || 'summary_large_image',
    twitterTitle: yoastHead.twitter_title || yoastHead.og_title || '',
    twitterDescription: yoastHead.twitter_description || yoastHead.og_description || '',
    twitterImage: replaceDomain(yoastHead.twitter_image || yoastHead.og_image?.[0]?.url) || '',
    twitterMisc: yoastHead.twitter_misc || {},
    author: yoastHead.author || '',
    articlePublishedTime: yoastHead.article_published_time || '',
    articleModifiedTime: yoastHead.article_modified_time || '',
    schema: replaceSchemaUrls(yoastHead.schema) || null,
    robots: {
      index: yoastHead.robots?.index || 'index',
      follow: yoastHead.robots?.follow || 'follow',
      maxSnippet: yoastHead.robots?.['max-snippet'] || 'max-snippet:-1',
      maxImagePreview: yoastHead.robots?.['max-image-preview'] || 'max-image-preview:large',
      maxVideoPreview: yoastHead.robots?.['max-video-preview'] || 'max-video-preview:-1',
    },
  };
};

/**
 * Extract Rank Math SEO metadata from WordPress post
 */
export const extractRankMathSEO = (post) => {
  if (!post) return null;

  const meta = post.rank_math || post.meta || {};

  return {
    title: meta.rank_math_title || post.title?.rendered || '',
    description: meta.rank_math_description || '',
    canonical: meta.rank_math_canonical_url || '',
    focusKeyword: meta.rank_math_focus_keyword || '',
    robots: {
      index: meta.rank_math_robots?.includes('noindex') ? 'noindex' : 'index',
      follow: meta.rank_math_robots?.includes('nofollow') ? 'nofollow' : 'follow',
    },
  };
};

/**
 * Extract All in One SEO metadata from WordPress post
 */
export const extractAIOSEO = (post) => {
  if (!post) return null;

  const meta = post.aioseo || post.meta || {};

  return {
    title: meta.aioseo_title || post.title?.rendered || '',
    description: meta.aioseo_description || '',
    canonical: meta.aioseo_canonical_url || '',
    ogTitle: meta.aioseo_og_title || '',
    ogDescription: meta.aioseo_og_description || '',
    twitterTitle: meta.aioseo_twitter_title || '',
    twitterDescription: meta.aioseo_twitter_description || '',
  };
};

/**
 * Extract generic WordPress SEO metadata with fallbacks
 */
export const extractWordPressSEO = (post) => {
  if (!post) return null;

  // Try Yoast first (most common)
  const yoast = extractYoastSEO(post);
  if (yoast && (yoast.title || yoast.description)) {
    return { ...yoast, plugin: 'yoast' };
  }

  // Try Rank Math
  const rankMath = extractRankMathSEO(post);
  if (rankMath && (rankMath.title || rankMath.description)) {
    return { ...rankMath, plugin: 'rankmath' };
  }

  // Try All in One SEO
  const aioseo = extractAIOSEO(post);
  if (aioseo && (aioseo.title || aioseo.description)) {
    return { ...aioseo, plugin: 'aioseo' };
  }

  // Fallback to basic WordPress data
  return {
    title: post.title?.rendered || '',
    description: extractExcerpt(post),
    canonical: ``,
    ogTitle: post.title?.rendered || '',
    ogDescription: extractExcerpt(post),
    ogImage: replaceDomain(post._embedded?.['wp:featuredmedia']?.[0]?.source_url) || '',
    ogType: 'article',
    twitterCard: 'summary_large_image',
    plugin: 'fallback',
  };
};

/**
 * Extract excerpt from post content
 */
export const extractExcerpt = (post, maxLength = 160) => {
  if (!post) return '';

  // Try explicit excerpt first
  if (post.excerpt?.rendered) {
    const excerpt = post.excerpt.rendered
      .replace(/<[^>]+>/g, '')
      .replace(/&[#\w]+;/g, ' ')
      .trim();

    if (excerpt.length > maxLength) {
      return excerpt.substring(0, maxLength).trim() + '...';
    }
    return excerpt;
  }

  // Fallback to content
  if (post.content?.rendered) {
    const content = post.content.rendered
      .replace(/<[^>]+>/g, '')
      .replace(/&[#\w]+;/g, ' ')
      .trim();

    if (content.length > maxLength) {
      return content.substring(0, maxLength).trim() + '...';
    }
    return content;
  }

  return '';
};

/**
 * Generate comprehensive SEO object for a WordPress post
 */
export const generatePostSEO = (post, baseUrl = 'https://www.ethicalbacklinks.com') => {
  if (!post) return null;

  const wpSEO = extractWordPressSEO(post);
  const slug = post.slug || '';

  // Always use generated canonical URL since WordPress is hosted on different domain
  const canonical = `${baseUrl}/blog/${slug}`;

  // Extract dates - prioritize Yoast dates if available
  const publishedTime = wpSEO?.articlePublishedTime || post.date || new Date().toISOString();
  const modifiedTime = wpSEO?.articleModifiedTime || post.modified || publishedTime;

  // Extract author info - prioritize Yoast author if available
  const author = post._embedded?.author?.[0] || {};
  const authorName = wpSEO?.author || author.name || 'Ethical Backlinks Team';

  // Extract category info
  const categories = post._embedded?.['wp:term']?.[0] || [];
  const primaryCategory = categories[0]?.name || 'Link Building';

  // Extract tags
  const tags = post._embedded?.['wp:term']?.[1] || [];
  const tagNames = tags.map(tag => tag.name);

  // Get featured image - prioritize Yoast OG image and replace domain
  const featuredImage = replaceDomain(
    wpSEO?.ogImage ||
    post._embedded?.['wp:featuredmedia']?.[0]?.source_url ||
    `${baseUrl}/social.png`
  );

  // Calculate reading time - prioritize Yoast reading time if available
  const yoastReadingTime = wpSEO?.twitterMisc?.['Est. reading time'];
  const wordCount = post.content?.rendered ?
    post.content.rendered.replace(/<[^>]+>/g, '').split(/\s+/).length :
    0;
  const readingMinutes = yoastReadingTime ?
    parseInt(yoastReadingTime) :
    Math.ceil(wordCount / 200);

  return {
    // Basic meta
    title: wpSEO.title || `${post.title?.rendered} | Ethical Backlinks Blog`,
    description: wpSEO.description || extractExcerpt(post, 155),
    canonical,
    keywords: [primaryCategory, ...tagNames, 'link building', 'SEO', 'ethical backlinks'].join(', '),

    // Open Graph - ensure ogUrl matches canonical
    ogTitle: wpSEO.ogTitle || post.title?.rendered || '',
    ogDescription: wpSEO.ogDescription || extractExcerpt(post, 155),
    ogImage: featuredImage,
    ogType: wpSEO.ogType || 'article',
    ogUrl: canonical, // Use the corrected canonical URL
    ogLocale: wpSEO.ogLocale || 'en_US',
    ogSiteName: wpSEO.ogSiteName || 'Ethical Backlinks',

    // Twitter Card
    twitterCard: wpSEO.twitterCard || 'summary_large_image',
    twitterTitle: wpSEO.twitterTitle || wpSEO.ogTitle || post.title?.rendered || '',
    twitterDescription: wpSEO.twitterDescription || wpSEO.ogDescription || extractExcerpt(post, 155),
    twitterImage: wpSEO.twitterImage || featuredImage,

    // Article meta
    article: {
      publishedTime,
      modifiedTime,
      author: authorName,
      section: primaryCategory,
      tags: tagNames,
    },

    // Additional meta
    additionalMeta: {
      'article:reading_time': readingMinutes,
      'article:word_count': wordCount,
      'article:author': authorName,
      ...(wpSEO?.twitterMisc || {}),
    },

    // Robots
    robots: wpSEO.robots || {
      index: 'index',
      follow: 'follow',
      maxSnippet: 'max-snippet:-1',
      maxImagePreview: 'max-image-preview:large',
      maxVideoPreview: 'max-video-preview:-1',
    },

    // Schema from SEO plugin or generate default
    schema: wpSEO.schema || null,

    // Plugin used
    seoPlugin: wpSEO.plugin || 'none',
  };
};

/**
 * Generate breadcrumbs for blog post
 */
export const generateBlogBreadcrumbs = (post, baseUrl = 'https://www.ethicalbacklinks.com') => {
  if (!post) return [];

  const breadcrumbs = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: {
        '@type': 'WebPage',
        '@id': baseUrl,
        url: baseUrl,
        name: 'Home',
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Blog',
      item: {
        '@type': 'WebPage',
        '@id': `${baseUrl}/blog`,
        url: `${baseUrl}/blog`,
        name: 'Blog',
      },
    },
  ];

  // Add category if available
  const categories = post._embedded?.['wp:term']?.[0] || [];
  if (categories.length > 0) {
    const primaryCategory = categories[0];
    const categoryUrl = `${baseUrl}/blog?category=${primaryCategory.slug}`;
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 3,
      name: primaryCategory.name,
      item: {
        '@type': 'WebPage',
        '@id': categoryUrl,
        url: categoryUrl,
        name: primaryCategory.name,
      },
    });
  }

  // Add current post (final breadcrumb item with full details)
  const postUrl = `${baseUrl}/blog/${post.slug}`;
  const postTitle = post.title?.rendered || '';

  // Ensure we have a valid title before adding the breadcrumb
  if (postTitle) {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: breadcrumbs.length + 1,
      name: postTitle,
      item: {
        '@type': 'WebPage',
        '@id': postUrl,
        url: postUrl,
        name: postTitle,
      },
    });
  }

  return breadcrumbs;
};

/**
 * Extract FAQ schema from post content
 */
export const extractFAQSchema = (content) => {
  if (!content) return null;

  // Look for FAQ patterns in content
  const faqPattern = /<h[23][^>]*>(.*?)<\/h[23]>\s*<p[^>]*>(.*?)<\/p>/gi;
  const matches = [...content.matchAll(faqPattern)];

  if (matches.length === 0) return null;

  const faqItems = matches.slice(0, 10).map(match => ({
    '@type': 'Question',
    name: match[1].replace(/<[^>]+>/g, '').trim(),
    acceptedAnswer: {
      '@type': 'Answer',
      text: match[2].replace(/<[^>]+>/g, '').trim(),
    },
  }));

  if (faqItems.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems,
  };
};

/**
 * Generate How-To schema from post content
 */
export const extractHowToSchema = (post) => {
  if (!post || !post.content?.rendered) return null;

  const content = post.content.rendered;
  const title = post.title?.rendered || '';

  // Look for how-to patterns (numbered lists or step headings)
  const stepPattern = /<h[23][^>]*>(?:Step\s+\d+:|^\d+\.\s+)(.*?)<\/h[23]>\s*<p[^>]*>(.*?)<\/p>/gi;
  const matches = [...content.matchAll(stepPattern)];

  if (matches.length < 2) return null;

  const steps = matches.map((match, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: match[1].replace(/<[^>]+>/g, '').trim(),
    text: match[2].replace(/<[^>]+>/g, '').trim(),
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: title,
    step: steps,
  };
};

export default {
  extractYoastSEO,
  extractRankMathSEO,
  extractAIOSEO,
  extractWordPressSEO,
  generatePostSEO,
  generateBlogBreadcrumbs,
  extractFAQSchema,
  extractHowToSchema,
  extractExcerpt,
};

// Export utility functions
export { replaceDomain, replaceSchemaUrls };