import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  IconButton,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Icon } from '@iconify/react';
import { sendWelcomeEmail } from '../../utils/emailService';

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: '20px',
    padding: theme.spacing(3),
    maxWidth: '500px',
    width: '100%',
    background: '#ffffff',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
    border: '1px solid rgba(5, 74, 218, 0.1)',
  },
  '& .MuiBackdrop-root': {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    backdropFilter: 'blur(8px)',
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #054ADA, #003FC1)',
  color: '#fff',
  borderRadius: '12px',
  textTransform: 'none',
  fontWeight: 600,
  padding: '14px 32px',
  boxShadow: '0 4px 20px rgba(5, 74, 218, 0.3)',
  fontSize: '16px',
  border: 'none',
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
    transition: 'left 0.5s ease',
  },
  '&:hover': {
    background: 'linear-gradient(45deg, #003FC1, #054ADA)',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 25px rgba(5, 74, 218, 0.4)',
    '&::before': {
      left: '100%',
    },
  },
  '&:disabled': {
    background: '#ccc',
    transform: 'none',
    boxShadow: 'none',
    '&::before': {
      display: 'none',
    },
  },
}));

const SubscriptionModal = ({ open, onClose, initialEmail = '' }) => {
  const [email, setEmail] = useState(initialEmail);
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(''); // success, error
  const [message, setMessage] = useState('');


  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setStatus('');
    setMessage('');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage('Thank you for subscribing! You\'ll receive a confirmation email shortly.');
        
        // Send welcome email if email data is provided
        if (data.emailData && data.emailData.shouldSendEmail) {
          const emailResult = await sendWelcomeEmail(data.emailData);
          if (!emailResult.success) {
            console.warn('Welcome email failed to send, but subscription was successful:', emailResult.error);
          }
        }
        
        setEmail('');
        setName('');
        // Auto-close after 3 seconds
        setTimeout(() => {
          onClose();
          setStatus('');
          setMessage('');
        }, 3000);
      } else {
        setStatus('error');
        setMessage(data.error || 'Subscription failed. Please try again.');
      }
    } catch (error) {
      console.error('Subscription error:', error);
      setStatus('error');
      setMessage('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
      // Reset form after a short delay
      setTimeout(() => {
        setEmail(initialEmail);
        setName('');
        setStatus('');
        setMessage('');
      }, 300);
    }
  };

  return (
    <StyledDialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 2, pt: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ 
            width: 48, 
            height: 48, 
            borderRadius: '12px',
            background: 'linear-gradient(45deg, #054ADA, #003FC1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Icon icon="mdi:email-outline" width="24" height="24" style={{ color: '#fff' }} />
          </Box>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1a1a', mb: 0.5 }}>
              Stay Updated
            </Typography>
            <Typography variant="body2" sx={{ color: '#666', fontSize: '14px' }}>
              Join our newsletter
            </Typography>
          </Box>
        </Box>
        <IconButton 
          onClick={handleClose} 
          disabled={isSubmitting}
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.04)',
            },
          }}
        >
          <Icon icon="mdi:close" width="24" height="24" style={{ color: '#666' }} />
        </IconButton>
      </DialogTitle>
      
      <DialogContent sx={{ pt: 1 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="body1" sx={{ color: '#666', lineHeight: 1.6, fontSize: '15px' }}>
            Get the latest insights on link building, SEO strategies, and industry trends delivered straight to your inbox. No spam, unsubscribe anytime.
          </Typography>
        </Box>

        {status && (
          <Alert 
            severity={status} 
            sx={{ mb: 3, borderRadius: '12px' }}
            icon={status === 'success' ? 
              <Icon icon="mdi:check-circle" width="24" height="24" /> : 
              <Icon icon="mdi:alert-circle" width="24" height="24" />
            }
          >
            {message}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Your Name (Optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={{ 
              mb: 3,
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#f8f9fa',
                borderRadius: '12px',
                '& fieldset': {
                  borderColor: '#e0e0e0',
                },
                '&:hover fieldset': {
                  borderColor: '#054ADA',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#054ADA',
                  borderWidth: '2px',
                },
              },
              '& .MuiInputLabel-root': {
                color: '#666',
                '&.Mui-focused': {
                  color: '#054ADA',
                },
              },
              '& .MuiOutlinedInput-input': {
                color: '#1a1a1a',
                padding: '14px 16px',
              },
            }}
            disabled={isSubmitting || status === 'success'}
            InputProps={{
              startAdornment: (
                <Icon icon="mdi:account" width="20" height="20" style={{ marginRight: '8px', color: '#666' }} />
              ),
            }}
          />
          
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            sx={{ 
              mb: 4,
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#f8f9fa',
                borderRadius: '12px',
                '& fieldset': {
                  borderColor: '#e0e0e0',
                },
                '&:hover fieldset': {
                  borderColor: '#054ADA',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#054ADA',
                  borderWidth: '2px',
                },
              },
              '& .MuiInputLabel-root': {
                color: '#666',
                '&.Mui-focused': {
                  color: '#054ADA',
                },
              },
              '& .MuiOutlinedInput-input': {
                color: '#1a1a1a',
                padding: '14px 16px',
                fontSize: '16px',
              },
            }}
            disabled={isSubmitting || status === 'success'}
            InputProps={{
              startAdornment: (
                <Icon icon="mdi:email" width="20" height="20" style={{ marginRight: '8px', color: '#666' }} />
              ),
            }}
          />

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              onClick={handleClose}
              disabled={isSubmitting}
              sx={{
                borderColor: '#e0e0e0',
                color: '#666',
                borderRadius: '12px',
                textTransform: 'none',
                fontWeight: 600,
                padding: '12px 24px',
                '&:hover': {
                  borderColor: '#054ADA',
                  color: '#054ADA',
                  backgroundColor: 'rgba(5, 74, 218, 0.04)',
                },
              }}
            >
              Cancel
            </Button>
            
            <StyledButton
              type="submit"
              disabled={isSubmitting || !email || status === 'success'}
              sx={{ minWidth: '140px' }}
            >
              {isSubmitting ? (
                <CircularProgress size={20} sx={{ color: '#fff' }} />
              ) : status === 'success' ? (
                <>
                  <Icon icon="mdi:check" width="18" height="18" style={{ marginRight: '8px' }} />
                  Subscribed!
                </>
              ) : (
                <>
                  <Icon icon="mdi:email-outline" width="18" height="18" style={{ marginRight: '8px' }} />
                  Subscribe
                </>
              )}
            </StyledButton>
          </Box>
        </Box>

        <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid #eee' }}>
          <Typography variant="caption" sx={{ color: '#888', fontSize: '0.8rem' }}>
            <Icon icon="mdi:shield-check" width="16" height="16" style={{ marginRight: '4px', verticalAlign: 'middle' }} />
            We respect your privacy. Unsubscribe at any time.
          </Typography>
        </Box>
      </DialogContent>
    </StyledDialog>
  );
};

export default SubscriptionModal;