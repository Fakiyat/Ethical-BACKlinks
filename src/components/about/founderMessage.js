import React from 'react';
import { styled, keyframes } from '@mui/material/styles';
import {
  Box,
  Container,
  Typography,
  Grid,
} from '@mui/material';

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

const FounderImage = styled('img')(({ theme }) => ({
  width: '100%',
  maxWidth: '400px',
  height: '400px',
  borderRadius: '20px',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  objectFit: 'cover',
  boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
  animation: `${fadeInLeft} 1s ease-out 0.2s both`,
  [theme.breakpoints.down('md')]: {
    maxWidth: '300px',
    height: '300px',
    margin: '0 auto',
    display: 'block',
  },
}));

const MessageContent = styled(Box)(({ theme }) => ({
  animation: `${fadeInRight} 1s ease-out 0.4s both`,
  [theme.breakpoints.down('md')]: {
    textAlign: 'center',
  },
}));

const MessageText = styled(Typography)(({ theme }) => ({
  fontFamily: '"DM Sans", sans-serif',
  fontSize: '1.1rem',
  lineHeight: 1.8,
  color: 'rgba(255, 255, 255, 0.9)',
  marginBottom: '24px',
  fontWeight: 400,
  textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
}));

const SignatureBox = styled(Box)(({ theme }) => ({
  marginTop: '32px',
  padding: '24px',
  background: 'rgba(255, 136, 0, 0.1)',
  borderRadius: '16px',
  border: '1px solid rgba(255, 136, 0, 0.2)',
  backdropFilter: 'blur(10px)',
}));

const SignatureName = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 700,
  fontSize: '1.3rem',
  color: '#F80',
  marginBottom: '8px',
}));

const SignatureTitle = styled(Typography)(({ theme }) => ({
  fontFamily: '"DM Sans", sans-serif',
  fontSize: '1rem',
  color: 'rgba(255, 255, 255, 0.8)',
  fontStyle: 'italic',
}));

const FounderMessage = () => {
  return (
    <SectionWrapper variant="secondary">
      <ContentWrapper maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <MainHeading variant="h2" sx={{ mb: 3 }}>
            Founder's <span className="highlight">Message</span>
          </MainHeading>
        </Box>

        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={5}>
            <FounderImage 
              src="/Athar.png" 
              alt="Sheikh Athar - Founder & SEO Strategist"
            />
          </Grid>
          
          <Grid item xs={12} md={7}>
            <MessageContent>
              <MessageText>
                After spending years in the SEO and link-building industry, I noticed a frustrating pattern i.e., shortcuts, spammy tactics, and a lack of real strategy.
              </MessageText>
              
              <MessageText>
                Brands were paying for backlinks, but not getting real value in return. That's when I decided to build something different.
              </MessageText>
              
              <MessageText>
                Ethical Backlinks was born from the belief that sustainable SEO should be built on trust, relevance, and real relationships. No black hat. No vanity metrics. Just honest, data-backed work that moves the needle.
              </MessageText>
              
              <MessageText>
                Today, I lead a passionate and expert team that helps SaaS companies and digital brands grow with clean, white-hat link building that Google actually loves. Our focus is simple: ROI, relevance, and results without the noise.
              </MessageText>
              
              <MessageText sx={{ mb: 0 }}>
                If you're ready to scale with confidence, we're here to help.
              </MessageText>
              
              <SignatureBox>
                <SignatureName>
                  Sheikh Athar
                </SignatureName>
                <SignatureTitle>
                  Founder & SEO Strategist, EthicalBacklinks.com
                </SignatureTitle>
              </SignatureBox>
            </MessageContent>
          </Grid>
        </Grid>
      </ContentWrapper>
    </SectionWrapper>
  );
};

export default FounderMessage;