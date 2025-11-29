// SEO utility functions for WordPress-like optimization

/**
 * Generate automatic excerpt from content
 * @param {string} content - HTML content
 * @param {number} maxLength - Maximum excerpt length
 * @returns {string} Clean excerpt
 */
export const generateExcerpt = (content, maxLength = 155) => {
  if (!content) return '';

  // Strip HTML tags
  const plainText = content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove scripts
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '') // Remove styles
    .replace(/<[^>]*>/g, '') // Remove all HTML tags
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim();

  if (plainText.length <= maxLength) {
    return plainText;
  }

  // Find the last complete sentence within limit
  const trimmed = plainText.substring(0, maxLength);
  const lastSentence = trimmed.lastIndexOf('.');
  const lastSpace = trimmed.lastIndexOf(' ');

  if (lastSentence > maxLength * 0.7) {
    return plainText.substring(0, lastSentence + 1);
  } else if (lastSpace > maxLength * 0.8) {
    return plainText.substring(0, lastSpace) + '...';
  } else {
    return trimmed + '...';
  }
};

/**
 * Calculate reading time for content
 * @param {string} content - Text content
 * @param {number} wordsPerMinute - Average reading speed
 * @returns {object} Reading time information
 */
export const calculateReadingTime = (content, wordsPerMinute = 200) => {
  if (!content) return { minutes: 0, words: 0, text: '0 min read' };

  const plainText = content.replace(/<[^>]*>/g, '');
  const words = plainText.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);

  return {
    minutes,
    words,
    text: `${minutes} min read`,
  };
};

/**
 * Generate SEO-friendly slug from text
 * @param {string} text - Input text
 * @returns {string} URL-friendly slug
 */
export const generateSlug = (text) => {
  if (!text) return '';

  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};

/**
 * Extract headings from HTML content for TOC
 * @param {string} content - HTML content
 * @returns {array} Array of heading objects
 */
export const extractHeadings = (content) => {
  if (!content || typeof window === 'undefined') return [];

  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = content;

  const headings = tempDiv.querySelectorAll('h1, h2, h3, h4, h5, h6');

  return Array.from(headings).map((heading, index) => {
    const level = parseInt(heading.tagName.charAt(1));
    const text = heading.textContent || heading.innerText || '';
    const id = heading.id || generateSlug(text) || `heading-${index}`;

    return {
      id,
      text: text.trim(),
      level,
      anchor: `#${id}`,
    };
  });
};

/**
 * Generate enhanced structured data for blog posts
 * @param {object} post - Post data
 * @param {object} options - Additional options
 * @returns {object} Structured data object
 */
export const generateBlogPostSchema = (post, options = {}) => {
  const {
    baseUrl = 'https://www.ethicalbacklinks.com',
    organizationName = 'Ethical Backlinks',
    organizationLogo = 'https://www.ethicalbacklinks.com/logo/logo.png',
  } = options;

  const readingTime = calculateReadingTime(post.content);
  const excerpt = generateExcerpt(post.content);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${baseUrl}/blog/${post.slug}#article`,
    headline: post.title,
    description: excerpt,
    image: {
      '@type': 'ImageObject',
      url: post.image || `${baseUrl}/social.png`,
      width: 1200,
      height: 630,
    },
    author: {
      '@type': 'Person',
      name: post.authorName || 'LinkBuilder Team',
      url: `${baseUrl}/about`,
      image: post.authorAvatar,
    },
    publisher: {
      '@type': 'Organization',
      name: organizationName,
      logo: {
        '@type': 'ImageObject',
        url: organizationLogo,
      },
    },
    datePublished: post.date,
    dateModified: post.modified || post.date,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/blog/${post.slug}`,
    },
    articleSection: post.category || 'Link Building',
    keywords: post.tags ? post.tags.map(tag => tag.name).join(', ') : '',
    wordCount: readingTime.words,
    timeRequired: `PT${readingTime.minutes}M`,
    inLanguage: 'en-US',
    isAccessibleForFree: true,
    about: {
      '@type': 'Thing',
      name: 'Link Building',
      description: 'Ethical link building strategies and SEO techniques',
    },
  };

  // Add speakable sections for voice search
  if (post.content) {
    const headings = extractHeadings(post.content);
    if (headings.length > 0) {
      schema.speakable = {
        '@type': 'SpeakableSpecification',
        cssSelector: headings.slice(0, 3).map(h => `#${h.id}`),
      };
    }
  }

  // Add FAQ schema if content has questions
  const faqMatches = post.content?.match(/(?:^|\n)#{1,6}\s*(.+\?.*?)(?=\n|$)/gm);
  if (faqMatches && faqMatches.length > 0) {
    schema.mainEntity = faqMatches.slice(0, 5).map(question => ({
      '@type': 'Question',
      name: question.replace(/^#{1,6}\s*/, '').trim(),
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Detailed answer provided in the article content.',
      },
    }));
  }

  return schema;
};

/**
 * Generate internal linking suggestions
 * @param {string} content - Current post content
 * @param {array} allPosts - All available posts
 * @param {number} maxSuggestions - Maximum suggestions to return
 * @returns {array} Array of related posts
 */
