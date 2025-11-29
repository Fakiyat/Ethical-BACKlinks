import React from 'react';
import { Box, Typography, Chip, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import Link from 'next/link';
import { Icon } from '@iconify/react';

const FeaturedCard = styled(Box)(({ theme }) => ({
  backgroundColor: '#FFD1DC', // A light pink/salmon color
  borderRadius: theme.shape.borderRadius * 2,
  padding: theme.spacing(4),
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: theme.spacing(6),
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
  },
  cursor: 'pointer',
}));

const FeaturedPostCard = ({ post }) => {
  if (!post) return null;

  return (
    <Link href={`/blog/${post.slug}`} passHref style={{ textDecoration: 'none' }}>
      <FeaturedCard>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={7}>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 800, color: '#111', mb: 2 }}>
              {post.title}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Chip label={post.category} size="small" sx={{ bgcolor: 'rgba(0,0,0,0.05)' }} />
              <Typography variant="body2" sx={{ color: '#555', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Icon icon="mdi:clock-outline" /> {post.readTime}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'block' } }}>
            <Box
              component="img"
              src={post.image}
              alt={post.title}
              sx={{
                width: '100%',
                height: 'auto',
                maxHeight: '250px',
                objectFit: 'contain',
                borderRadius: 2,
              }}
            />
          </Grid>
        </Grid>
      </FeaturedCard>
    </Link>
  );
};

export default FeaturedPostCard; 