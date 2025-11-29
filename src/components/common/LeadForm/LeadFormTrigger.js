import React, { useState, useEffect } from 'react';
import { Fab, Tooltip, Box } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import { Icon } from '@iconify/react';
import LeadForm from './LeadForm';

// Animations
const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
`;

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(255, 136, 0, 0.7);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(255, 136, 0, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(255, 136, 0, 0);
  }
`;

const slideIn = keyframes`
  from {
    transform: translateX(100px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

// Styled Components
const FloatingButton = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: '30px',
  right: '30px',
  width: '60px',
  height: '60px',
  background: 'linear-gradient(135deg, #F80, #FFB84D)',
  color: '#fff',
  boxShadow: '0 8px 25px rgba(255, 136, 0, 0.4)',
  zIndex: 9999,
  animation: `${slideIn} 0.5s ease-out, ${pulse} 2s infinite`,
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(135deg, #FFB84D, #F80)',
    transform: 'scale(1.1)',
    boxShadow: '0 12px 35px rgba(255, 136, 0, 0.5)',
    animation: `${bounce} 1s ease-in-out infinite`,
  },
  '&:active': {
    transform: 'scale(0.95)',
  },
  [theme.breakpoints.down('sm')]: {
    bottom: '20px',
    right: '20px',
    width: '56px',
    height: '56px',
  }
}));

const NotificationDot = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '8px',
  right: '8px',
  width: '12px',
  height: '12px',
  borderRadius: '50%',
  background: '#FF4444',
  border: '2px solid #fff',
  animation: `${pulse} 1.5s infinite`,
}));

const LeadFormTrigger = ({ 
  showAfterSeconds = 30, 
  showNotification = true,
  triggerOnScroll = true,
  scrollPercentage = 70 
}) => {
  const [showButton, setShowButton] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [showDot, setShowDot] = useState(false);

  useEffect(() => {
    let timeoutId;
    let hasTriggeredByTime = false;
    let hasTriggeredByScroll = false;

    // Show button after specified seconds
    const showAfterTime = () => {
      timeoutId = setTimeout(() => {
        if (!hasTriggeredByTime) {
          setShowButton(true);
          if (showNotification) {
            setShowDot(true);
          }
          hasTriggeredByTime = true;
        }
      }, showAfterSeconds * 1000);
    };

    // Show button based on scroll percentage
    const handleScroll = () => {
      if (!triggerOnScroll || hasTriggeredByScroll) return;

      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / scrollHeight) * 100;

      if (scrollPercent >= scrollPercentage) {
        setShowButton(true);
        if (showNotification) {
          setShowDot(true);
        }
        hasTriggeredByScroll = true;
        window.removeEventListener('scroll', handleScroll);
      }
    };

    // Start timer
    showAfterTime();

    // Add scroll listener if enabled
    if (triggerOnScroll) {
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // Cleanup
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (triggerOnScroll) {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, [showAfterSeconds, showNotification, triggerOnScroll, scrollPercentage]);

  const handleButtonClick = () => {
    setFormOpen(true);
    setShowDot(false); // Hide notification dot when user clicks
  };

  const handleFormClose = () => {
    setFormOpen(false);
  };

  if (!showButton) return null;

  return (
    <>
      <Tooltip 
        title="Get Your Free SEO Strategy" 
        placement="left"
        arrow
        sx={{
          '& .MuiTooltip-tooltip': {
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            color: '#fff',
            fontSize: '0.875rem',
            fontWeight: 500,
          },
          '& .MuiTooltip-arrow': {
            color: 'rgba(0, 0, 0, 0.9)',
          }
        }}
      >
        <FloatingButton
          onClick={handleButtonClick}
          aria-label="Open contact form"
        >
          {showDot && <NotificationDot />}
          <Icon 
            icon="mdi:message-text" 
            width={28} 
            height={28}
          />
        </FloatingButton>
      </Tooltip>

      <LeadForm 
        open={formOpen} 
        onClose={handleFormClose} 
      />
    </>
  );
};

export default LeadFormTrigger;