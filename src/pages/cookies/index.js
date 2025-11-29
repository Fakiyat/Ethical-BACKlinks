import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Switch,
  FormControlLabel,
  Button,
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
  background: `linear-gradient(-45deg, #054ADA, #003FC1, #001a3d, #054ADA)`,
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
    background: 'linear-gradient(90deg, #F80, #FFB84D)',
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

const CookieTypeCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  padding: '24px',
  marginBottom: '20px',
  border: '2px solid transparent',
  backgroundColor: '#ffffff',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s ease',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    borderRadius: '1px',
  },
  '&.essential': {
    borderColor: 'rgba(5, 74, 218, 0.2)',
    backgroundColor: '#ffffff',
    '&::before': {
      background: 'linear-gradient(90deg, #054ADA, #003FC1)',
    },
    '&:hover': {
      backgroundColor: 'rgba(5, 74, 218, 0.02)',
    },
  },
  '&.analytics': {
    borderColor: 'rgba(255, 136, 0, 0.2)',
    backgroundColor: '#ffffff',
    '&::before': {
      background: 'linear-gradient(90deg, #F80, #FFB84D)',
    },
    '&:hover': {
      backgroundColor: 'rgba(255, 136, 0, 0.02)',
    },
  },
  '&.marketing': {
    borderColor: 'rgba(76, 175, 80, 0.2)',
    backgroundColor: '#ffffff',
    '&::before': {
      background: 'linear-gradient(90deg, #4CAF50, #66BB6A)',
    },
    '&:hover': {
      backgroundColor: 'rgba(76, 175, 80, 0.02)',
    },
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #F80, #FFB84D)',
  color: '#fff',
  borderRadius: '50px',
  textTransform: 'none',
  fontWeight: 600,
  padding: '12px 32px',
  boxShadow: '0 4px 20px rgba(255, 136, 0, 0.3)',
  border: '2px solid rgba(255, 255, 255, 0.2)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(45deg, #FFB84D, #F80)',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 30px rgba(255, 136, 0, 0.4)',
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

const CookiePolicyPage = () => {
  const lastUpdated = 'December 15, 2024';

  const cookieTypes = [
    {
      name: 'Essential Cookies',
      type: 'essential',
      icon: 'mdi:shield-check',
      description: 'These cookies are necessary for the website to function and cannot be switched off.',
      required: true,
      examples: [
        { name: 'session_id', purpose: 'Maintains user session', expires: 'Session' },
        { name: 'csrf_token', purpose: 'Security protection', expires: '1 day' },
        { name: 'cookie_consent', purpose: 'Remembers cookie preferences', expires: '1 year' }
      ]
    },
    {
      name: 'Analytics Cookies',
      type: 'analytics',
      icon: 'mdi:chart-line',
      description: 'These cookies help us understand how visitors interact with our website.',
      required: false,
      examples: [
        { name: '_ga', purpose: 'Google Analytics tracking', expires: '2 years' },
        { name: '_gid', purpose: 'Google Analytics identifier', expires: '24 hours' },
        { name: '_gat', purpose: 'Google Analytics throttling', expires: '1 minute' }
      ]
    },
    {
      name: 'Marketing Cookies',
      type: 'marketing',
      icon: 'mdi:bullhorn',
      description: 'These cookies track your activity to help show more relevant advertisements.',
      required: false,
      examples: [
        { name: 'fb_pixel', purpose: 'Facebook advertising', expires: '3 months' },
        { name: '_fbp', purpose: 'Facebook browser tracking', expires: '3 months' },
        { name: 'linkedin_insight', purpose: 'LinkedIn conversion tracking', expires: '30 days' }
      ]
    }
  ];

  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh' }}>
      <SEO 
        title="Cookie Policy | Ethical Backlinks"
        description="Learn about how Ethical Backlinks uses cookies and similar technologies. Understand what cookies we use and how you can manage your preferences."
        canonical="/cookies"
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
              Cookie{' '}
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
              Understand how we use cookies to enhance your browsing experience and improve our services.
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
            What Are Cookies?
          </Typography>
          
          <ContentText>
            Cookies are small text files that are stored on your computer or mobile device when you 
            visit a website. They help us remember your preferences, understand how you use our site, 
            and provide a better user experience.
          </ContentText>
          
          <ContentText>
            This Cookie Policy explains what cookies we use, why we use them, and how you can 
            manage your cookie preferences. By using our website, you consent to our use of 
            cookies in accordance with this policy.
          </ContentText>
        </ContentCard>

        {/* Cookie Types */}
        <ContentCard>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: '#1a1a1a',
              mb: 4,
              fontSize: { xs: '1.5rem', md: '2rem' },
              fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              textAlign: 'center',
            }}
          >
            Types of Cookies We Use
          </Typography>

          {cookieTypes.map((cookieType, index) => (
            <CookieTypeCard key={index} className={cookieType.type}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Icon 
                    icon={cookieType.icon} 
                    width="32" 
                    height="32" 
                    color={cookieType.type === 'essential' ? '#054ADA' : cookieType.type === 'analytics' ? '#F80' : '#4CAF50'}
                  />
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: '#1a1a1a',
                        mb: 1,
                        fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                      }}
                    >
                      {cookieType.name}
                    </Typography>
                    <ContentText sx={{ mb: 0, fontSize: '0.95rem' }}>
                      {cookieType.description}
                    </ContentText>
                  </Box>
                </Box>
                
                <FormControlLabel
                  control={
                    <Switch
                      checked={cookieType.required}
                      disabled={cookieType.required}
                      sx={{
                        '& .MuiSwitch-switchBase.Mui-checked': {
                          color: cookieType.type === 'essential' ? '#054ADA' : cookieType.type === 'analytics' ? '#F80' : '#4CAF50',
                        },
                        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                          backgroundColor: cookieType.type === 'essential' ? '#054ADA' : cookieType.type === 'analytics' ? '#F80' : '#4CAF50',
                        },
                      }}
                    />
                  }
                  label={cookieType.required ? 'Required' : 'Optional'}
                  sx={{ m: 0 }}
                />
              </Box>

              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600, color: '#333' }}>Cookie Name</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#333' }}>Purpose</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: '#333' }}>Expires</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {cookieType.examples.map((cookie, cookieIndex) => (
                      <TableRow key={cookieIndex}>
                        <TableCell sx={{ fontFamily: 'monospace', fontSize: '0.9rem' }}>
                          {cookie.name}
                        </TableCell>
                        <TableCell sx={{ fontSize: '0.9rem', color: '#555' }}>
                          {cookie.purpose}
                        </TableCell>
                        <TableCell sx={{ fontSize: '0.9rem', color: '#555' }}>
                          {cookie.expires}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CookieTypeCard>
          ))}
        </ContentCard>

        {/* Managing Cookies */}
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <ContentCard sx={{ height: '100%' }}>
              <SectionTitle>
                <Icon icon="mdi:cog" width="24" height="24" color="#054ADA" />
                Managing Your Preferences
              </SectionTitle>
              
              <ContentText>
                You can control and manage cookies in several ways:
              </ContentText>
              
              <Box component="ul" sx={{ pl: 0, m: 0, listStyle: 'none' }}>
                {[
                  'Use the cookie banner when you first visit our site',
                  'Adjust your browser settings to block or delete cookies',
                  'Use browser extensions for cookie management',
                  'Visit your browser\'s privacy settings page'
                ].map((item, index) => (
                  <Box component="li" key={index} sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                    <Icon 
                      icon="mdi:circle-small" 
                      width="16" 
                      height="16" 
                      color="#F80"
                      style={{ marginTop: '2px', flexShrink: 0 }}
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#555',
                        lineHeight: 1.6,
                        fontFamily: '"DM Sans", sans-serif',
                      }}
                    >
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </ContentCard>
          </Grid>

          <Grid item xs={12} md={6}>
            <ContentCard sx={{ height: '100%' }}>
              <SectionTitle>
                <Icon icon="mdi:help-circle" width="24" height="24" color="#F80" />
                Browser Settings
              </SectionTitle>
              
              <ContentText>
                Most browsers allow you to manage cookies through their settings:
              </ContentText>
              
              <Box component="ul" sx={{ pl: 0, m: 0, listStyle: 'none' }}>
                {[
                  { name: 'Chrome', link: 'chrome://settings/cookies' },
                  { name: 'Firefox', link: 'about:preferences#privacy' },
                  { name: 'Safari', link: 'Preferences > Privacy' },
                  { name: 'Edge', link: 'edge://settings/cookies' }
                ].map((browser, index) => (
                  <Box component="li" key={index} sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                    <Icon 
                      icon="mdi:web" 
                      width="16" 
                      height="16" 
                      color="#054ADA"
                      style={{ marginTop: '2px', flexShrink: 0, marginRight: '8px' }}
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#555',
                        lineHeight: 1.6,
                        fontFamily: '"DM Sans", sans-serif',
                      }}
                    >
                      <strong>{browser.name}:</strong> {browser.link}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </ContentCard>
          </Grid>
        </Grid>

        {/* Cookie Consent Management */}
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
            Update Your Cookie Preferences
          </Typography>
          
          <ContentText sx={{ maxWidth: '600px', margin: '0 auto 30px', textAlign: 'center' }}>
            Want to change your cookie settings? Click the button below to review and update 
            your preferences at any time.
          </ContentText>
          
          <StyledButton>
            <Icon icon="mdi:cookie-settings" width="18" height="18" style={{ marginRight: '8px' }} />
            Manage Cookie Preferences
          </StyledButton>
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
              label="Privacy Policy"
              component={Link}
              href="/privacy"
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

export default CookiePolicyPage;