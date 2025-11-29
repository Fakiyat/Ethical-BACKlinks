import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import { Icon } from '@iconify/react';
import SEO from '@/components/common/SEO';
import Link from 'next/link';

// Animations
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

// Styled Components
const HeroSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(-45deg, #054ADA, #003FC1, #000, #054ADA)`,
  backgroundSize: '400% 400%',
  animation: `${gradientShift} 20s ease infinite`,
  position: 'relative',
  overflow: 'hidden',
  paddingTop: '120px',
  paddingBottom: '80px',
  [theme.breakpoints.down('md')]: {
    paddingTop: '100px',
    paddingBottom: '60px',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(circle at 20% 20%, rgba(255, 136, 0, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)
    `,
    zIndex: 1,
  },
}));

const FloatingElement = styled(Box)(({ delay = 0, size = 80 }) => ({
  position: 'absolute',
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: '50%',
  background: 'linear-gradient(45deg, rgba(255, 136, 0, 0.1), rgba(255, 255, 255, 0.05))',
  animation: `${float} 6s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 1,
}));

const HeroCard = styled(Box)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(20px)',
  borderRadius: '24px',
  padding: '60px 40px',
  textAlign: 'center',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  position: 'relative',
  zIndex: 2,
  marginBottom: '80px',
  [theme.breakpoints.down('md')]: {
    padding: '40px 20px',
    marginBottom: '60px',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #F80, #FFB84D, #F80)',
    borderRadius: '2px',
  },
}));

const ContentCard = styled(Paper)(({ theme }) => ({
  borderRadius: '20px',
  background: 'rgba(255, 255, 255, 0.98)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
  padding: '40px',
  marginBottom: '30px',
  position: 'relative',
  overflow: 'hidden',
  animation: `${fadeInUp} 0.6s ease-out`,
  [theme.breakpoints.down('md')]: {
    padding: '30px 20px',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    background: 'linear-gradient(90deg, #054ADA, #003FC1)',
    borderRadius: '1px',
  },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  color: '#1a1a1a',
  marginBottom: '20px',
  fontSize: '1.5rem',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  [theme.breakpoints.down('md')]: {
    fontSize: '1.3rem',
  },
}));

const ContentText = styled(Typography)(({ theme }) => ({
  color: '#555',
  lineHeight: 1.7,
  fontSize: '1rem',
  marginBottom: '16px',
  fontFamily: '"DM Sans", sans-serif',
}));

const ContactChip = styled(Chip)(({ theme }) => ({
  background: 'linear-gradient(45deg, #F80, #FFB84D)',
  color: '#fff',
  fontWeight: 600,
  fontSize: '0.9rem',
  padding: '8px 16px',
  height: 'auto',
  borderRadius: '50px',
  boxShadow: '0 4px 15px rgba(255, 136, 0, 0.3)',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(255, 136, 0, 0.4)',
  },
}));

const LastUpdated = styled(Box)(({ theme }) => ({
  background: 'rgba(5, 74, 218, 0.05)',
  border: '1px solid rgba(5, 74, 218, 0.1)',
  borderRadius: '12px',
  padding: '16px',
  marginBottom: '30px',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
}));