export const generateInternalLinks = (content, allPosts, maxSuggestions = 5) => {
  if (!content || !allPosts || allPosts.length === 0) return [];

  const currentWords = content
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .split(/\s+/)
    .filter(word => word.length > 3);

  const currentWordSet = new Set(currentWords);

  const scoredPosts = allPosts.map(post => {
    const postWords = (post.title + ' ' + (post.content || '') + ' ' + (post.excerpt || ''))
      .toLowerCase()
      .replace(/<[^>]*>/g, '')
      .split(/\s+/)
      .filter(word => word.length > 3);

    const postWordSet = new Set(postWords);
    const commonWords = [...currentWordSet].filter(word => postWordSet.has(word));
    const score = commonWords.length / Math.max(currentWordSet.size, postWordSet.size);

    return { ...post, relevanceScore: score };
  });

  return scoredPosts
    .filter(post => post.relevanceScore > 0.1)
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, maxSuggestions);
};

/**
 * Optimize images in content for SEO
 * @param {string} content - HTML content with images
 * @param {string} postTitle - Post title for alt text fallback
 * @returns {string} Optimized HTML content
 */
export const optimizeImagesForSEO = (content, postTitle = '') => {
  if (!content || typeof window === 'undefined') return content;

  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = content;

  const images = tempDiv.querySelectorAll('img');

  images.forEach((img, index) => {
    // Add loading="lazy" for performance
    if (!img.hasAttribute('loading')) {
      img.setAttribute('loading', 'lazy');
    }

    // Add width and height if missing (helps with CLS)
    if (!img.hasAttribute('width') || !img.hasAttribute('height')) {
      img.setAttribute('width', '800');
      img.setAttribute('height', '450');
    }

    // Improve alt text if missing or generic
    const currentAlt = img.getAttribute('alt') || '';
    if (!currentAlt || currentAlt === 'image' || currentAlt === 'Image') {
      const betterAlt = `${postTitle} - Image ${index + 1}`;
      img.setAttribute('alt', betterAlt);
    }

    // Add structured data for images
    img.setAttribute('itemProp', 'image');
  });

  return tempDiv.innerHTML;
};

/**
 * Generate meta description with optimal length
 * @param {string} content - Post content
 * @param {string} title - Post title
 * @param {string} category - Post category
 * @returns {string} Optimized meta description
 */
export const generateMetaDescription = (content, title, category = '') => {
  const excerpt = generateExcerpt(content, 140); // Leave room for branding

  if (excerpt.length < 120) {
    // Add category and branding if we have space
    const categoryText = category ? ` Learn about ${category.toLowerCase()}.` : '';
    const brandText = ' Expert insights from Ethical Backlinks.';
    const combined = excerpt + categoryText + brandText;

    if (combined.length <= 155) {
      return combined;
    }
  }

  return excerpt;
};

/**
 * Extract and clean text content for word count
 * @param {string} htmlContent - HTML content
 * @returns {string} Clean text content
 */
export const extractTextContent = (htmlContent) => {
  if (!htmlContent) return '';

  return htmlContent
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
};

/**
 * Generate social media optimized title
 * @param {string} title - Original title
 * @param {number} maxLength - Maximum title length
 * @returns {string} Optimized title
 */
export const optimizeTitleForSocial = (title, maxLength = 60) => {
  if (!title) return '';

  if (title.length <= maxLength) return title;

  // Try to cut at word boundary
  const words = title.split(' ');
  let optimized = '';

  for (const word of words) {
    if ((optimized + ' ' + word).length > maxLength - 3) break;
    optimized += (optimized ? ' ' : '') + word;
  }

  return optimized + '...';
};

/**
 * Check content quality for SEO
 * @param {object} post - Post object
 * @returns {object} Content quality analysis
 */
export const analyzeContentQuality = (post) => {
  const issues = [];
  const suggestions = [];

  const textContent = extractTextContent(post.content || '');
  const wordCount = textContent.split(/\s+/).length;
  const headings = extractHeadings(post.content || '');

  // Word count check
  if (wordCount < 300) {
    issues.push('Content is too short (less than 300 words)');
    suggestions.push('Add more detailed information to improve SEO ranking');
  } else if (wordCount > 3000) {
    suggestions.push('Consider breaking this long article into multiple parts');
  }

  // Heading structure
  if (headings.length === 0) {
    issues.push('No headings found');
    suggestions.push('Add H2 and H3 headings to structure your content');
  }

  // Title length
  if (post.title && post.title.length > 60) {
    issues.push('Title is too long for search results');
    suggestions.push('Keep titles under 60 characters for better display');
  }

  // Meta description
  const metaDesc = generateMetaDescription(post.content, post.title);
  if (metaDesc.length > 155) {
    issues.push('Meta description is too long');
  }

  // Image optimization
  const imageMatches = (post.content || '').match(/<img[^>]*>/g) || [];
  const imagesWithoutAlt = imageMatches.filter(img => !img.includes('alt='));
  if (imagesWithoutAlt.length > 0) {
    issues.push(`${imagesWithoutAlt.length} images missing alt text`);
    suggestions.push('Add descriptive alt text to all images');
  }

  return {
    score: Math.max(0, 100 - (issues.length * 15)),
    wordCount,
    readingTime: calculateReadingTime(textContent),
    headingCount: headings.length,
    issues,
    suggestions,
  };
};

export default {
  generateExcerpt,
  calculateReadingTime,
  generateSlug,
  extractHeadings,
  generateBlogPostSchema,
  generateInternalLinks,
  optimizeImagesForSEO,
  generateMetaDescription,
  extractTextContent,
  optimizeTitleForSocial,
  analyzeContentQuality,
};