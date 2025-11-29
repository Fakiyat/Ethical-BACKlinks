import React, { useState } from 'react';
import { styled, keyframes } from '@mui/material/styles';
import {
  Box,
  Container,
  Typography,
  Button,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { CalendlyPopup } from '../common/CalendlyPopup';
import { LeadForm } from '../common/LeadForm';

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
  // maxWidth: '800px',
  fontWeight: 400,
  textShadow: light ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.2)',
  animation: `${fadeInUp} 1s ease-out 0.2s both`,
}));

const StyledButton = styled(Button)(({ theme, variant: buttonVariant = 'primary' }) => ({
  background: buttonVariant === 'primary' 
    ? 'linear-gradient(45deg, #F80, #FFB84D)'
    : buttonVariant === 'secondary'
    ? 'linear-gradient(45deg, #054ADA, #003FC1)'
    : 'transparent',
  color: buttonVariant === 'outline' ? '#054ADA' : '#fff',
  padding: '16px 32px',
  borderRadius: '50px',
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 600,
  fontSize: '1rem',
  textTransform: 'none',
  boxShadow: buttonVariant === 'outline' 
    ? 'none' 
    : buttonVariant === 'primary'
    ? '0 8px 32px rgba(255, 136, 0, 0.3)'
    : '0 8px 32px rgba(5, 74, 218, 0.3)',
  border: buttonVariant === 'outline' ? '2px solid #054ADA' : '2px solid rgba(255, 255, 255, 0.2)',
  backdropFilter: 'blur(10px)',
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.4s ease',
  [theme.breakpoints.down('md')]: {
    padding: '14px 28px',
    fontSize: '0.95rem',
  },
  '&:hover': {
    transform: 'translateY(-4px) scale(1.02)',
    boxShadow: buttonVariant === 'outline'
      ? '0 8px 32px rgba(5, 74, 218, 0.2)'
      : buttonVariant === 'primary'
      ? '0 16px 48px rgba(255, 136, 0, 0.4)'
      : '0 16px 48px rgba(5, 74, 218, 0.4)',
    background: buttonVariant === 'outline'
      ? '#054ADA'
      : buttonVariant === 'primary'
      ? 'linear-gradient(45deg, #FFB84D, #F80)'
      : 'linear-gradient(45deg, #003FC1, #054ADA)',
    color: '#fff',
    '&::before': {
      left: '100%',
    },
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
    transition: 'left 0.6s ease',
  },
}));



const GlowingOrb = styled(Box)(({ theme }) => ({
  position: 'absolute',
  width: '300px',
  height: '300px',
  borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(255, 136, 0, 0.1) 0%, transparent 70%)',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  animation: `${pulse} 4s ease-in-out infinite`,
  zIndex: 1,
  filter: 'blur(40px)',
  [theme.breakpoints.down('md')]: {
    width: '200px',
    height: '200px',
    filter: 'blur(30px)',
  },
}));




const AboutCTA = () => {
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [leadFormOpen, setLeadFormOpen] = useState(false);
  
  return (
    <SectionWrapper variant="primary">
      <GlowingOrb />
      <ContentWrapper maxWidth="md">
        <Box sx={{ textAlign: 'center' }}>
          <MainHeading variant="h2" sx={{ mb: 3 }}>
            Ready to <span className="highlight">Partner</span> With Us?
          </MainHeading>
          <SubHeading variant="h5" sx={{ mb: 4 }}>
            Let's build something amazing together. Join the 500+ businesses who trust us 
            with their most important SEO initiatives.
          </SubHeading>
          
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', mb: 4 }}>
            <StyledButton
              variant="primary"
              size="large"
              onClick={() => setCalendlyOpen(true)}
              sx={{ minWidth: 200 }}
              startIcon={<Icon icon="mdi:calendar-check" width={20} height={20} />}
            >
              Schedule a Call
            </StyledButton>
            <StyledButton
              variant="outline"
              size="large"
              onClick={() => setLeadFormOpen(true)}
              sx={{ 
                minWidth: 200,
                background: 'rgba(255, 255, 255, 0.1)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                color: '#fff',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: '#fff',
                }
              }}
              startIcon={<Icon icon="mdi:email" width={20} height={20} />}
            >
              Get in Touch
            </StyledButton>
          </Box>

          <Box sx={{ pt: 4, borderTop: '1px solid rgba(255, 255, 255, 0.2)' }}>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 3 }}>
              Join our community and get exclusive insights:
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
              {[].map((social, index) => (
                <Box
                  key={social.label}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '20px',
                    padding: '8px 16px',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(10px)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.2)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <Icon icon={social.icon} width={20} height={20} color="#fff" />
                  <Typography variant="body2" sx={{ color: '#fff', fontWeight: 500 }}>
                    {social.count}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </ContentWrapper>
      
      <CalendlyPopup 
        open={calendlyOpen} 
        onClose={() => setCalendlyOpen(false)} 
      />
      
      <LeadForm 
        open={leadFormOpen} 
        onClose={() => setLeadFormOpen(false)} 
      />
    </SectionWrapper>
  );
};


export default AboutCTA;