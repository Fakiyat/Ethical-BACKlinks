import React from 'react';
import { styled, keyframes } from '@mui/material/styles';
import {
  Box,
  Typography,
  Grid,
  Card,
    Container,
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






const faqs = [
  {
    question: 'How quickly can we get started?',
    answer: 'We can typically begin your link building campaign within 5-7 business days after our initial consultation and strategy development.'
  },
  {
    question: 'Do you offer emergency SEO services?',
    answer: 'Yes, we provide expedited link building services for urgent situations like algorithm penalties or competitive pressures. Contact us for emergency support.'
  },
  {
    question: 'What information do you need to get started?',
    answer: 'We\'ll need access to your website, current SEO data, target keywords, competitor information, and your specific goals and timeline.'
  },
  {
    question: 'Do you work with international clients?',
    answer: 'Absolutely! We work with clients globally and have experience with international SEO strategies across different markets and languages.'
  }
];


// FAQ Section
const ContactFAQSection = () => {
  return (
    <SectionWrapper variant="tertiary">
      <ContentWrapper maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <MainHeading variant="h2" sx={{ mb: 3 }}>
            Quick <span className="highlight">Answers</span>
          </MainHeading>
          <SubHeading variant="h5">
            Common questions about getting started with our link building services.
          </SubHeading>
        </Box>

        <Grid container spacing={3}>
          {faqs.map((faq, index) => (
            <Grid item xs={12} key={index}>
              <ContactCard sx={{ 
                animationDelay: `${index * 0.1}s`,
                textAlign: 'left',
                p: 4
              }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                    fontWeight: 700,
                    mb: 2,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2
                  }}
                >
                  {faq.question}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    lineHeight: 1.6
                  }}
                >
                  {faq.answer}
                </Typography>
              </ContactCard>
            </Grid>
          ))}
        </Grid>
      </ContentWrapper>
    </SectionWrapper>
  );
};


export default ContactFAQSection;