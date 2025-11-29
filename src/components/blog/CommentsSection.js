
import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Avatar,
  Paper,
  Divider,
  Alert,
  CircularProgress,
  Collapse,
  IconButton,
  Chip,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import { Icon } from '@iconify/react';

// Animations
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

// Styled Components
const CommentCard = styled(Paper)(({ theme, isReply = false }) => ({
  padding: isReply ? '16px' : '24px',
  marginBottom: '16px',
  marginLeft: isReply ? '40px' : '0',
  borderRadius: '16px',
  background: isReply ? 'rgba(248, 249, 250, 0.8)' : 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  border: `1px solid ${isReply ? 'rgba(5, 74, 218, 0.1)' : 'rgba(255, 255, 255, 0.2)'}`,
  boxShadow: isReply ? '0 2px 8px rgba(0, 0, 0, 0.05)' : '0 4px 20px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s ease',
  animation: `${fadeInUp} 0.5s ease-out`,
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: isReply ? '0 4px 16px rgba(0, 0, 0, 0.1)' : '0 8px 32px rgba(0, 0, 0, 0.15)',
  },
}));

const CommentForm = styled(Paper)(({ theme }) => ({
  padding: '32px',
  borderRadius: '20px',
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(5, 74, 218, 0.1)',
  boxShadow: '0 8px 32px rgba(5, 74, 218, 0.1)',
  marginBottom: '32px',
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    background: 'rgba(248, 249, 250, 0.8)',
    '&:hover fieldset': {
      borderColor: '#054ADA',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#054ADA',
    },
  },
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #054ADA, #003FC1)',
  color: '#fff',
  borderRadius: '12px',
  textTransform: 'none',
  fontWeight: 600,
  padding: '12px 32px',
  boxShadow: '0 4px 20px rgba(5, 74, 218, 0.3)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(45deg, #003FC1, #054ADA)',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 30px rgba(5, 74, 218, 0.4)',
  },
  '&:disabled': {
    background: '#ccc',
    transform: 'none',
    boxShadow: 'none',
  },
}));

const ReplyButton = styled(Button)(({ theme }) => ({
  color: '#054ADA',
  textTransform: 'none',
  fontWeight: 500,
  fontSize: '0.875rem',
  padding: '4px 12px',
  borderRadius: '8px',
  '&:hover': {
    background: 'rgba(5, 74, 218, 0.1)',
  },
}));

// Format comment data
const formatComment = (comment) => ({
  id: comment.id,
  content: comment.content?.rendered || '',
  authorName: comment.author_name || 'Anonymous',
  authorEmail: comment.author_email || '',
  authorUrl: comment.author_url || '',
  authorAvatar: comment.author_avatar_urls?.['48'] || `https://www.gravatar.com/avatar/${comment.author_email}?s=48&d=mp`,
  date: new Date(comment.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }),
  parentId: comment.parent || 0,
  postId: comment.post,
  status: comment.status,
});