const PrivacyPolicyPage = () => {
  const lastUpdated = 'December 15, 2024';

  const privacySections = [
    {
      title: 'Information We Collect',
      icon: 'mdi:information-outline',
      content: [
        'Personal information you provide when contacting us (name, email, phone number)',
        'Business information related to your link building requirements',
        'Website usage data through cookies and analytics tools',
        'Communication records for service improvement purposes'
      ]
    },
    {
      title: 'How We Use Your Information',
      icon: 'mdi:cog-outline',
      content: [
        'Provide and improve our link building services',
        'Communicate with you about your projects and campaigns',
        'Send relevant marketing communications (with your consent)',
        'Analyze website usage to enhance user experience',
        'Comply with legal obligations and protect our rights'
      ]
    },
    {
      title: 'Information Sharing',
      icon: 'mdi:share-variant-outline',
      content: [
        'We do not sell, rent, or trade your personal information',
        'Information may be shared with trusted service providers',
        'Data may be disclosed if required by law or legal process',
        'Business transfers may involve data transfer with proper safeguards'
      ]
    },
    {
      title: 'Data Security',
      icon: 'mdi:shield-check-outline',
      content: [
        'Industry-standard encryption for data transmission',
        'Secure servers with regular security updates',
        'Access controls limiting data access to authorized personnel',
        'Regular security audits and vulnerability assessments'
      ]
    },
    {
      title: 'Your Rights',
      icon: 'mdi:account-check-outline',
      content: [
        'Access and review your personal information',
        'Request correction of inaccurate data',
        'Request deletion of your personal information',
        'Opt-out of marketing communications',
        'Data portability where technically feasible'
      ]
    },
    {
      title: 'Cookies and Tracking',
      icon: 'mdi:cookie-outline',
      content: [
        'Essential cookies for website functionality',
        'Analytics cookies to understand user behavior',
        'Marketing cookies for targeted advertising',
        'You can control cookie preferences in your browser'
      ]
    }
  ];

  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh' }}>
      <SEO 
        title="Privacy Policy | Ethical Backlinks"
        description="Learn how Ethical Backlinks protects your privacy and handles your personal information. Our comprehensive privacy policy explains our data collection and usage practices."
        canonical="/privacy"
        showTitle={false}
      />

      {/* Hero Section */}
      <HeroSection>
        <FloatingElement delay={0} size={100} sx={{ top: '20%', left: '10%' }} />
        <FloatingElement delay={2} size={60} sx={{ top: '60%', right: '15%' }} />
        <FloatingElement delay={4} size={80} sx={{ bottom: '20%', left: '20%' }} />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <HeroCard>
            <Typography
              variant="h1" component="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                fontWeight: 800,
                color: '#fff',
                mb: 3,
                textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
                lineHeight: 1.1,
                fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              }}
            >
              Privacy{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(45deg, #F80, #FFB84D)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Policy
              </Box>
            </Typography>
            
            <Typography
              variant="h5"
              sx={{
                color: 'rgba(255, 255, 255, 0.9)',
                mb: 4,
                fontSize: { xs: '1.1rem', md: '1.3rem' },
                lineHeight: 1.6,
                maxWidth: '600px',
                margin: '0 auto',
                fontFamily: '"DM Sans", sans-serif',
              }}
            >
              Your privacy is our priority. Learn how we protect and handle your personal information.
            </Typography>
          </HeroCard>
        </Container>
      </HeroSection>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 8, position: 'relative', zIndex: 2 }}>
        {/* Last Updated Notice */}
        <LastUpdated>
          <Icon icon="mdi:calendar-clock" width="20" height="20" color="#054ADA" />
          <Typography variant="body2" sx={{ color: '#054ADA', fontWeight: 600 }}>
            Last updated: {lastUpdated}
          </Typography>
        </LastUpdated>

        {/* Introduction */}
        <ContentCard>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: '#1a1a1a',
              mb: 3,
              fontSize: { xs: '1.5rem', md: '2rem' },
              fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            Our Commitment to Your Privacy
          </Typography>
          
          <ContentText>
            At Ethical Backlinks, we are committed to protecting your privacy and ensuring the security 
            of your personal information. This Privacy Policy explains how we collect, use, disclose, 
            and protect your information when you use our services or visit our website.
          </ContentText>
          
          <ContentText>
            By using our services, you agree to the collection and use of information in accordance 
            with this policy. We encourage you to read this policy carefully to understand our practices.
          </ContentText>
        </ContentCard>

        {/* Privacy Sections */}
        <Grid container spacing={4}>
          {privacySections.map((section, index) => (
            <Grid item xs={12} md={6} key={index}>
              <ContentCard sx={{ height: '100%', animationDelay: `${index * 0.1}s` }}>
                <SectionTitle>
                  <Icon icon={section.icon} width="24" height="24" color="#054ADA" />
                  {section.title}
                </SectionTitle>
                
                <List sx={{ p: 0 }}>
                  {section.content.map((item, itemIndex) => (
                    <ListItem key={itemIndex} sx={{ px: 0, py: 1 }}>
                      <ListItemText
                        primary={
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#555',
                              lineHeight: 1.6,
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '8px',
                              fontFamily: '"DM Sans", sans-serif',
                            }}
                          >
                            <Icon 
                              icon="mdi:circle-small" 
                              width="16" 
                              height="16" 
                              color="#F80"
                              style={{ marginTop: '2px', flexShrink: 0 }}
                            />
                            {item}
                          </Typography>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              </ContentCard>
            </Grid>
          ))}
        </Grid>

        {/* Contact Information */}
        <ContentCard sx={{ textAlign: 'center', mt: 4 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: '#1a1a1a',
              mb: 3,
              fontSize: { xs: '1.5rem', md: '2rem' },
              fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            Questions About Privacy?
          </Typography>
          
          <ContentText sx={{ maxWidth: '600px', margin: '0 auto 30px', textAlign: 'center' }}>
            If you have any questions about this Privacy Policy or our data practices, 
            please don't hesitate to contact us.
          </ContentText>
          
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <ContactChip
              label="Email Us"
              component={Link}
              href="mailto:info@ethicalbacklinks.com"
              clickable
              icon={<Icon icon="mdi:email" width="16" height="16" />}
            />
            <ContactChip
              label="Contact Page"
              component={Link}
              href="/contact"
              clickable
              icon={<Icon icon="mdi:phone" width="16" height="16" />}
            />
          </Box>
        </ContentCard>

        {/* Related Policies */}
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Typography
            variant="h6"
            sx={{
              color: '#666',
              mb: 3,
              fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            Related Policies
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Chip
              label="Cookie Policy"
              component={Link}
              href="/cookies"
              clickable
              variant="outlined"
              sx={{
                borderColor: '#054ADA',
                color: '#054ADA',
                '&:hover': {
                  backgroundColor: 'rgba(5, 74, 218, 0.05)',
                },
              }}
            />
            <Chip
              label="Terms of Service"
              component={Link}
              href="/terms"
              clickable
              variant="outlined"
              sx={{
                borderColor: '#054ADA',
                color: '#054ADA',
                '&:hover': {
                  backgroundColor: 'rgba(5, 74, 218, 0.05)',
                },
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default PrivacyPolicyPage;