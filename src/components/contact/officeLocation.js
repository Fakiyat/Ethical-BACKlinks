import React  from 'react';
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


const offices = [
  {
    city: 'India',
    address: 'NH44 Hokerser Zainaktoe\nSrinagar Kashmir, 190012',
    phone: '+91 95965 99959',
    email: 'info@ethicalbacklinks.com',
    timezone: 'IST (UTC+5:30)',
    hours: 'Mon-Fri: 10 AM - 6 PM IST',
    icon: 'mdi:temple-hindu'
  },
  {
    city: 'Saudi Arabia',
    address: '7417 Al Faisaliyah South, Faisaliyah Dist. 47911\nNEOM CITY, TABUK',
    phone: '+966 54 864 7313',
    email: 'info@ethicalbacklinks.com',
    timezone: 'AST (UTC+3)',
    hours: 'Mon-Fri: 10 AM - 8 PM AST',
    icon: 'mdi:mosque'
  }
];



// Office Locations Section
const OfficeLocationsSection = () => {
  return (
    <SectionWrapper variant="secondary">
      <ContentWrapper maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <MainHeading variant="h2" sx={{ mb: 3 }}>
            Our Global <span className="highlight">Presence</span>
          </MainHeading>
          <SubHeading variant="h5" sx={{ textAlign: 'center', maxWidth: 'none', width: '100%' }}>
            With presence across multiple continents, we're always available when you need us most.
          </SubHeading>
        </Box>

        <Box sx={{ maxWidth: '800px', mx: 'auto' }}>
          <Grid container spacing={4} justifyContent="center">
            {offices.map((office, index) => (
              <Grid item xs={12} sm={6} key={office.city}>
              <ContactCard sx={{ animationDelay: `${index * 0.2}s` }}>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #F80, #FFB84D)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 24px',
                    boxShadow: '0 8px 32px rgba(255, 136, 0, 0.3)',
                  }}
                >
                  <Icon icon={office.icon} width={36} height={36} color="#fff" />
                </Box>
                
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                    fontWeight: 700,
                    mb: 3,
                    color: '#fff'
                  }}
                >
                  {office.city}
                </Typography>
                
                <Box sx={{ textAlign: 'center', mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2, justifyContent: 'center' }}>
                    <Icon icon="mdi:map-marker" color="rgba(255, 255, 255, 0.7)" width={20} height={20} style={{ marginRight: 8, marginTop: 2 }} />
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', whiteSpace: 'pre-line', textAlign: 'center' }}>
                      {office.address}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, justifyContent: 'center' }}>
                    <Icon icon="mdi:phone" color="rgba(255, 255, 255, 0.7)" width={20} height={20} style={{ marginRight: 8 }} />
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                      {office.phone}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, justifyContent: 'center' }}>
                    <Icon icon="mdi:email" color="rgba(255, 255, 255, 0.7)" width={20} height={20} style={{ marginRight: 8 }} />
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                      {office.email}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, justifyContent: 'center' }}>
                    <Icon icon="mdi:clock" color="rgba(255, 255, 255, 0.7)" width={20} height={20} style={{ marginRight: 8 }} />
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                      {office.hours}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon icon="mdi:earth" color="rgba(255, 255, 255, 0.7)" width={20} height={20} style={{ marginRight: 8 }} />
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                      {office.timezone}
                    </Typography>
                  </Box>
                </Box>
                
                <Button
                  href={`tel:${office.phone}`}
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
                  Call This Office
                </Button>
              </ContactCard>
            </Grid>
          ))}
          </Grid>
        </Box>
      </ContentWrapper>
    </SectionWrapper>
  );
};


export default OfficeLocationsSection;