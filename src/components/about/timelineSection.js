import React from 'react';
import { styled, keyframes } from '@mui/material/styles';
import {
  Box,
  Container,
  Typography,
  Card,
  useTheme,
} from '@mui/material';
import { Icon } from '@iconify/react';

// Shared animations
const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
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
  // maxWidth: '800px',
  fontWeight: 400,
  textShadow: light ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.2)',
  animation: `${fadeInUp} 1s ease-out 0.2s both`,
}));

const timeline = [
  { year: '2018', event: 'Founded with a mission to make quality link building accessible', icon: 'mdi:rocket-launch' },
  { year: '2019', event: 'Reached 50 clients and established our white-hat methodology', icon: 'mdi:trending-up' },
  { year: '2020', event: 'Expanded team and developed proprietary outreach technology', icon: 'mdi:cog' },
  { year: '2021', event: 'Hit 1M+ links built milestone and launched enterprise services', icon: 'mdi:trophy' },
  { year: '2022', event: 'Opened international operations and AI-powered research tools', icon: 'mdi:earth' },
  { year: '2023', event: 'Achieved 500+ clients and industry recognition awards', icon: 'mdi:star' },
  { year: '2024', event: 'Leading innovation in ethical link building and AI integration', icon: 'mdi:brain' },
];

const TimelineSection = () => {
  const theme = useTheme(); // Add this hook to access theme

  return (
    <SectionWrapper variant="light">
      <ContentWrapper maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <MainHeading variant="h2" light sx={{ mb: 3 }}>
            Our <span className="highlight">Journey</span>
          </MainHeading>
          <SubHeading variant="h5" light>
            From a small startup to industry leaders. Here's how we've grown and evolved over the years.
          </SubHeading>
        </Box>

        <Box sx={{ position: 'relative' }}>
          {/* Timeline line - Fixed with proper theme access */}
          <Box
            sx={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: '4px',
              background: 'linear-gradient(180deg, #F80, #FFB84D, #054ADA)',
              transform: 'translateX(-50%)',
              borderRadius: '2px',
              [theme.breakpoints.down('md')]: {
                left: '20px',
              },
            }}
          />

          {timeline.map((item, index) => (
            <Box
              key={item.year}
              sx={{
                display: 'flex',
                alignItems: 'center',
                mb: 6,
                position: 'relative',
                [theme.breakpoints.down('md')]: {
                  flexDirection: 'row',
                  textAlign: 'left',
                },
                animation: `${fadeInUp} 1s ease-out ${index * 0.2}s both`,
                opacity: 0,
              }}
            >
              {/* Timeline dot - Fixed with proper theme access */}
              <Box
                sx={{
                  position: 'absolute',
                  left: '50%',
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  background: 'linear-gradient(45deg, #F80, #FFB84D)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: 'translateX(-50%)',
                  boxShadow: '0 8px 32px rgba(255, 136, 0, 0.3)',
                  border: '4px solid #fff',
                  zIndex: 2,
                  [theme.breakpoints.down('md')]: {
                    left: '20px',
                    width: 50,
                    height: 50,
                  },
                }}
              >
                <Icon icon={item.icon} width={24} height={24} color="#fff" />
              </Box>

              {/* Content - Fixed with proper theme access */}
              <Box
                sx={{
                  width: '45%',
                  ml: index % 2 === 0 ? 0 : 'auto',
                  mr: index % 2 === 0 ? 'auto' : 0,
                  textAlign: index % 2 === 0 ? 'right' : 'left',
                  [theme.breakpoints.down('md')]: {
                    width: 'calc(100% - 80px)',
                    ml: '80px',
                    textAlign: 'left',
                  },
                }}
              >
                <Card
                  sx={{
                    p: 3,
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(5, 74, 218, 0.1)',
                    borderRadius: '16px',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                >
                  <Typography
                    variant="h4"
                    sx={{
                      fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                      fontWeight: 800,
                      color: '#F80',
                      mb: 1,
                    }}
                  >
                    {item.year}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#333', fontWeight: 500, lineHeight: 1.6 }}>
                    {item.event}
                  </Typography>
                </Card>
              </Box>
            </Box>
          ))}
        </Box>
      </ContentWrapper>
    </SectionWrapper>
  );
};

export default TimelineSection;