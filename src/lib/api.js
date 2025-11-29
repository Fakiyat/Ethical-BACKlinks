// WordPress credentials should be stored in environment variables
// const WORDPRESS_USERNAME = process.env.WORDPRESS_USERNAME;
// const WORDPRESS_APP_PASSWORD = process.env.WORDPRESS_APP_PASSWORD;

// // Fetch all posts with error handling and pagination
// export async function getAllPosts(page = 1, perPage = 10) {
//   try {
//     const response = await fetch(
//       `${WORDPRESS_API_URL}/posts?_embed&page=${page}&per_page=${perPage}`
//     );
    
//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }
    
//     const posts = await response.json();
//     const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '0');
//     const total = parseInt(response.headers.get('X-WP-Total') || '0');
    
//     return {
//       posts,
//       pagination: {
//         total,
//         totalPages,
//         currentPage: page
//       }
//     };
//   } catch (error) {
//     console.error('Error fetching posts:', error);
//     throw new Error('Failed to fetch posts');
//   }
// }

// // Fetch single post with error handling
// export async function getPost(slug) {
//   try {
//     const response = await fetch(
//       `${WORDPRESS_API_URL}/posts?slug=${slug}&_embed`
//     );
    
//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }
    
//     const posts = await response.json();
    
//     if (!posts.length) {
//       throw new Error('Post not found');
//     }
    
//     return posts[0];
//   } catch (error) {
//     console.error('Error fetching post:', error);
//     throw new Error('Failed to fetch post');
//   }
// }

// // Fetch comments with error handling and pagination
// export async function getComments(postId, page = 1, perPage = 10) {
//   try {
//     const response = await fetch(
//       `${WORDPRESS_API_URL}/comments?post=${postId}&page=${page}&per_page=${perPage}`
//     );
    
//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }
    
//     const comments = await response.json();
//     const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '0');
//     const total = parseInt(response.headers.get('X-WP-Total') || '0');
    
//     return {
//       comments,
//       pagination: {
//         total,
//         totalPages,
//         currentPage: page
//       }
//     };
//   } catch (error) {
//     console.error('Error fetching comments:', error);
//     throw new Error('Failed to fetch comments');
//   }
// }

// // Post a comment with proper authentication and error handling
// export async function postComment(postId, comment) {
//   try {
//     if (!WORDPRESS_USERNAME || !WORDPRESS_APP_PASSWORD) {
//       throw new Error('WordPress credentials not configured');
//     }

//     // Create the authentication header
//     const authHeader = 'Basic ' + Buffer.from(
//       `${WORDPRESS_USERNAME}:${WORDPRESS_APP_PASSWORD}`
//     ).toString('base64');

//     // Log the request details for debugging
//     console.log('Posting comment to WordPress:', {
//       url: `${WORDPRESS_API_URL}/comments`,
//       postId,
//       authorName: comment.name,
//       authorEmail: comment.email,
//       contentLength: comment.content.length
//     });

//     // Make the request to WordPress
//     const response = await fetch(`${WORDPRESS_API_URL}/comments`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': authHeader,
//       },
//       body: JSON.stringify({
//         post: parseInt(postId), // Ensure postId is a number
//         author_name: comment.name,
//         author_email: comment.email,
//         content: comment.content,
//         status: 'pending', // Comments will be pending by default for moderation
//       }),
//     });

//     // Log the response status for debugging
//     console.log('WordPress API response status:', response.status);

//     // If the response is not OK, try to get more details
//     if (!response.ok) {
//       let errorMessage = 'Failed to post comment';
//       try {
//         const errorData = await response.json();
//         errorMessage = errorData.message || errorMessage;
//         console.error('WordPress API error details:', errorData);
//       } catch (e) {
//         console.error('Could not parse error response:', e);
//       }
//       throw new Error(`WordPress API error (${response.status}): ${errorMessage}`);
//     }

//     // Parse and return the response
//     const data = await response.json();
//     return data;
//   } catch (error) {
//     console.error('Error posting comment:', error);
//     throw new Error(`Failed to post comment: ${error.message}`);
//   }
// }

