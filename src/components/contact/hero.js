import React, { useState } from 'react';
import { styled, keyframes } from '@mui/material/styles';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Card,
  CardContent,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Alert,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Icon } from '@iconify/react';
import { CalendlyPopup } from '../common/CalendlyPopup';
import LeadForm from '../common/LeadForm/LeadForm';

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

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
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

const FloatingElement = styled(Box)(({ delay = 0, size = 100 }) => ({
  position: 'absolute',
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: '50%',
  background: 'linear-gradient(45deg, rgba(255, 136, 0, 0.1), rgba(255, 255, 255, 0.05))',
  animation: `${float} 8s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 1,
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
  width: '100%',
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

const FormCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  borderRadius: '24px',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  animation: `${fadeInUp} 1s ease-out both`,
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.1)',
  },
}));

const ContactCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  borderRadius: '20px',
  padding: '32px 24px',
  textAlign: 'center',
  transition: 'all 0.3s ease',
  animation: `${fadeInUp} 1s ease-out both`,
  height: '100%',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
    transition: 'left 0.6s ease',
  },
  '&:hover': {
    transform: 'translateY(-8px)',
    background: 'rgba(255, 255, 255, 0.15)',
    boxShadow: '0 16px 40px rgba(255, 136, 0, 0.2)',
    '&::before': {
      left: '100%',
    },
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '16px',
    background: 'rgba(255, 255, 255, 0.9)',
    '& fieldset': {
      borderColor: 'rgba(5, 74, 218, 0.2)',
      borderWidth: '2px',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(5, 74, 218, 0.4)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#054ADA',
      borderWidth: '2px',
    },
  },
  '& .MuiInputLabel-root': {
    color: '#666',
    fontWeight: 500,
    '&.Mui-focused': {
      color: '#054ADA',
    },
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

// Data
const contactMethods = [
  {
    title: 'Schedule a Call',
    description: 'Book a free 30-minute consultation to discuss your SEO goals',
    icon: 'mdi:calendar-check',
    action: 'Book Now',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    href: 'https://calendly.com/sheikhethar'
  },
  {
    title: 'Email Us',
    description: 'Send us a detailed message and we\'ll respond within 24 hours',
    icon: 'mdi:email',
    action: 'info@ethicalbacklinks.com',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    href: 'mailto:info@ethicalbacklinks.com'
  },
  {
    title: 'Call Directly',
    description: 'Speak with our team immediately during business hours',
    icon: 'mdi:phone',
    action: '+91 95965 99959',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    href: 'tel:+919596599959'
  },
  {
    title: 'Live Chat',
    description: 'Get instant answers to your questions via our live chat',
    icon: 'mdi:chat',
    action: 'Start Chat',
    color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    href: '#chat'
  }
];



const ContactHero = () => {
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [leadFormOpen, setLeadFormOpen] = useState(false);
  
  return (
    <SectionWrapper variant="primary">
      <FloatingElement delay={0} size={120} sx={{ top: '15%', left: '10%' }} />
      <FloatingElement delay={2} size={80} sx={{ top: '25%', right: '15%' }} />
      <FloatingElement delay={4} size={100} sx={{ bottom: '20%', left: '20%' }} />
      <FloatingElement delay={6} size={60} sx={{ bottom: '30%', right: '25%' }} />
      <GlowingOrb />

      <ContentWrapper maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <MainHeading variant="h1" component="h1">
            Let's <span className="highlight">Connect</span>
          </MainHeading>
          <SubHeading variant="h5" sx={{ mx: 'auto' }}>
            Ready to dominate search results? Our link building experts are standing by to help you 
            achieve your SEO goals. <strong style={{ color: '#F80' }}>Get your free consultation today.</strong>
          </SubHeading>
        </Box>

        <Grid container spacing={4}>
          {contactMethods.map((method, index) => (
            <Grid item xs={12} sm={6} md={3} key={method.title}>
              <ContactCard sx={{ animationDelay: `${index * 0.1}s` }}>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: method.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                    boxShadow: '0 8px 32px rgba(255, 136, 0, 0.3)',
                    transition: 'transform 0.3s ease',
                  }}
                  className="icon-container"
                >
                  <Icon icon={method.icon} width={36} height={36} color="#fff" />
                </Box>
                
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                    fontWeight: 700,
                    mb: 2,
                    color: '#fff',
                    textAlign: 'center'
                  }}
                >
                  {method.title}
                </Typography>
                
                <Typography
                  variant="body2"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    mb: 3,
                    lineHeight: 1.5,
                    minHeight: 40,
                    textAlign: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {method.description}
                </Typography>
                
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                  <Button
                    {...(method.title === 'Schedule a Call' 
                      ? { onClick: () => setCalendlyOpen(true) }
                      : method.title === 'Live Chat'
                      ? { onClick: () => setLeadFormOpen(true) }
                      : { href: method.href }
                    )}
                    sx={{
                      color: '#F80',
                      fontWeight: 600,
                      borderRadius: '20px',
                      padding: '8px 20px',
                      background: 'rgba(255, 136, 0, 0.1)',
                      border: '1px solid rgba(255, 136, 0, 0.3)',
                      textTransform: 'none',
                      '&:hover': {
                        background: 'rgba(255, 136, 0, 0.2)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    {method.action}
                  </Button>
                </Box>
              </ContactCard>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 2 }}>
            🕒 Average response time: &lt; 2 hours • 💬 Available 24/7 for urgent requests
          </Typography>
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


export default ContactHero;





