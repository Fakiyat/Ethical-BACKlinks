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
} from '@mui/material';
import { Icon } from '@iconify/react';
import emailjs from '@emailjs/browser';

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


const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '16px',
    background: 'rgba(255, 255, 255, 0.9)',
    '& input': {
      color: '#333',
    },
    '& textarea': {
      color: '#333',
    },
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





// Contact Form Section
const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    service: '',
    budget: '',
    message: '',
    newsletter: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.type === 'checkbox' ? event.target.checked : event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      // EmailJS configuration
      const SERVICE_ID = 'service_dex8tni';
      const TEMPLATE_ID = 'template_9d3wojo';
      const PUBLIC_KEY = 'MOpH-ocDt-ksQ-1Z4';

      // Prepare template parameters
      const templateParams = {
        to_name: 'EthicalBacklinks Team',
        from_name: formData.name,
        from_email: formData.email,
        company: formData.company || 'Not specified',
        website: formData.website || 'Not specified',
        service: formData.service || 'Not specified',
        budget: formData.budget || 'Not specified',
        message: formData.message || 'No additional message',
        newsletter: formData.newsletter ? 'Yes' : 'No',
        reply_to: formData.email,
      };

      // Send email using EmailJS
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        website: '',
        service: '',
        budget: '',
        message: '',
        newsletter: false
      });

    } catch (error) {
      console.error('EmailJS error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SectionWrapper variant="light">
      <ContentWrapper maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box sx={{ animation: `${fadeInLeft} 1s ease-out both` }}>
              <MainHeading variant="h2" light sx={{ textAlign: { xs: 'center', md: 'left' }, mb: 3 }}>
                Building a SaaS brand that <span className="highlight">ranks?</span>
              </MainHeading>
              <SubHeading variant="h5" light sx={{ textAlign: { xs: 'center', md: 'left' }, mb: 4 }}>
                Share your goals, and we'll craft a custom link-building strategy designed to drive traffic, trust, and conversions — faster than hiring in-house.
              </SubHeading>
              
              <List sx={{ mb: 4 }}>
                {[
                  'Free 30-minute strategy consultation',
                  'Personalized link building proposal',
                  'Competitor & backlink analysis included',
                  'No pressure, no obligations — just honest advice'
                ].map((benefit, index) => (
                  <ListItem key={index} sx={{ px: 0, py: 1 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <Icon icon="mdi:check-circle" color="#43e97b" width={24} height={24} />
                    </ListItemIcon>
                    <ListItemText 
                      primary={benefit}
                      sx={{ 
                        '& .MuiListItemText-primary': { 
                          fontWeight: 500,
                          color: '#333',
                          fontSize: '1rem'
                        } 
                      }}
                    />
                  </ListItem>
                ))}
              </List>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                {['🏆 97% Client Satisfaction', '⚡ 24hr Response Time', '🔒 100% Confidential'].map((feature, index) => (
                  <Chip
                    key={index}
                    label={feature}
                    sx={{
                      background: 'linear-gradient(45deg, #054ADA, #003FC1)',
                      color: '#fff',
                      fontWeight: 500,
                      px: 1
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box sx={{ animation: `${fadeInRight} 1s ease-out 0.2s both` }}>
              <FormCard>
                <CardContent sx={{ p: 4 }}>
                  {submitStatus === 'success' && (
                    <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
                      Thank you! We'll be in touch within 24 hours.
                    </Alert>
                  )}
                  
                  {submitStatus === 'error' && (
                    <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                      Sorry, there was an error sending your message. Please try again or contact us directly.
                    </Alert>
                  )}
                  
                  <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <StyledTextField
                          fullWidth
                          label="Full Name"
                          value={formData.name}
                          onChange={handleChange('name')}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <StyledTextField
                          fullWidth
                          label="Email Address"
                          type="email"
                          value={formData.email}
                          onChange={handleChange('email')}
                          required
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <StyledTextField
                          fullWidth
                          label="Company Name"
                          value={formData.company}
                          onChange={handleChange('company')}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <StyledTextField
                          fullWidth
                          label="Website URL"
                          value={formData.website}
                          onChange={handleChange('website')}
                          placeholder="https://yourwebsite.com"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <InputLabel 
                            sx={{ 
                              color: '#666',
                              '&.Mui-focused': {
                                color: '#054ADA',
                              }
                            }}
                          >
                            Service Needed
                          </InputLabel>
                          <Select
                            value={formData.service}
                            onChange={handleChange('service')}
                            label="Service Needed"
                            sx={{
                              borderRadius: '16px',
                              background: '#fff',
                              color: '#333',
                              '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#ddd',
                              },
                              '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#054ADA',
                              },
                              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#054ADA',
                                borderWidth: '2px',
                              },
                              '& .MuiSelect-select': {
                                color: '#333',
                              }
                            }}
                            MenuProps={{
                              PaperProps: {
                                sx: {
                                  backgroundColor: '#ffffff',
                                  borderRadius: '12px',
                                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                                  border: '1px solid #e0e0e0',
                                  maxHeight: '300px',
                                  '& .MuiList-root': {
                                    backgroundColor: '#ffffff',
                                    padding: '8px 0',
                                  },
                                  '& .MuiMenuItem-root': {
                                    backgroundColor: '#ffffff',
                                    color: '#333333',
                                    padding: '12px 16px',
                                    fontSize: '1rem',
                                    minHeight: '48px',
                                    '&:hover': {
                                      backgroundColor: 'rgba(5, 74, 218, 0.08)',
                                      color: '#054ADA',
                                    },
                                    '&.Mui-selected': {
                                      backgroundColor: 'rgba(5, 74, 218, 0.12)',
                                      color: '#054ADA',
                                      '&:hover': {
                                        backgroundColor: 'rgba(5, 74, 218, 0.16)',
                                      }
                                    }
                                  }
                                }
                              }
                            }}
                          >
                            <MenuItem value="link-building">Link Building</MenuItem>
                            <MenuItem value="seo-audit">SEO Audit</MenuItem>
                            <MenuItem value="content-marketing">Content Marketing</MenuItem>
                            <MenuItem value="competitive-analysis">Competitive Analysis</MenuItem>
                            <MenuItem value="other">Other</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <FormControl fullWidth>
                          <InputLabel
                            sx={{ 
                              color: '#666',
                              '&.Mui-focused': {
                                color: '#054ADA',
                              }
                            }}
                          >
                            Monthly Budget
                          </InputLabel>
                          <Select
                            value={formData.budget}
                            onChange={handleChange('budget')}
                            label="Monthly Budget"
                            sx={{
                              borderRadius: '16px',
                              background: '#fff',
                              color: '#333',
                              '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#ddd',
                              },
                              '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#054ADA',
                              },
                              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#054ADA',
                                borderWidth: '2px',
                              },
                              '& .MuiSelect-select': {
                                color: '#333',
                              }
                            }}
                            MenuProps={{
                              PaperProps: {
                                sx: {
                                  backgroundColor: '#ffffff',
                                  borderRadius: '12px',
                                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                                  border: '1px solid #e0e0e0',
                                  maxHeight: '300px',
                                  '& .MuiList-root': {
                                    backgroundColor: '#ffffff',
                                    padding: '8px 0',
                                  },
                                  '& .MuiMenuItem-root': {
                                    backgroundColor: '#ffffff',
                                    color: '#333333',
                                    padding: '12px 16px',
                                    fontSize: '1rem',
                                    minHeight: '48px',
                                    '&:hover': {
                                      backgroundColor: 'rgba(5, 74, 218, 0.08)',
                                      color: '#054ADA',
                                    },
                                    '&.Mui-selected': {
                                      backgroundColor: 'rgba(5, 74, 218, 0.12)',
                                      color: '#054ADA',
                                      '&:hover': {
                                        backgroundColor: 'rgba(5, 74, 218, 0.16)',
                                      }
                                    }
                                  }
                                }
                              }
                            }}
                          >
                            <MenuItem value="under-1k">Under $1,000</MenuItem>
                            <MenuItem value="1k-5k">$1,000 - $5,000</MenuItem>
                            <MenuItem value="5k-10k">$5,000 - $10,000</MenuItem>
                            <MenuItem value="10k-plus">$10,000+</MenuItem>
                            <MenuItem value="discuss">Let's Discuss</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12}>
                        <StyledTextField
                          fullWidth
                          multiline
                          rows={4}
                          label="Tell us about your project"
                          value={formData.message}
                          onChange={handleChange('message')}
                          placeholder="Describe your SEO goals, current challenges, and what you're hoping to achieve..."
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={formData.newsletter}
                              onChange={handleChange('newsletter')}
                              sx={{
                                color: '#054ADA',
                                '&.Mui-checked': {
                                  color: '#054ADA',
                                },
                              }}
                            />
                          }
                          label="Subscribe to our newsletter for SEO tips and industry insights"
                          sx={{ color: '#666' }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <StyledButton
                          type="submit"
                          variant="primary"
                          size="large"
                          disabled={isSubmitting}
                          startIcon={
                            isSubmitting ? 
                            <Icon icon="mdi:loading" className="animate-spin" width={20} height={20} /> :
                            <Icon icon="mdi:send" width={20} height={20} />
                          }
                          sx={{ mt: 2 }}
                        >
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </StyledButton>
                      </Grid>
                    </Grid>
                  </form>
                </CardContent>
              </FormCard>
            </Box>
          </Grid>
        </Grid>
      </ContentWrapper>
    </SectionWrapper>
  );
};


export default ContactFormSection;