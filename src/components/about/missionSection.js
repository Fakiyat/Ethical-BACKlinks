import React from 'react';
import { styled, keyframes } from '@mui/material/styles';
import {
  Box,
  Container,
  Typography,
  Grid,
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

const fadeInLeft = keyframes`
  from { 
    opacity: 0; 
    transform: translateX(-40px); 
  }
  to { 
    opacity: 1; 
    transform: translateX(0); 
  }
`;

const fadeInRight = keyframes`
  from { 
    opacity: 0; 
    transform: translateX(40px); 
  }
  to { 
    opacity: 1; 
    transform: translateX(0); 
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

// Styled components for animated content
const AnimatedLeftContent = styled(Box)({
  animation: `${fadeInLeft} 1s ease-out both`,
});

const AnimatedRightContent = styled(Box)({
  animation: `${fadeInRight} 1s ease-out 0.2s both`,
});

const FloatingElement = styled(Box)(({ delay = 0 }) => ({
  position: 'absolute',
  width: 30,
  height: 30,
  borderRadius: '50%',
  background: 'rgba(255, 255, 255, 0.2)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  animation: `${float} ${6 + delay}s ease-in-out infinite`,
  animationDelay: `${delay * -1.5}s`,
}));

// Mission Section
const MissionSection = () => {
  return (
    <SectionWrapper variant="secondary">
      <ContentWrapper maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} md={6}>
            <AnimatedLeftContent>
              <MainHeading variant="h2" sx={{ textAlign: 'center', mb: 3 }}>
                Our <span className="highlight">Mission</span>
              </MainHeading>
              <Typography
                variant="h5"
                sx={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  lineHeight: 1.6,
                  mb: 4,
                  fontWeight: 400,
                  textAlign: 'center',
                  fontFamily: '"DM Sans", sans-serif',
                }}
              >
                To revolutionize link building through ethical practices, transparency, and genuine relationships. 
                We believe every business deserves to compete fairly in search results.
              </Typography>
              
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: 3, 
                alignItems: 'center' 
              }}>
                {[
                  { icon: 'mdi:target', text: 'Make SEO accessible to businesses of all sizes' },
                  { icon: 'mdi:handshake', text: 'Build lasting partnerships, not transactional relationships' },
                  { icon: 'mdi:shield-check', text: 'Maintain the highest ethical standards in our industry' },
                ].map((item, index) => (
                  <Box 
                    key={index} 
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 2,
                      animation: `${fadeInLeft} 1s ease-out ${0.3 + index * 0.1}s both`,
                    }}
                  >
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: '50%',
                        background: 'linear-gradient(45deg, #F80, #FFB84D)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 4px 16px rgba(255, 136, 0, 0.3)',
                        transition: 'transform 0.3s ease',
                        '&:hover': {
                          transform: 'scale(1.1)',
                        },
                      }}
                    >
                      <Icon icon={item.icon} width={24} height={24} color="#fff" />
                    </Box>
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        color: 'rgba(255, 255, 255, 0.9)', 
                        fontWeight: 500,
                        fontFamily: '"DM Sans", sans-serif',
                        lineHeight: 1.5,
                      }}
                    >
                      {item.text}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </AnimatedLeftContent>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <AnimatedRightContent sx={{ textAlign: 'center' }}>
              <Box
                sx={{
                  width: { xs: 280, md: 350 },
                  height: { xs: 280, md: 350 },
                  borderRadius: '24px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 16px 40px rgba(255, 136, 0, 0.2)',
                  },
                }}
              >
                <Icon 
                  icon="mdi:rocket-launch" 
                  width={120} 
                  height={120} 
                  color="#F80"
                  style={{ 
                    filter: 'drop-shadow(0 8px 32px rgba(255, 136, 0, 0.5))',
                    transition: 'transform 0.3s ease',
                  }}
                />
                
                {/* Floating mission elements */}
                {['mdi:heart', 'mdi:star', 'mdi:trophy', 'mdi:lightbulb'].map((icon, i) => (
                  <FloatingElement
                    key={i}
                    delay={i}
                    sx={{
                      top: `${20 + (i * 20)}%`,
                      left: `${15 + (i * 20)}%`,
                      transition: 'background 0.3s ease',
                      '&:hover': {
                        background: 'rgba(255, 136, 0, 0.3)',
                      },
                    }}
                  >
                    <Icon icon={icon} width={16} height={16} color="#fff" />
                  </FloatingElement>
                ))}
              </Box>
            </AnimatedRightContent>
          </Grid>
        </Grid>
      </ContentWrapper>
    </SectionWrapper>
  );
};

export default MissionSection;