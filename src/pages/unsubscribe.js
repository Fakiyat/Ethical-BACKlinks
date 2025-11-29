import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Box, Container, Typography, Button, Alert, CircularProgress, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Icon } from '@iconify/react';
import SEO from '../components/common/SEO';

const UnsubscribeContainer = styled(Container)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
  padding: theme.spacing(4),
}));

const UnsubscribeCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(6),
  textAlign: 'center',
  maxWidth: '500px',
  width: '100%',
  borderRadius: '20px',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
}));

const UnsubscribePage = () => {
  const router = useRouter();
  const { token, email } = router.query;
  const [status, setStatus] = useState('loading'); // loading, success, error
  const [message, setMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (token && email) {
      // Auto-unsubscribe when page loads with valid params
      handleUnsubscribe();
    } else if (router.isReady) {
      setStatus('error');
      setMessage('Invalid unsubscribe link. Please check your email for the correct link.');
    }
  }, [token, email, router.isReady]);

  const handleUnsubscribe = async () => {
    setIsProcessing(true);
    try {
      const response = await fetch('/api/unsubscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          token: token,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage('You have been successfully unsubscribed from our newsletter.');
      } else {
        setStatus('error');
        setMessage(data.error || 'Failed to unsubscribe. Please try again.');
      }
    } catch (error) {
      console.error('Unsubscribe error:', error);
      setStatus('error');
      setMessage('An error occurred. Please try again later.');
    } finally {
      setIsProcessing(false);
    }
  };

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <>
            <CircularProgress size={60} sx={{ color: '#054ADA', mb: 3 }} />
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
              Processing Unsubscribe Request...
            </Typography>
            <Typography variant="body1" sx={{ color: '#666' }}>
              Please wait while we process your request.
            </Typography>
          </>
        );

      case 'success':
        return (
          <>
            <Icon 
              icon="mdi:check-circle" 
              width="80" 
              height="80" 
              style={{ color: '#4CAF50', marginBottom: '24px' }} 
            />
            <Typography variant="h4" sx={{ mb: 2, fontWeight: 700, color: '#4CAF50' }}>
              Successfully Unsubscribed
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: '#666', lineHeight: 1.6 }}>
              {message}
            </Typography>
            <Typography variant="body2" sx={{ mb: 4, color: '#888' }}>
              You will no longer receive newsletter emails from us. We're sorry to see you go!
            </Typography>
            <Button
              variant="contained"
              onClick={() => router.push('/')}
              sx={{
                background: 'linear-gradient(45deg, #054ADA, #003FC1)',
                color: '#fff',
                borderRadius: '50px',
                textTransform: 'none',
                fontWeight: 600,
                padding: '12px 32px',
                '&:hover': {
                  background: 'linear-gradient(45deg, #003FC1, #054ADA)',
                },
              }}
            >
              <Icon icon="mdi:home" width="18" height="18" style={{ marginRight: '8px' }} />
              Back to Homepage
            </Button>
          </>
        );

      case 'error':
        return (
          <>
            <Icon 
              icon="mdi:alert-circle" 
              width="80" 
              height="80" 
              style={{ color: '#f44336', marginBottom: '24px' }} 
            />
            <Typography variant="h4" sx={{ mb: 2, fontWeight: 700, color: '#f44336' }}>
              Unsubscribe Failed
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, color: '#666', lineHeight: 1.6 }}>
              {message}
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Button
                variant="outlined"
                onClick={() => router.push('/contact')}
                sx={{
                  borderColor: '#054ADA',
                  color: '#054ADA',
                  borderRadius: '50px',
                  textTransform: 'none',
                  fontWeight: 600,
                  padding: '12px 24px',
                  '&:hover': {
                    backgroundColor: 'rgba(5, 74, 218, 0.1)',
                  },
                }}
              >
                <Icon icon="mdi:email" width="18" height="18" style={{ marginRight: '8px' }} />
                Contact Support
              </Button>
              <Button
                variant="contained"
                onClick={() => router.push('/')}
                sx={{
                  background: 'linear-gradient(45deg, #054ADA, #003FC1)',
                  color: '#fff',
                  borderRadius: '50px',
                  textTransform: 'none',
                  fontWeight: 600,
                  padding: '12px 24px',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #003FC1, #054ADA)',
                  },
                }}
              >
                <Icon icon="mdi:home" width="18" height="18" style={{ marginRight: '8px' }} />
                Back to Homepage
              </Button>
            </Box>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <SEO
        title="Unsubscribe | Ethical Backlinks"
        description="Unsubscribe from Ethical Backlinks newsletter"
        showTitle={false}
      />
      <UnsubscribeContainer maxWidth={false}>
        <UnsubscribeCard elevation={0}>
          {renderContent()}
        </UnsubscribeCard>
      </UnsubscribeContainer>
    </>
  );
};

export default UnsubscribePage;