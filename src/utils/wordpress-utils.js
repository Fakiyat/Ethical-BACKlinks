/**
 * WordPress Content Utilities
 * Safe extraction of content from WordPress API objects
 */

/**
 * Safely extract text content from WordPress API objects
 * @param {*} content - The content that might be a WordPress object or string
 * @param {string} fallback - Fallback text if content is invalid
 * @returns {string} - Safe text content
 */
export const extractWordPressContent = (content, fallback = '') => {
  // If it's already a string, return it
  if (typeof content === 'string') {
    return content;
  }

  // If it's a WordPress object with rendered property
  if (content && typeof content === 'object' && content.rendered) {
    return content.rendered;
  }

  // If it's null, undefined, or not a valid type
  return fallback;
};

/**
 * Safely extract title from WordPress post object
 * @param {*} titleObj - WordPress title object or string
 * @param {string} fallback - Fallback title
 * @returns {string} - Safe title
 */
export const extractTitle = (titleObj, fallback = 'Untitled') => {
  return extractWordPressContent(titleObj, fallback);
};

/**
 * Safely extract content from WordPress post object
 * @param {*} contentObj - WordPress content object or string
 * @param {string} fallback - Fallback content
 * @returns {string} - Safe content
 */
export const extractContent = (contentObj, fallback = '') => {
  return extractWordPressContent(contentObj, fallback);
};

/**
 * Safely extract excerpt from WordPress post object
 * @param {*} excerptObj - WordPress excerpt object or string
 * @param {string} fallback - Fallback excerpt
 * @returns {string} - Safe excerpt
 */
export const extractExcerpt = (excerptObj, fallback = '') => {
  return extractWordPressContent(excerptObj, fallback);
};

/**
 * Process WordPress tags array to ensure safe rendering
 * @param {Array} tags - WordPress tags array
 * @returns {Array} - Processed tags with safe content
 */
export const processWordPressTags = (tags = []) => {
  if (!Array.isArray(tags)) return [];

  return tags.map(tag => ({
    id: tag.id,
    name: extractWordPressContent(tag.name, 'Uncategorized'),
    slug: tag.slug || 'uncategorized'
  }));
};

/**
 * Process WordPress post object to ensure all content is safe for React rendering
 * @param {Object} post - WordPress post object
 * @returns {Object} - Processed post with safe content
 */
export const processWordPressPost = (post) => {
  if (!post) return null;

  return {
    ...post,
    title: extractTitle(post.title),
    content: extractContent(post.content),
    excerpt: extractExcerpt(post.excerpt),
    // Process embedded terms (categories and tags)
    _embedded: post._embedded ? {
      ...post._embedded,
      'wp:term': post._embedded['wp:term'] ? post._embedded['wp:term'].map(termGroup =>
        termGroup.map(term => ({
          ...term,
          name: extractWordPressContent(term.name, 'Uncategorized')
        }))
      ) : []
    } : {}
  };
};