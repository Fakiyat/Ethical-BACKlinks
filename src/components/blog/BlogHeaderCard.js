import React from 'react';
import { Box, Typography, Chip, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Icon } from '@iconify/react';

const HeaderCard = styled(Box)(({ theme }) => ({
  backgroundColor: '#FFD1DC', // Light pink/salmon color
  borderRadius: theme.shape.borderRadius * 2,
  padding: theme.spacing(4),
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: theme.spacing(6),
}));

const BlogHeaderCard = () => {
  return (
    <HeaderCard>
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={7}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 800, color: '#111', mb: 2 }}>
            We Studied the Impact of AI Search on SEO Traffic. Here's What We Learned.
          </Typography>
          <Typography variant="body1" sx={{ color: '#333', mb: 3 }}>
            Our research shows AI search visitors could surpass traditional search visitors in 2028. Plus much more.
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" sx={{ color: '#555' }}>
              Jun 09, 2025
            </Typography>
            <Chip label="Original Research & Studies" size="small" sx={{ bgcolor: 'rgba(0,0,0,0.05)' }} />
            <Typography variant="body2" sx={{ color: '#555', display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Icon icon="mdi:clock-outline" /> 8 min read
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'block' } }}>
          <Box
            component="img"
            src="/api/placeholder/400/250" // Placeholder for the illustration
            alt="AI Search Impact Illustration"
            sx={{
              width: '100%',
              height: 'auto',
              maxHeight: '250px',
              objectFit: 'contain',
            }}
          />
        </Grid>
      </Grid>
    </HeaderCard>
  );
};

export default BlogHeaderCard; 