// Individual Comment Component
const CommentItem = ({ comment, onReply, postId, level = 0 }) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replies, setReplies] = useState([]);
  const [loadingReplies, setLoadingReplies] = useState(false);

  const isReply = level > 0;
  const maxLevel = 3; // Maximum nesting level

  const loadReplies = async () => {
    if (replies.length > 0) return; // Already loaded
    
    try {
      setLoadingReplies(true);
      const repliesData = await getCommentReplies(comment.id);
      setReplies(repliesData.map(formatComment));
    } catch (error) {
      console.error('Error loading replies:', error);
    } finally {
      setLoadingReplies(false);
    }
  };

  const handleReplySubmit = (newReply) => {
    setReplies(prev => [...prev, newReply]);
    setShowReplyForm(false);
    if (onReply) onReply(newReply);
  };

  return (
    <Box sx={{ animation: `${slideIn} 0.5s ease-out` }}>
      <CommentCard isReply={isReply}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Avatar
            src={comment.authorAvatar}
            alt={comment.authorName}
            sx={{
              width: isReply ? 36 : 48,
              height: isReply ? 36 : 48,
              border: '2px solid rgba(5, 74, 218, 0.1)',
            }}
          />
          
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
              <Typography
                variant="h6"
                sx={{
                  fontSize: isReply ? '0.95rem' : '1.1rem',
                  fontWeight: 600,
                  color: '#1a1a1a',
                }}
              >
                {comment.authorName}
              </Typography>
              
              <Typography
                variant="caption"
                sx={{
                  color: '#666',
                  fontSize: '0.8rem',
                }}
              >
                {comment.date}
              </Typography>
              
              {comment.status === 'hold' && (
                <Chip
                  label="Pending Approval"
                  size="small"
                  sx={{
                    fontSize: '0.7rem',
                    height: '20px',
                    backgroundColor: 'rgba(255, 136, 0, 0.1)',
                    color: '#F80',
                  }}
                />
              )}
            </Box>
            
            <Typography
              variant="body1"
              sx={{
                color: '#333',
                lineHeight: 1.6,
                mb: 2,
                fontSize: isReply ? '0.9rem' : '1rem',
                '& p': { margin: 0 },
              }}
              dangerouslySetInnerHTML={{ __html: comment.content }}
            />
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {level < maxLevel && (
                <ReplyButton
                  startIcon={<Icon icon="mdi:reply" width="16" height="16" />}
                  onClick={() => setShowReplyForm(!showReplyForm)}
                >
                  Reply
                </ReplyButton>
              )}
              
              {comment.parentId === 0 && (
                <ReplyButton
                  startIcon={<Icon icon="mdi:comment-outline" width="16" height="16" />}
                  onClick={loadReplies}
                  disabled={loadingReplies}
                >
                  {loadingReplies ? (
                    <CircularProgress size={16} />
                  ) : (
                    `${replies.length || ''} Replies`
                  )}
                </ReplyButton>
              )}
            </Box>
          </Box>
        </Box>
      </CommentCard>
      
      {/* Reply Form */}
      <Collapse in={showReplyForm}>
        <Box sx={{ ml: isReply ? 2 : 6, mb: 2 }}>
          <CommentFormComponent
            postId={postId}
            parentId={comment.id}
            onSubmit={handleReplySubmit}
            isReply={true}
            onCancel={() => setShowReplyForm(false)}
          />
        </Box>
      </Collapse>
      
      {/* Replies */}
      {replies.length > 0 && (
        <Box sx={{ ml: 2 }}>
          {replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              postId={postId}
              level={level + 1}
              onReply={onReply}
            />
          ))}
        </Box>
      )}
    </Box>
  );
};

// Comment Form Component
const CommentFormComponent = ({ postId, parentId = 0, onSubmit, isReply = false, onCancel }) => {
  const [formData, setFormData] = useState({
    authorName: '',
    authorEmail: '',
    authorUrl: '',
    content: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.authorName.trim() || !formData.authorEmail.trim() || !formData.content.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      
      const commentData = {
        ...formData,
        postId,
        parent: parentId,
      };
      
      const newComment = await postComment(commentData);
      const formattedComment = formatComment(newComment);
      
      setSuccess(true);
      setFormData({ authorName: '', authorEmail: '', authorUrl: '', content: '' });
      
      if (onSubmit) {
        onSubmit(formattedComment);
      }
      
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    setError(null);
  };

  return (
    <CommentForm>
      <Typography
        variant="h6"
        sx={{
          fontSize: isReply ? '1.1rem' : '1.3rem',
          fontWeight: 600,
          color: '#1a1a1a',
          mb: 3,
        }}
      >
        {isReply ? 'Post a Reply' : 'Leave a Comment'}
      </Typography>
      
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: '12px' }}>
          {error}
        </Alert>
      )}
      
      {success && (
        <Alert severity="success" sx={{ mb: 3, borderRadius: '12px' }}>
          Comment submitted successfully! It may take a moment to appear.
        </Alert>
      )}
      
      <Box component="form" onSubmit={handleSubmit}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2, mb: 3 }}>
          <StyledTextField
            label="Name *"
            value={formData.authorName}
            onChange={handleChange('authorName')}
            required
            disabled={submitting}
          />
          <StyledTextField
            label="Email *"
            type="email"
            value={formData.authorEmail}
            onChange={handleChange('authorEmail')}
            required
            disabled={submitting}
          />
        </Box>
        
        <StyledTextField
          label="Website"
          value={formData.authorUrl}
          onChange={handleChange('authorUrl')}
          fullWidth
          sx={{ mb: 3 }}
          disabled={submitting}
        />
        
        <StyledTextField
          label="Comment *"
          multiline
          rows={isReply ? 3 : 4}
          value={formData.content}
          onChange={handleChange('content')}
          fullWidth
          required
          sx={{ mb: 3 }}
          disabled={submitting}
        />
        
        <Box sx={{ display: 'flex', gap: 2, justifyContent: isReply ? 'space-between' : 'flex-end' }}>
          {isReply && onCancel && (
            <Button
              onClick={onCancel}
              disabled={submitting}
              sx={{ color: '#666' }}
            >
              Cancel
            </Button>
          )}
          
          <SubmitButton
            type="submit"
            disabled={submitting}
            startIcon={
              submitting ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <Icon icon="mdi:send" width="18" height="18" />
              )
            }
          >
            {submitting ? 'Posting...' : isReply ? 'Post Reply' : 'Post Comment'}
          </SubmitButton>
        </Box>
      </Box>
    </CommentForm>
  );
};

