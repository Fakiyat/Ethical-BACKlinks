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
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Alert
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

const StyledAccordion = styled(Accordion)(({ theme }) => ({
  borderRadius: '12px',
  marginBottom: '16px',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
  border: '1px solid rgba(5, 74, 218, 0.1)',
  backgroundColor: '#ffffff',
  '&:before': {
    display: 'none',
  },
  '&.Mui-expanded': {
    margin: '0 0 16px 0',
    boxShadow: '0 4px 16px rgba(5, 74, 218, 0.15)',
    backgroundColor: '#ffffff',
  },
  '& .MuiAccordionDetails-root': {
    backgroundColor: '#ffffff',
  },
}));

const StyledAccordionSummary = styled(AccordionSummary)(({ theme }) => ({
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  borderRadius: '12px',
  border: '1px solid rgba(5, 74, 218, 0.08)',
  '&:hover': {
    backgroundColor: 'rgba(5, 74, 218, 0.02)',
  },
  '&.Mui-expanded': {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    backgroundColor: 'rgba(5, 74, 218, 0.03)',
  },
  '& .MuiAccordionSummary-content': {
    alignItems: 'center',
    gap: '8px',
  },
}));

const ImportantNotice = styled(Alert)(({ theme }) => ({
  borderRadius: '16px',
  marginBottom: '30px',
  border: '2px solid rgba(255, 136, 0, 0.2)',
  backgroundColor: 'rgba(255, 136, 0, 0.05)',
  '& .MuiAlert-icon': {
    color: '#F80',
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

const TermsOfServicePage = () => {
  const lastUpdated = 'December 15, 2024';
  const effectiveDate = 'January 1, 2025';

  const termsAccordions = [
    {
      title: 'Service Description',
      icon: 'mdi:briefcase-outline',
      content: [
        'Ethical Backlinks provides professional link building and SEO services to help improve your website\'s search engine rankings.',
        'Our services include but are not limited to: manual outreach, guest post placements, editorial link building, content creation, and SEO consulting.',
        'Service delivery timelines, methods, and outcomes may vary based on industry, competition, and other factors beyond our control.',
        'We reserve the right to refuse service to any website that violates search engine guidelines or engages in unethical practices.'
      ]
    },
    {
      title: 'Client Responsibilities',
      icon: 'mdi:account-check-outline',
      content: [
        'Provide accurate information about your website, business, and target audience.',
        'Ensure your website complies with applicable laws and regulations.',
        'Respond to our requests for information or clarification in a timely manner.',
        'Not engage in any activities that could harm the reputation of Ethical Backlinks.',
        'Maintain the confidentiality of any proprietary methods or strategies we share.'
      ]
    },
    {
      title: 'Payment Terms',
      icon: 'mdi:credit-card-outline',
      content: [
        'Payment is due according to the terms specified in your service agreement.',
        'Late payments may result in suspension of services and additional fees.',
        'All prices are exclusive of applicable taxes, which are the client\'s responsibility.',
        'Refunds are handled on a case-by-case basis and subject to our refund policy.',
        'Chargebacks or payment disputes may result in immediate service termination.'
      ]
    },
    {
      title: 'Service Limitations',
      icon: 'mdi:alert-circle-outline',
      content: [
        'We cannot guarantee specific rankings, traffic increases, or business outcomes.',
        'Search engine algorithms change frequently and may impact results.',
        'Link building is a long-term strategy and results may take 3-6 months to materialize.',
        'We do not provide services for illegal, adult, gambling, or pharmaceutical websites.',
        'External factors beyond our control may affect campaign performance.'
      ]
    },
    {
      title: 'Intellectual Property',
      icon: 'mdi:copyright',
      content: [
        'All content, strategies, and methods developed by Ethical Backlinks remain our intellectual property.',
        'You retain ownership of your website content and provided materials.',
        'We may use your results as case studies with your written permission.',
        'Any tools, templates, or resources we provide are licensed, not sold.',
        'Unauthorized use or distribution of our proprietary methods is prohibited.'
      ]
    },
    {
      title: 'Confidentiality',
      icon: 'mdi:shield-lock-outline',
      content: [
        'We maintain strict confidentiality of all client information and business data.',
        'Client information will not be shared with third parties without explicit consent.',
        'We may use anonymized data for research and service improvement purposes.',
        'Confidentiality obligations survive termination of our service agreement.',
        'Both parties agree to protect sensitive information shared during the relationship.'
      ]
    },
    {
      title: 'Termination',
      icon: 'mdi:close-circle-outline',
      content: [
        'Either party may terminate services with 30 days written notice.',
        'Immediate termination may occur for breach of these terms or non-payment.',
        'Upon termination, you remain responsible for all accrued charges.',
        'We will provide a final report of work completed up to the termination date.',
        'Certain provisions of these terms survive termination, including payment obligations.'
      ]
    },
    {
      title: 'Limitation of Liability',
      icon: 'mdi:shield-alert-outline',
      content: [
        'Our liability is limited to the amount paid for services in the preceding 12 months.',
        'We are not liable for indirect, consequential, or punitive damages.',
        'We do not warrant that our services will be uninterrupted or error-free.',
        'Client assumes responsibility for backup and protection of their website data.',
        'Force majeure events excuse performance delays or failures.'
      ]
    }
  ];

  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh' }}>
      <SEO 
        title="Terms of Service | Ethical Backlinks"
        description="Read the terms and conditions for using Ethical Backlinks services. Understand your rights and obligations when working with our link building agency."
        canonical="/terms"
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
              Terms of{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(45deg, #F80, #FFB84D)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Service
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
              Clear terms and conditions governing our professional link building services.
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
            Last updated: {lastUpdated} • Effective: {effectiveDate}
          </Typography>
        </LastUpdated>

        {/* Important Notice */}
        <ImportantNotice severity="warning" icon={<Icon icon="mdi:alert" />}>
          <Typography variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
            Important Legal Agreement
          </Typography>
          <Typography variant="body2">
            By using our services, you agree to be bound by these terms. Please read them carefully 
            before engaging our services. If you do not agree to these terms, please do not use our services.
          </Typography>
        </ImportantNotice>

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
            Agreement Overview
          </Typography>
          
          <ContentText>
            These Terms of Service ("Terms") constitute a legal agreement between you ("Client") 
            and Ethical Backlinks ("Company", "we", "us", or "our"). These terms govern your use 
            of our link building and SEO services.
          </ContentText>
          
          <ContentText>
            By accessing our website, requesting our services, or entering into a service agreement 
            with us, you acknowledge that you have read, understood, and agree to be bound by these terms.
          </ContentText>
        </ContentCard>

        {/* Terms Sections */}
        <ContentCard>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: '#1a1a1a',
              mb: 4,
              fontSize: { xs: '1.5rem', md: '2rem' },
              fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            Detailed Terms & Conditions
          </Typography>

          {termsAccordions.map((section, index) => (
            <StyledAccordion key={index}>
              <StyledAccordionSummary
                expandIcon={<Icon icon="mdi:chevron-down" width="24" height="24" color="#054ADA" />}
              >
                <Icon icon={section.icon} width="24" height="24" color="#054ADA" />
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: '#1a1a1a',
                    fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                  }}
                >
                  {section.title}
                </Typography>
              </StyledAccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                <List sx={{ p: 0 }}>
                  {section.content.map((item, itemIndex) => (
                    <ListItem key={itemIndex} sx={{ px: 0, py: 1, alignItems: 'flex-start' }}>
                      <ListItemText
                        primary={
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#555',
                              lineHeight: 1.7,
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
              </AccordionDetails>
            </StyledAccordion>
          ))}
        </ContentCard>

        {/* Additional Legal Information */}
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <ContentCard sx={{ height: '100%' }}>
              <SectionTitle>
                <Icon icon="mdi:gavel" width="24" height="24" color="#054ADA" />
                Governing Law
              </SectionTitle>
              
              <ContentText>
                These Terms are governed by and construed in accordance with the laws of the 
                jurisdiction where Ethical Backlinks is incorporated, without regard to conflict 
                of law principles.
              </ContentText>
              
              <ContentText>
                Any disputes arising under these Terms will be subject to the exclusive jurisdiction 
                of the courts in that jurisdiction.
              </ContentText>
            </ContentCard>
          </Grid>

          <Grid item xs={12} md={6}>
            <ContentCard sx={{ height: '100%' }}>
              <SectionTitle>
                <Icon icon="mdi:file-document-edit-outline" width="24" height="24" color="#F80" />
                Modifications
              </SectionTitle>
              
              <ContentText>
                We reserve the right to modify these Terms at any time. Changes will be effective 
                immediately upon posting on our website.
              </ContentText>
              
              <ContentText>
                Continued use of our services after changes constitutes acceptance of the modified Terms. 
                We recommend reviewing these Terms periodically.
              </ContentText>
            </ContentCard>
          </Grid>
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
            Questions About These Terms?
          </Typography>
          
          <ContentText sx={{ maxWidth: '600px', margin: '0 auto 30px', textAlign: 'center' }}>
            If you have any questions about these Terms of Service or need clarification 
            on any provision, please contact us.
          </ContentText>
          
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Chip
              label="Contact Legal Team"
              component={Link}
              href="mailto:legal@ethicalbacklinks.com"
              clickable
              sx={{
                background: 'linear-gradient(45deg, #F80, #FFB84D)',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.9rem',
                padding: '8px 16px',
                height: 'auto',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(255, 136, 0, 0.4)',
                },
              }}
              icon={<Icon icon="mdi:email" width="16" height="16" />}
            />
            <Chip
              label="General Contact"
              component={Link}
              href="/contact"
              clickable
              sx={{
                background: 'linear-gradient(45deg, #054ADA, #003FC1)',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.9rem',
                padding: '8px 16px',
                height: 'auto',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(5, 74, 218, 0.4)',
                },
              }}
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
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default TermsOfServicePage;