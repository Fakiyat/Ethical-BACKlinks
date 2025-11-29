import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Alert,
  Snackbar,
} from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import { Icon } from '@iconify/react';
import emailjs from '@emailjs/browser';

// Animations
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

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

// Styled Components
const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: '24px',
    maxWidth: '500px',
    width: '90%',
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
    overflow: 'hidden',
  },
  '& .MuiBackdrop-root': {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    backdropFilter: 'blur(8px)',
  }
}));

const FormContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  padding: theme.spacing(4),
  animation: `${fadeInUp} 0.5s ease-out`,
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #F80, #FFB84D)',
    borderRadius: '24px 24px 0 0',
  }
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: 'absolute',
  top: theme.spacing(2),
  right: theme.spacing(2),
  backgroundColor: 'rgba(0, 0, 0, 0.1)',
  width: '40px',
  height: '40px',
  color: '#666',
  '&:hover': {
    backgroundColor: 'rgba(255, 136, 0, 0.1)',
    transform: 'scale(1.1)',
    color: '#F80',
  },
  transition: 'all 0.3s ease',
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    '& input': {
      color: '#333',
    },
    '& textarea': {
      color: '#333',
    },
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: '#FFB84D',
      }
    },
    '&.Mui-focused': {
      backgroundColor: 'rgba(255, 255, 255, 1)',
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: '#F80',
        borderWidth: '2px',
      }
    }
  },
  '& .MuiInputLabel-root': {
    color: '#666',
    '&.Mui-focused': {
      color: '#F80',
    }
  }
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #F80, #FFB84D)',
  color: '#fff',
  borderRadius: '50px',
  fontWeight: 700,
  fontSize: '1rem',
  padding: '12px 32px',
  textTransform: 'none',
  position: 'relative',
  overflow: 'hidden',
  boxShadow: '0 4px 15px rgba(255, 136, 0, 0.3)',
  border: 'none',
  transition: 'all 0.3s ease',
  animation: `${pulse} 3s ease-in-out infinite`,
  '&:hover': {
    background: 'linear-gradient(45deg, #FFB84D, #F80)',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(255, 136, 0, 0.4)',
  },
  '&:disabled': {
    background: 'linear-gradient(45deg, #ccc, #999)',
    animation: 'none',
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
  '&:hover::before': {
    left: '100%',
  },
}));

const IconContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #F80, #FFB84D)',
  margin: '0 auto 24px',
  boxShadow: '0 10px 30px rgba(255, 136, 0, 0.3)',
  animation: `${pulse} 2s ease-in-out infinite`,
}));

const LeadForm = ({ open, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.company) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // EmailJS configuration
      const templateParams = {
        to_name: 'EthicalBacklinks Team',
        from_name: formData.name,
        from_email: formData.email,
        company: formData.company,
        website: formData.website,
        message: formData.message,
        reply_to: formData.email,
      };

      // EmailJS credentials
      const SERVICE_ID = 'service_dex8tni';
      const TEMPLATE_ID = 'template_9d3wojo';
      const PUBLIC_KEY = 'MOpH-ocDt-ksQ-1Z4';

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        website: '',
        message: ''
      });
      
      // Close form after 2 seconds
      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 2000);

    } catch (error) {
      console.error('EmailJS error:', error);
      setError('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <StyledDialog 
        open={open} 
        onClose={onClose}
        aria-labelledby="lead-form-dialog"
      >
        <DialogContent sx={{ p: 0 }}>
          <FormContainer>
            <CloseButton onClick={onClose}>
              <Icon icon="mdi:close" width={24} height={24} />
            </CloseButton>

            <Typography
              variant="h4"
              sx={{
                fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                fontWeight: 800,
                fontSize: { xs: '1.5rem', md: '2rem' },
                color: '#000',
                textAlign: 'center',
                mb: 1,
                mt: 2,
                lineHeight: 1.2,
              }}
            >
              Ready to Boost Your Rankings?
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: '#666',
                textAlign: 'center',
                mb: 3,
                fontSize: '1rem',
                lineHeight: 1.5,
              }}
            >
              Get high-quality backlinks that drive real results. Let's discuss your SEO goals!
            </Typography>

            <form onSubmit={handleSubmit}>
              <Box sx={{ 
                display: 'flex', 
                gap: 2, 
                mb: 2,
                flexDirection: { xs: 'column', sm: 'row' }
              }}>
                <StyledTextField
                  fullWidth
                  label="Full Name *"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  variant="outlined"
                  required
                  sx={{ mb: { xs: 2, sm: 0 } }}
                />

                <StyledTextField
                  fullWidth
                  label="Email Address *"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  variant="outlined"
                  required
                  sx={{ mb: 0 }}
                />
              </Box>

              <Box sx={{ 
                display: 'flex', 
                gap: 2, 
                mb: 2,
                flexDirection: { xs: 'column', sm: 'row' }
              }}>
                <StyledTextField
                  fullWidth
                  label="Company Name *"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  variant="outlined"
                  required
                  sx={{ mb: { xs: 2, sm: 0 } }}
                />

                <StyledTextField
                  fullWidth
                  label="Website URL"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  variant="outlined"
                  placeholder="https://yourwebsite.com"
                  sx={{ mb: 0 }}
                />
              </Box>

              <StyledTextField
                fullWidth
                label="Tell us about your SEO goals"
                name="message"
                value={formData.message}
                onChange={handleChange}
                variant="outlined"
                multiline
                rows={2}
                placeholder="What are your main SEO challenges? What results are you looking to achieve?"
                sx={{ mb: 0 }}
              />

              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <SubmitButton
                  type="submit"
                  size="large"
                  disabled={loading}
                  fullWidth
                >
                  {loading ? (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Icon icon="mdi:loading" className="animate-spin" width={20} height={20} />
                      Sending...
                    </Box>
                  ) : (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      Get My Custom SEO Strategy
                      <Icon icon="mdi:arrow-right" width={20} height={20} />
                    </Box>
                  )}
                </SubmitButton>
              </Box>

              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  textAlign: 'center',
                  color: '#999',
                  mt: 2,
                  fontSize: '0.8rem'
                }}
              >
                We'll respond within 24 hours with a customized strategy for your business.
              </Typography>
            </form>
          </FormContainer>
        </DialogContent>
      </StyledDialog>

      {/* Success/Error Snackbars */}
      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={() => setSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" sx={{ width: '100%' }}>
          Message sent successfully! We'll be in touch soon.
        </Alert>
      </Snackbar>

      <Snackbar
        open={!!error}
        autoHideDuration={5000}
        onClose={() => setError('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="error" sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>
    </>
  );
};

export default LeadForm;