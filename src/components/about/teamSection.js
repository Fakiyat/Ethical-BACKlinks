import React from 'react';
import { styled, keyframes } from '@mui/material/styles';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Card,
  Avatar,
  Chip,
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
  // maxWidth: '800px',
  fontWeight: 400,
  textShadow: light ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.2)',
  animation: `${fadeInUp} 1s ease-out 0.2s both`,
}));


const TeamCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  borderRadius: '24px',
  overflow: 'hidden',
  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  animation: `${fadeInUp} 1s ease-out both`,
  position: 'relative',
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
  '&:hover': {
    transform: 'translateY(-12px) scale(1.02)',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15)',
    '&::before': {
      left: '100%',
    },
  },
}));





const teamMembers = [
  {
    name: 'Sarah Chen',
    role: 'Founder & CEO',
    bio: '10+ years in SEO, former Google Search Quality team member. Built and scaled 3 successful agencies.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1ff?w=150&h=150&fit=crop&crop=face',
    linkedin: 'sarah-chen-seo',
    skills: ['SEO Strategy', 'Team Leadership', 'Client Relations']
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Head of Outreach',
    bio: 'Master of relationship building with 8 years of experience. Has secured links from 10,000+ websites.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    linkedin: 'marcus-rodriguez-outreach',
    skills: ['Relationship Building', 'Content Strategy', 'PR Outreach']
  },
  {
    name: 'Emily Watson',
    role: 'Senior Link Strategist',
    bio: 'Data-driven approach to link building. PhD in Marketing, specializes in competitive analysis and strategy.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    linkedin: 'emily-watson-seo',
    skills: ['Data Analysis', 'Competitive Research', 'Strategic Planning']
  },
];


const TeamSection = () => {
  return (
    <SectionWrapper variant="light">
      <ContentWrapper maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <MainHeading variant="h2" light sx={{ mb: 3 }}>
            Meet the <span className="highlight">Dream Team</span>
          </MainHeading>
          <SubHeading variant="h5" light>
            The brilliant minds behind our success. Each member brings unique expertise and shares our passion for ethical link building.
          </SubHeading>
        </Box>

        <Grid container spacing={4}>
          {teamMembers.map((member, index) => (
            <Grid item xs={12} md={4} key={member.name}>
              <TeamCard sx={{ animationDelay: `${index * 0.2}s`, opacity: 0 }}>
                <Box sx={{ p: 4, textAlign: 'center' }}>
                  <Avatar
                    src={member.avatar}
                    sx={{
                      width: 120,
                      height: 120,
                      margin: '0 auto 24px',
                      border: '4px solid #F80',
                      boxShadow: '0 8px 32px rgba(255, 136, 0, 0.3)',
                    }}
                  />
                  
                  <Typography
                    variant="h5"
                    sx={{
                      fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                      fontWeight: 700,
                      mb: 1,
                      color: '#000'
                    }}
                  >
                    {member.name}
                  </Typography>
                  
                  <Typography variant="h6" sx={{ color: '#054ADA', fontWeight: 600, mb: 2 }}>
                    {member.role}
                  </Typography>
                  
                  <Typography variant="body2" sx={{ color: '#666', mb: 3, lineHeight: 1.6 }}>
                    {member.bio}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mb: 3 }}>
                    {member.skills.map((skill, idx) => (
                      <Chip
                        key={idx}
                        label={skill}
                        size="small"
                        sx={{
                          background: 'linear-gradient(45deg, #054ADA, #003FC1)',
                          color: '#fff',
                          fontWeight: 500,
                        }}
                      />
                    ))}
                  </Box>
                  
                </Box>
              </TeamCard>
            </Grid>
          ))}
        </Grid>
      </ContentWrapper>
    </SectionWrapper>
  );
};

export default TeamSection;