// // Optional: Add a function to check if comments are enabled for a post
// export async function isCommentsEnabled(postId) {
//   try {
//     const response = await fetch(`${WORDPRESS_API_URL}/posts/${postId}`);
    
//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }
    
//     const post = await response.json();
//     return post.comment_status === 'open';
//   } catch (error) {
//     console.error('Error checking comments status:', error);
//     throw new Error('Failed to check comments status');
//   }
// }






const WP_API_BASE = process.env.NEXT_PUBLIC_WP_API_URL || 'https://blog.ethicalbacklinks.com/wp-json/wp/v2';

// Cache for API responses (simple in-memory cache)
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Fallback data loader for build-time failures
const getFallbackData = () => {
  try {
    if (typeof require !== 'undefined') {
      const fallbackData = require('../../blog-cache-fallback.json');
      return fallbackData.posts || [];
    }
  } catch (error) {
    console.warn('Could not load fallback data:', error.message);
  }
  return [];
};

// Helper function to make API requests without retry
const fetchWithRetry = async (url, options = {}) => {
  // Add timeout for fetch requests (15 seconds)
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': 'EthicalBacklinks-NextJS/1.0',
        ...options.headers,
      },
    });

    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
};

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`;
    
    // Try to get more detailed error information
    try {
      const errorData = await response.json();
      if (errorData.message) {
        errorMessage = `${errorMessage} - ${errorData.message}`;
      }
    } catch (e) {
      // If we can't parse the error response, use the status code
      console.warn('Could not parse error response:', e);
    }
    
    throw new Error(errorMessage);
  }
  return response.json();
};

// Get all posts with pagination
export const getAllPosts = async (page = 1, perPage = 10, category = null, search = null) => {
  try {
    const params = new URLSearchParams({
      page: page.toString(),
      per_page: perPage.toString(),
      _embed: 'true', // Include featured media, author, and terms
      status: 'publish',
      orderby: 'date',
      order: 'desc',
    });

    // Add category filter if provided
    if (category) {
      params.append('categories', category);
    }

    // Add search filter if provided
    if (search) {
      params.append('search', search);
    }

    const url = `${WP_API_BASE}/posts?${params}`;
    const cacheKey = `posts_${params.toString()}`;
    
    // Check cache first (only for first page without search to avoid stale results for searches)
    if (!search && page === 1) {
      const cached = cache.get(cacheKey);
      if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        return cached.data;
      }
    }

    const response = await fetchWithRetry(url);
    const posts = await handleResponse(response);
    
    // Get total count from headers
    const totalPosts = parseInt(response.headers.get('X-WP-Total') || '0');
    const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '1');

    const result = {
      posts,
      pagination: {
        currentPage: page,
        totalPages,
        totalPosts,
        perPage,
        hasMore: page < totalPages,
      },
    };
    
    // Cache the result (only for first page without search)
    if (!search && page === 1) {
      cache.set(cacheKey, {
        data: result,
        timestamp: Date.now(),
      });
    }

    return result;
  } catch (error) {
    console.error('Error fetching posts:', error);
    
    // Return cached data if available and there's an error
    const params = new URLSearchParams({
      page: page.toString(),
      per_page: perPage.toString(),
      _embed: 'true',
      status: 'publish',
      orderby: 'date',
      order: 'desc',
    });
    
    if (category) params.append('categories', category);
    if (search) params.append('search', search);
    
    const cacheKey = `posts_${params.toString()}`;
    const cached = cache.get(cacheKey);
    
    if (cached) {
      console.warn('Returning cached data due to API error');
      return cached.data;
    }
    
    // Try fallback data for critical build operations
    if (!search && page === 1) {
      const fallbackPosts = getFallbackData();
      if (fallbackPosts.length > 0) {
        console.warn('Using fallback data due to complete API failure');
        const result = {
          posts: fallbackPosts.slice(0, perPage),
          pagination: {
            currentPage: 1,
            totalPages: Math.ceil(fallbackPosts.length / perPage),
            totalPosts: fallbackPosts.length,
            perPage,
            hasMore: fallbackPosts.length > perPage,
          },
        };
        return result;
      }
    }
    
    throw new Error('Failed to fetch posts from WordPress. Please check your internet connection or try again later.');
  }
};

// Get a single post by slug
export const getPostBySlug = async (slug) => {
  try {
    const url = `${WP_API_BASE}/posts?slug=${slug}&_embed=true`;
    // const cacheKey = `post_${slug}`;
    
    // // Check cache first
    // const cached = cache.get(cacheKey);
    // if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    //   return cached.data;
    // }

    const response = await fetchWithRetry(url);
    const posts = await handleResponse(response);
    
    if (posts.length === 0) {
      throw new Error('Post not found');
    }
    
    const post = posts[0];
    
    // Cache the result
    // cache.set(cacheKey, {
    //   data: post,
    //   timestamp: Date.now(),
    // });
    
    return post;
  } catch (error) {
    console.error('Error fetching post:', error);
    
    // Return cached data if available
    // const cacheKey = `post_${slug}`;
    // const cached = cache.get(cacheKey);
    // if (cached) {
    //   console.warn('Returning cached post due to API error');
    //   return cached.data;
    // }
    
    // Try fallback data for known posts
    const fallbackPosts = getFallbackData();
    const fallbackPost = fallbackPosts.find(post => post.slug === slug);
    if (fallbackPost) {
      console.warn(`Using fallback data for post: ${slug}`);
      return fallbackPost;
    }
    
    throw new Error('Failed to fetch post from WordPress');
  }
};

// Get categories
export const getCategories = async () => {
  try {
    const url = `${WP_API_BASE}/categories?per_page=100&orderby=count&order=desc`;
    const cacheKey = 'categories';
    
    // Check cache first
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }

    const response = await fetchWithRetry(url);
    const categories = await handleResponse(response);
    
    // Cache the result
    cache.set(cacheKey, {
      data: categories,
      timestamp: Date.now(),
    });
    
    return categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    
    // Return cached data if available
    const cached = cache.get('categories');
    if (cached) {
      console.warn('Returning cached categories due to API error');
      return cached.data;
    }
    
    throw new Error('Failed to fetch categories from WordPress');
  }
};

// Get tags
export const getTags = async () => {
  try {
    const url = `${WP_API_BASE}/tags?per_page=100&orderby=count&order=desc`;
    const cacheKey = 'tags';
    
    // Check cache first
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }

    const response = await fetchWithRetry(url);
    const tags = await handleResponse(response);
    
    // Cache the result
    cache.set(cacheKey, {
      data: tags,
      timestamp: Date.now(),
    });
    
    return tags;
  } catch (error) {
    console.error('Error fetching tags:', error);
    
    // Return cached data if available
    const cached = cache.get('tags');
    if (cached) {
      console.warn('Returning cached tags due to API error');
      return cached.data;
    }
    
    throw new Error('Failed to fetch tags from WordPress');
  }
};

// Get featured posts (you can customize this based on your needs)
export const getFeaturedPosts = async (limit = 5) => {
  try {
    const url = `${WP_API_BASE}/posts?per_page=${limit}&_embed=true&sticky=true`;
    const cacheKey = `featured_posts_${limit}`;
    
    // Check cache first
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }

    const response = await fetchWithRetry(url);
    const posts = await handleResponse(response);
    
    // Cache the result
    cache.set(cacheKey, {
      data: posts,
      timestamp: Date.now(),
    });
    
    return posts;
  } catch (error) {
    console.error('Error fetching featured posts:', error);
    
    // Return cached data if available
    const cached = cache.get(`featured_posts_${limit}`);
    if (cached) {
      console.warn('Returning cached featured posts due to API error');
      return cached.data;
    }
    
    throw new Error('Failed to fetch featured posts from WordPress');
  }
};

// Get recent posts
export const getRecentPosts = async (limit = 5) => {
  try {
    const url = `${WP_API_BASE}/posts?per_page=${limit}&_embed=true&orderby=date&order=desc`;
    const cacheKey = `recent_posts_${limit}`;
    
    // Check cache first
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }

    const response = await fetchWithRetry(url);
    const posts = await handleResponse(response);
    
    // Cache the result
    cache.set(cacheKey, {
      data: posts,
      timestamp: Date.now(),
    });
    
    return posts;
  } catch (error) {
    console.error('Error fetching recent posts:', error);
    
    // Return cached data if available
    const cached = cache.get(`recent_posts_${limit}`);
    if (cached) {
      console.warn('Returning cached recent posts due to API error');
      return cached.data;
    }
    
    throw new Error('Failed to fetch recent posts from WordPress');
  }
};

// Search posts
export const searchPosts = async (query, page = 1, perPage = 10) => {
  try {
    const params = new URLSearchParams({
      search: query,
      page: page.toString(),
      per_page: perPage.toString(),
      _embed: 'true',
      status: 'publish',
    });

    const url = `${WP_API_BASE}/posts?${params}`;
    const response = await fetchWithRetry(url);
    const posts = await handleResponse(response);
    
    const totalPosts = parseInt(response.headers.get('X-WP-Total') || '0');
    const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '1');

    return {
      posts,
      pagination: {
        currentPage: page,
        totalPages,
        totalPosts,
        perPage,
        hasMore: page < totalPages,
      },
    };
  } catch (error) {
    console.error('Error searching posts:', error);
    throw new Error('Failed to search posts from WordPress');
  }
};

// Get posts by category
export const getPostsByCategory = async (categoryId, page = 1, perPage = 10) => {
  try {
    const params = new URLSearchParams({
      categories: categoryId.toString(),
      page: page.toString(),
      per_page: perPage.toString(),
      _embed: 'true',
      status: 'publish',
      orderby: 'date',
      order: 'desc',
    });

    const url = `${WP_API_BASE}/posts?${params}`;
    const cacheKey = `category_posts_${categoryId}_${page}_${perPage}`;
    
    // Check cache first
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }

    const response = await fetchWithRetry(url);
    const posts = await handleResponse(response);
    
    const totalPosts = parseInt(response.headers.get('X-WP-Total') || '0');
    const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '1');

    const result = {
      posts,
      pagination: {
        currentPage: page,
        totalPages,
        totalPosts,
        perPage,
        hasMore: page < totalPages,
      },
    };
    
    // Cache the result
    cache.set(cacheKey, {
      data: result,
      timestamp: Date.now(),
    });

    return result;
  } catch (error) {
    console.error('Error fetching posts by category:', error);
    
    // Return cached data if available
    const cacheKey = `category_posts_${categoryId}_${page}_${perPage}`;
    const cached = cache.get(cacheKey);
    if (cached) {
      console.warn('Returning cached category posts due to API error');
      return cached.data;
    }
    
    throw new Error('Failed to fetch posts by category from WordPress');
  }
};

// Check if comments are enabled for a post
export const isCommentsEnabled = async (postId) => {
  try {
    const url = `${WP_API_BASE}/posts/${postId}`;
    const cacheKey = `post_comments_status_${postId}`;
    
    // Check cache first
    const cached = cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data;
    }

    const response = await fetchWithRetry(url);
    const post = await handleResponse(response);
    
    const enabled = post.comment_status === 'open';
    
    // Cache the result
    cache.set(cacheKey, {
      data: enabled,
      timestamp: Date.now(),
    });
    
    return enabled;
  } catch (error) {
    console.error('Error checking comments status:', error);
    
    // Return cached data if available
    const cached = cache.get(`post_comments_status_${postId}`);
    if (cached) {
      console.warn('Returning cached comments status due to API error');
      return cached.data;
    }
    
    throw new Error('Failed to check comments status from WordPress');
  }
};

// Alias for getPostBySlug to maintain API compatibility
export const getPost = getPostBySlug;