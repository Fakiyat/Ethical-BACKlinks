import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import Link from 'next/link';
import { Icon } from '@iconify/react';

const PostCard = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  borderRadius: theme.shape.borderRadius * 2,
  overflow: 'hidden',
  backgroundColor: '#FFF0E5', // Light orange
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
  },
  cursor: 'pointer',
}));

const PostImage = styled('div')({
  width: '100%',
  height: '200px',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
});

const PostContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
}));

const RegularPostCard = ({ post }) => {
  if (!post) return null;

  return (
    <Link href={`/blog/${post.slug}`} passHref style={{ textDecoration: 'none', height: '100%' }}>
      <PostCard>
        <PostImage style={{ backgroundImage: `url(${post.image})` }} />
        <PostContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Chip label={post.category} size="small" sx={{ bgcolor: 'rgba(0,0,0,0.05)' }} />
            <Typography variant="caption" sx={{ color: '#555', display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Icon icon="mdi:clock-outline" /> {post.readTime}
            </Typography>
          </Box>
          <Typography variant="h6" component="h3" sx={{ fontWeight: 700, color: '#111', mb: 1, flexGrow: 1 }}>
            {post.title}
          </Typography>
        </PostContent>
      </PostCard>
    </Link>
  );
};

export default RegularPostCard; 