// Main Comments Section Component
const CommentsSection = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    if (!postId) return;
    
    const fetchComments = async () => {
      try {
        setLoading(true);
        const { comments: fetchedComments, pagination: paginationData } = await getComments(postId, 1, 10);
        const formattedComments = fetchedComments.map(formatComment);
        setComments(formattedComments);
        setPagination(paginationData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [postId]);

  const loadMoreComments = async () => {
    if (!pagination?.hasMore || loadingMore) return;

    try {
      setLoadingMore(true);
      const { comments: newComments } = await getComments(
        postId,
        pagination.currentPage + 1,
        10
      );
      const formattedComments = newComments.map(formatComment);
      setComments(prev => [...prev, ...formattedComments]);
      setPagination(prev => ({
        ...prev,
        currentPage: prev.currentPage + 1,
        hasMore: prev.currentPage + 1 < prev.totalPages,
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleNewComment = (newComment) => {
    setComments(prev => [newComment, ...prev]);
  };

  if (!postId) {
    return null;
  }

  return (
    <Box sx={{ mt: 8 }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: '#1a1a1a',
          mb: 1,
          fontSize: { xs: '1.8rem', md: '2.2rem' },
        }}
      >
        Comments
        {pagination?.totalComments > 0 && (
          <Chip
            label={pagination.totalComments}
            sx={{
              ml: 2,
              backgroundColor: 'rgba(5, 74, 218, 0.1)',
              color: '#054ADA',
              fontWeight: 600,
            }}
          />
        )}
      </Typography>
      
      <Typography
        variant="body1"
        sx={{
          color: '#666',
          mb: 4,
        }}
      >
        Join the discussion and share your thoughts!
      </Typography>

      {/* Comment Form */}
      <CommentFormComponent
        postId={postId}
        onSubmit={handleNewComment}
      />

      {/* Comments List */}
      {loading ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <CircularProgress size={40} sx={{ color: '#054ADA' }} />
          <Typography sx={{ mt: 2, color: '#666' }}>
            Loading comments...
          </Typography>
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ borderRadius: '12px' }}>
          {error}
        </Alert>
      ) : comments.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Icon
            icon="mdi:comment-outline"
            width="64"
            height="64"
            style={{ color: '#ccc', marginBottom: '16px' }}
          />
          <Typography variant="h6" sx={{ color: '#666', mb: 1 }}>
            No comments yet
          </Typography>
          <Typography variant="body2" sx={{ color: '#888' }}>
            Be the first to share your thoughts!
          </Typography>
        </Box>
      ) : (
        <>
          {comments.filter(comment => comment.parentId === 0).map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              postId={postId}
              onReply={handleNewComment}
            />
          ))}
          
          {pagination?.hasMore && (
            <Box sx={{ textAlign: 'center', mt: 4 }}>
              <Button
                onClick={loadMoreComments}
                disabled={loadingMore}
                sx={{
                  color: '#054ADA',
                  borderColor: '#054ADA',
                  borderRadius: '12px',
                  textTransform: 'none',
                  fontWeight: 600,
                }}
                variant="outlined"
              >
                {loadingMore ? (
                  <>
                    <CircularProgress size={18} sx={{ mr: 1 }} />
                    Loading...
                  </>
                ) : (
                  `Load More Comments (${pagination.totalComments - comments.length} remaining)`
                )}
              </Button>
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default CommentsSection;