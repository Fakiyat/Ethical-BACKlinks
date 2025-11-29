// lib/comments-api.js - WordPress Comments API functions
const WP_API_BASE = process.env.NEXT_PUBLIC_WP_API_URL || 'https://blog.ethicalbacklinks.com/wp-json/wp/v2';

// Helper function to make API requests with retry logic
const fetchWithRetry = async (url, options = {}, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });
      
      // If successful or client error (4xx), return immediately
      if (response.ok || (response.status >= 400 && response.status < 500)) {
        return response;
      }
      
      // For server errors (5xx), retry
      if (i === retries - 1) throw new Error(`Server error: ${response.status}`);
      
      // Wait before retrying (exponential backoff)
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
      
    } catch (error) {
      if (i === retries - 1) throw error;
      
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
    }
  }
};

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`;
    
    try {
      const errorData = await response.json();
      if (errorData.message) {
        errorMessage = `${errorMessage} - ${errorData.message}`;
      }
    } catch (e) {
      console.warn('Could not parse error response:', e);
    }
    
    throw new Error(errorMessage);
  }
  return response.json();
};

// Get comments for a specific post
export const getComments = async (postId, page = 1, perPage = 10) => {
  try {
    const params = new URLSearchParams({
      post: postId.toString(),
      page: page.toString(),
      per_page: perPage.toString(),
      status: 'approve',
      orderby: 'date',
      order: 'asc',
      _embed: 'true',
    });

    const url = `${WP_API_BASE}/comments?${params}`;
    const response = await fetchWithRetry(url);
    const comments = await handleResponse(response);
    
    const totalComments = parseInt(response.headers.get('X-WP-Total') || '0');
    const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '1');

    return {
      comments,
      pagination: {
        currentPage: page,
        totalPages,
        totalComments,
        perPage,
        hasMore: page < totalPages,
      },
    };
  } catch (error) {
    console.error('Error fetching comments:', error);
    throw new Error('Failed to fetch comments from WordPress. Comments may be temporarily unavailable.');
  }
};

// Post a new comment
export const postComment = async (commentData) => {
  try {
    const response = await fetchWithRetry(`${WP_API_BASE}/comments`, {
      method: 'POST',
      body: JSON.stringify({
        post: commentData.postId,
        author_name: commentData.authorName,
        author_email: commentData.authorEmail,
        author_url: commentData.authorUrl || '',
        content: commentData.content,
        parent: commentData.parent || 0,
      }),
    });

    return handleResponse(response);
  } catch (error) {
    console.error('Error posting comment:', error);
    
    // Provide specific error messages based on the error type
    if (error.message.includes('403')) {
      throw new Error('Comments are disabled for this post or require approval.');
    } else if (error.message.includes('400')) {
      throw new Error('Invalid comment data. Please check your input and try again.');
    } else if (error.message.includes('429')) {
      throw new Error('Too many requests. Please wait a moment before commenting again.');
    }
    
    throw new Error('Failed to post comment. Please try again.');
  }
};

// Get comment replies
export const getCommentReplies = async (parentId) => {
  try {
    const url = `${WP_API_BASE}/comments?parent=${parentId}&status=approve&orderby=date&order=asc`;
    const response = await fetchWithRetry(url);
    return handleResponse(response);
  } catch (error) {
    console.error('Error fetching comment replies:', error);
    throw new Error('Failed to fetch comment replies');
  }
};