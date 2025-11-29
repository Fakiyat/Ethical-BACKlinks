import React from 'react';
import { Box, Typography, Card, CardContent, Grid, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Icon } from '@iconify/react';
import Link from 'next/link';

const InternalLinksContainer = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(6),
  marginBottom: theme.spacing(4),
  padding: theme.spacing(4),
  background: 'linear-gradient(135deg, rgba(5, 74, 218, 0.02), rgba(248, 249, 250, 0.8))',
  borderRadius: '20px',
  border: '1px solid rgba(5, 74, 218, 0.1)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #F80, #054ADA)',
    borderRadius: '20px 20px 0 0',
  },
}));

const InternalLinkCard = styled(Card)(({ theme }) => ({
  height: '100%',
  borderRadius: '16px',
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 25px rgba(5, 74, 218, 0.15)',
    border: '1px solid rgba(5, 74, 218, 0.2)',
  },
}));

const LinkIcon = styled(Icon)(({ theme }) => ({
  color: '#F80',
  marginRight: theme.spacing(1),
  fontSize: '1.2rem',
}));

const CategoryChip = styled(Chip)(({ theme }) => ({
  background: 'rgba(5, 74, 218, 0.1)',
  color: '#054ADA',
  fontSize: '0.75rem',
  height: '24px',
  borderRadius: '12px',
  fontWeight: 500,
  border: '1px solid rgba(5, 74, 218, 0.2)',
}));

const InternalLinks = ({
  suggestedPosts = [],
  currentPostTitle = '',
  maxDisplay = 3,
  title = 'Related Articles',
  showRelevanceScore = false
}) => {
  if (!suggestedPosts || suggestedPosts.length === 0) {
    return null;
  }

  const displayPosts = suggestedPosts.slice(0, maxDisplay);

  const handlePostClick = (post) => {
    // Analytics tracking for internal link clicks
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'internal_link_click', {
        event_category: 'Internal Navigation',
        event_label: post.title || post.slug,
        value: 1
      });
    }
  };

  return (
    <InternalLinksContainer>
      <Box sx={{ mb: 3, textAlign: 'center' }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: '#1a202c',
            mb: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
          }}
        >
          <LinkIcon icon="mdi:link-variant" />
          {title}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: '#666',
            maxWidth: '600px',
            margin: '0 auto',
          }}
        >
          Continue exploring these expert insights on link building and SEO strategies.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {displayPosts.map((post, index) => (
          <Grid item xs={12} md={maxDisplay === 1 ? 12 : 6} lg={maxDisplay <= 2 ? 6 : 4} key={post.id || index}>
            <Link href={`/blog/${post.slug}`} passHref legacyBehavior>
              <InternalLinkCard
                component="a"
                onClick={() => handlePostClick(post)}
                sx={{
                  textDecoration: 'none',
                  display: 'block',
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  {/* Category */}
                  {post.category && (
                    <Box sx={{ mb: 2 }}>
                      <CategoryChip label={post.category} size="small" />
                    </Box>
                  )}

                  {/* Title */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      color: '#1a202c',
                      mb: 2,
                      fontSize: '1.1rem',
                      lineHeight: 1.4,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {post.title?.rendered || (typeof post.title === 'string' ? post.title : '') || ''}
                  </Typography>

                  {/* Excerpt */}
                  {post.excerpt && (
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#666',
                        lineHeight: 1.5,
                        mb: 2,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {post.excerpt}
                    </Typography>
                  )}

                  {/* Metadata */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      mt: 'auto',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Icon icon="mdi:clock-outline" style={{ color: '#999', fontSize: '0.9rem' }} />
                      <Typography variant="caption" sx={{ color: '#999' }}>
                        {post.readTime || '5 min read'}
                      </Typography>
                    </Box>

                    {/* Relevance Score (for debugging/admin) */}
                    {showRelevanceScore && post.relevanceScore && (
                      <Typography variant="caption" sx={{ color: '#F80', fontWeight: 600 }}>
                        {Math.round(post.relevanceScore * 100)}% match
                      </Typography>
                    )}

                    <Icon
                      icon="mdi:arrow-right"
                      style={{
                        color: '#054ADA',
                        fontSize: '1.2rem',
                        transition: 'transform 0.3s ease',
                      }}
                    />
                  </Box>
                </CardContent>
              </InternalLinkCard>
            </Link>
          </Grid>
        ))}
      </Grid>

      {/* Schema markup for internal links */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": title,
            "description": `Related articles for ${currentPostTitle}`,
            "numberOfItems": displayPosts.length,
            "itemListElement": displayPosts.map((post, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "url": `https://www.ethicalbacklinks.com/blog/${post.slug}`,
              "name": post.title?.rendered || (typeof post.title === 'string' ? post.title : '') || '',
            }))
          })
        }}
      />
    </InternalLinksContainer>
  );
};

// Utility component for contextual internal links within content
export const ContextualInternalLink = ({
  href,
  children,
  title,
  category = 'Link Building',
  ...props
}) => {
  const handleClick = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'contextual_link_click', {
        event_category: 'Internal Navigation',
        event_label: href,
        value: 1
      });
    }
  };

  return (
    <Link href={href} passHref legacyBehavior>
      <Box
        component="a"
        onClick={handleClick}
        sx={{
          color: '#054ADA',
          textDecoration: 'none',
          fontWeight: 600,
          borderBottom: '2px solid transparent',
          transition: 'all 0.3s ease',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 0.5,
          '&:hover': {
            borderBottom: '2px solid #054ADA',
            transform: 'translateY(-1px)',
          },
        }}
        title={title}
        {...props}
      >
        {children}
        <Icon icon="mdi:open-in-new" style={{ fontSize: '0.9rem', opacity: 0.7 }} />
      </Box>
    </Link>
  );
};

// Hook for generating internal link suggestions
export const useInternalLinkSuggestions = (currentPost, allPosts, maxSuggestions = 5) => {
  return React.useMemo(() => {
    if (!currentPost?.content || !allPosts?.length) return [];

    const currentWords = currentPost.content
      .toLowerCase()
      .replace(/<[^>]*>/g, '')
      .split(/\s+/)
      .filter(word => word.length > 3);

    const currentWordSet = new Set(currentWords);

    const scoredPosts = allPosts
      .filter(post => post.id !== currentPost.id) // Exclude current post
      .map(post => {
        const postContent = [
          post.title?.rendered || (typeof post.title === 'string' ? post.title : '') || '',
          post.content?.rendered || (typeof post.content === 'string' ? post.content : '') || '',
          post.excerpt?.rendered || (typeof post.excerpt === 'string' ? post.excerpt : '') || ''
        ].join(' ');

        const postWords = postContent
          .toLowerCase()
          .replace(/<[^>]*>/g, '')
          .split(/\s+/)
          .filter(word => word.length > 3);

        const postWordSet = new Set(postWords);
        const commonWords = [...currentWordSet].filter(word => postWordSet.has(word));
        const score = commonWords.length / Math.max(currentWordSet.size, postWordSet.size);

        return { ...post, relevanceScore: score, commonWords: commonWords.slice(0, 5) };
      })
      .filter(post => post.relevanceScore > 0.05) // Minimum relevance threshold
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, maxSuggestions);

    return scoredPosts;
  }, [currentPost, allPosts, maxSuggestions]);
};

export default InternalLinks;