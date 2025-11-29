import React from 'react';
import { styled, keyframes } from '@mui/material/styles';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Card,
  TextField,
} from '@mui/material';
import { Icon } from '@iconify/react';

// Shared animations
const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-20px) rotate(2deg); }
  66% { transform: translateY(-10px) rotate(-1deg); }
`;

const fadeInUp = keyframes`
  from { 
    opacity: 0; 
    transform: translateY(40px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
`;


const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

// Shared styled components
const SectionWrapper = styled(Box)(({ theme, variant = 'primary' }) => ({
  background: variant === 'primary' 
    ? `linear-gradient(-45deg, #054ADA, #003FC1, #000, #054ADA, #003FC1)`
    : variant === 'secondary'
    ? `linear-gradient(135deg, #000 0%, #054ADA 50%, #003FC1 100%)`
    : variant === 'tertiary'
    ? `linear-gradient(45deg, #054ADA 0%, #003FC1 50%, #000 100%)`
    : '#fff',
  backgroundSize: variant !== 'light' ? '400% 400%' : 'auto',
  animation: variant !== 'light' ? `${gradientShift} 20s ease infinite` : 'none',
  padding: '120px 0',
  position: 'relative',
  overflow: 'hidden',
  [theme.breakpoints.down('md')]: {
    padding: '80px 0',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: variant !== 'light' ? `
      radial-gradient(circle at 20% 20%, rgba(255, 136, 0, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255, 136, 0, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)
    ` : `
      radial-gradient(circle at 20% 20%, rgba(5, 74, 218, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(5, 74, 218, 0.03) 0%, transparent 50%)
    `,
    zIndex: 1,
    pointerEvents: 'none',
  },
}));


const ContentWrapper = styled(Container)(({ theme }) => ({
  position: 'relative',
  zIndex: 2,
  [theme.breakpoints.down('sm')]: {
    padding: '0 12px',
  },
}));

const MainHeading = styled(Typography)(({ theme, light = false }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 800,
  fontSize: 'clamp(2.2rem, 6vw, 4rem)',
  lineHeight: 1.1,
  color: light ? '#000' : '#fff',
  marginBottom: '24px',
  textShadow: light ? 'none' : '0 4px 20px rgba(0, 0, 0, 0.3)',
  animation: `${fadeInUp} 1s ease-out`,
  letterSpacing: '-0.02em',
  position: 'relative',
  '& .highlight': {
    background: 'linear-gradient(45deg, #F80, #FFB84D)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    position: 'relative',
    display: 'inline-block',
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: '-4px',
      left: '0',
      right: '0',
      height: '3px',
      background: 'linear-gradient(90deg, #F80, #FFB84D)',
      borderRadius: '2px',
      [theme.breakpoints.down('sm')]: {
        height: '2px',
        bottom: '-2px',
      },
    },
  },
}));

const SubHeading = styled(Typography)(({ theme, light = false }) => ({
  fontFamily: '"DM Sans", sans-serif',
  fontSize: 'clamp(1rem, 2.2vw, 1.4rem)',
  lineHeight: 1.6,
  color: light ? 'rgba(0, 0, 0, 0.7)' : 'rgba(255, 255, 255, 0.9)',
  marginBottom: '40px',
  maxWidth: '800px',
  fontWeight: 400,
  textShadow: light ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.2)',
  animation: `${fadeInUp} 1s ease-out 0.2s both`,
}));


const EmergencyContactSection = () => {
  return (
    <SectionWrapper variant="light">
      <ContentWrapper maxWidth="md">
        <Box sx={{ textAlign: 'center' }}>
          <MainHeading variant="h2" light sx={{ mb: 3 }}>
            Need <span className="highlight">Urgent</span> Help?
          </MainHeading>
          <SubHeading variant="h5" light sx={{ mb: 4 }}>
            Algorithm penalty? Competitor attack? We offer 24/7 emergency SEO support for critical situations.
          </SubHeading>
          
          <Box sx={{ 
            background: 'linear-gradient(135deg, rgba(255, 136, 0, 0.1) 0%, rgba(5, 74, 218, 0.1) 100%)',
            borderRadius: '24px',
            padding: '40px',
            border: '2px solid rgba(255, 136, 0, 0.2)',
            backdropFilter: 'blur(10px)',
            mb: 4
          }}>
            <Typography
              variant="h4"
              sx={{
                fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                fontWeight: 800,
                color: '#054ADA',
                mb: 2
              }}
            >
              🚨 Emergency Hotline
            </Typography>
            <Typography
              variant="h3"
              sx={{
                fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                fontWeight: 700,
                color: '#F80',
                mb: 3
              }}
            >
              +966 54 864 7313
            </Typography>
            <Typography variant="body1" sx={{ color: '#666', mb: 3 }}>
              Available 24/7 for critical SEO emergencies • Average response time: 15 minutes
            </Typography>
            
            <Grid container spacing={2} justifyContent="center">
              <Grid item xs={12} sm={6} md={4}>
                <Button
                  href="tel:+966548647313"
                  variant="contained"
                  fullWidth
                  sx={{
                    background: 'linear-gradient(45deg, #F80, #FFB84D)',
                    borderRadius: '50px',
                    padding: '12px 24px',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 32px rgba(255, 136, 0, 0.4)',
                    },
                  }}
                  startIcon={<Icon icon="mdi:phone" width={20} height={20} />}
                >
                  Call Now
                </Button>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Button
                  href="mailto:info@ethicalbacklinks.com"
                  variant="outlined"
                  fullWidth
                  sx={{
                    borderColor: '#054ADA',
                    color: '#054ADA',
                    borderRadius: '50px',
                    padding: '12px 24px',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderWidth: '2px',
                    '&:hover': {
                      background: '#054ADA',
                      color: '#fff',
                      transform: 'translateY(-2px)',
                    },
                  }}
                  startIcon={<Icon icon="mdi:email-fast" width={20} height={20} />}
                >
                  Emergency Email
                </Button>
              </Grid>
            </Grid>
          </Box>

          <Typography variant="body2" sx={{ color: '#666' }}>
            💡 Not an emergency? Use our regular contact methods above for faster, more personalized service.
          </Typography>
        </Box>
      </ContentWrapper>
    </SectionWrapper>
  );
};

export default EmergencyContactSection;