// // import React from 'react';
// // import { Box, Container, Typography, Grid, Paper, useTheme } from '@mui/material';
// // import { Icon } from '@iconify/react';

// // const features = [
// //   {
// //     title: '100% White-Hat Methods',
// //     description: 'No PBNs. No link farms. Just ethical, Google-compliant SEO.',
// //     icon: 'mdi:shield-check',
// //   },
// //   {
// //     title: 'Manual Outreach Only',
// //     description: 'Every backlink is earned through real, manual communication &mdash; no automation, ever.',
// //     icon: 'mdi:handshake',
// //   },
// //   {
// //     title: 'Real Sites with Real Traffic',
// //     description: 'We only place links on genuine, high-quality websites with real organic audiences.',
// //     icon: 'mdi:web',
// //   },
// //   {
// //     title: 'Transparent Reporting',
// //     description: 'You&rsquo;ll know exactly where your links are, how they&rsquo;re performing, and what&rsquo;s next.',
// //     icon: 'mdi:chart-bar',
// //   },
// //   {
// //     title: 'In-Content Link Placement',
// //     description: 'Your links are placed naturally within the body of editorial content &mdash; not in footers, bios, or spammy sidebars.',
// //     icon: 'mdi:link-variant',
// //   },
// //   {
// //     title: 'Fast Turnaround Time',
// //     description: 'Stay ahead of the competition with quick yet quality-focused delivery.',
// //     icon: 'mdi:clock-fast',
// //   },
// // ];

// // const WhyChooseUsSection = () => {
// //   const theme = useTheme();
// //   return (
// //     <Box sx={{ py: { xs: 8, md: 12 }, background: theme.palette.primary.main }}>
// //       <Container maxWidth="md">
// //         <Typography variant="h2" align="center" sx={{ mb: 2, color: '#fff' }}>
// //           Why Choose Us / What Makes Us Different
// //         </Typography>
// //         <Typography variant="h5" align="center" sx={{ mb: 6, color: '#fff', fontWeight: 400 }}>
// //           We don&rsquo;t just build backlinks &mdash; we build authority, trust, and long-term rankings. Here&rsquo;s what sets us apart:
// //         </Typography>
// //         <Grid container spacing={4}>
// //           {features.map((feature, idx) => (
// //             <Grid item xs={12} sm={6} key={idx}>
// //               <Paper elevation={2} sx={{ p: 3, background: '#fff', borderRadius: 3, height: '100%', textAlign: 'center' }}>
// //                 <Icon icon={feature.icon} width={38} height={38} color={theme.palette.secondary.main} style={{ marginBottom: 12 }} />
// //                 <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: theme.palette.common.black }}>
// //                   {feature.title}
// //                 </Typography>
// //                 <Typography variant="body1" sx={{ color: '#333' }}>
// //                   <span dangerouslySetInnerHTML={{ __html: feature.description }} />
// //                 </Typography>
// //               </Paper>
// //             </Grid>
// //           ))}
// //         </Grid>
// //       </Container>
// //     </Box>
// //   );
// // };

// // export default WhyChooseUsSection; 



// import React, { useState } from 'react';
// import { Box, Container, Typography, Grid, Paper, useTheme, Card, CardContent } from '@mui/material';
// import { Icon } from '@iconify/react';

// const features = [
//   {
//     title: '100% White-Hat Methods',
//     description: 'No PBNs. No link farms. Just ethical, Google-compliant SEO that builds lasting trust.',
//     icon: 'mdi:shield-check',
//     gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//   },
//   {
//     title: 'Manual Outreach Only',
//     description: 'Every backlink is earned through real, manual communication — no automation, ever.',
//     icon: 'mdi:handshake',
//     gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
//   },
//   {
//     title: 'Real Sites with Real Traffic',
//     description: 'We only place links on genuine, high-quality websites with real organic audiences.',
//     icon: 'mdi:web',
//     gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
//   },
//   {
//     title: 'Transparent Reporting',
//     description: 'You’ll know exactly where your links are, how they’re performing, and what’s next.',
//     icon: 'mdi:chart-bar',
//     gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
//   },
//   {
//     title: 'In-Content Link Placement',
//     description: 'Your links are placed naturally within the body of editorial content — not in footers, bios, or spammy sidebars.',
//     icon: 'mdi:link-variant',
//     gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
//   },
//   {
//     title: 'Fast Turnaround Time',
//     description: 'Stay ahead of the competition with quick yet quality-focused delivery.',
//     icon: 'mdi:clock-fast',
//     gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
//   },
// ];

// const WhyChooseUsSection = () => {
//   const theme = useTheme();
//   const [hoveredIndex, setHoveredIndex] = useState(null);

//   const sectionStyle = {
//     position: 'relative',
//     py: { xs: 10, md: 15 },
//     background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
//     overflow: 'hidden',
//     '&::before': {
//       content: '""',
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       background: 'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
//       pointerEvents: 'none',
//     },
//   };

//   const cardStyle = (index) => ({
//     p: 4,
//     background: 'rgba(255, 255, 255, 0.95)',
//     backdropFilter: 'blur(10px)',
//     borderRadius: 4,
//     height: '100%',
//     textAlign: 'center',
//     position: 'relative',
//     overflow: 'hidden',
//     cursor: 'pointer',
//     transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
//     transform: hoveredIndex === index ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
//     boxShadow: hoveredIndex === index 
//       ? '0 20px 40px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.1)' 
//       : '0 8px 32px rgba(0, 0, 0, 0.1)',
//     '&::before': {
//       content: '""',
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       height: '4px',
//       background: features[index].gradient,
//       transform: hoveredIndex === index ? 'scaleX(1)' : 'scaleX(0)',
//       transformOrigin: 'left',
//       transition: 'transform 0.3s ease',
//     },
//     '&::after': {
//       content: '""',
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       background: hoveredIndex === index ? 'rgba(5, 74, 218, 0.02)' : 'transparent',
//       transition: 'background 0.3s ease',
//       pointerEvents: 'none',
//     },
//   });

//   const iconContainerStyle = (index) => ({
//     width: 80,
//     height: 80,
//     borderRadius: '50%',
//     background: features[index].gradient,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     margin: '0 auto 24px',
//     transition: 'all 0.3s ease',
//     transform: hoveredIndex === index ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0deg)',
//     boxShadow: hoveredIndex === index 
//       ? '0 10px 30px rgba(0, 0, 0, 0.2)' 
//       : '0 5px 15px rgba(0, 0, 0, 0.1)',
//   });

//   return (
//     <Box sx={sectionStyle}>
//       <Container maxWidth="lg">
//         <Box sx={{ textAlign: 'center', mb: 8 }}>
//           <Typography 
//             variant="h2" 
//             sx={{ 
//               mb: 3, 
//               color: '#fff',
//               fontWeight: 700,
//               position: 'relative',
//               display: 'inline-block',
//               '&::after': {
//                 content: '""',
//                 position: 'absolute',
//                 bottom: -12,
//                 left: '50%',
//                 transform: 'translateX(-50%)',
//                 width: 80,
//                 height: 4,
//                 background: theme.palette.secondary.main,
//                 borderRadius: 2,
//               }
//             }}
//           >
//             Why Choose Us
//           </Typography>
//           <Typography 
//             variant="h5" 
//             sx={{ 
//               mb: 2, 
//               color: 'rgba(255, 255, 255, 0.9)', 
//               fontWeight: 400,
//               maxWidth: '800px',
//               mx: 'auto',
//               lineHeight: 1.6,
//             }}
//           >
//             What Makes Us Different
//           </Typography>
//           <Typography 
//             variant="body1" 
//             sx={{ 
//               color: 'rgba(255, 255, 255, 0.8)', 
//               maxWidth: '600px',
//               mx: 'auto',
//               fontSize: '18px',
//               lineHeight: 1.7,
//             }}
//           >
//             We don't just build backlinks — we build authority, trust, and long-term rankings. Here's what sets us apart:
//           </Typography>
//         </Box>

//         <Grid container spacing={4}>
//           {features.map((feature, idx) => (
//             <Grid item xs={12} sm={6} md={4} key={idx}>
//               <Paper 
//                 elevation={0}
//                 sx={cardStyle(idx)}
//                 onMouseEnter={() => setHoveredIndex(idx)}
//                 onMouseLeave={() => setHoveredIndex(null)}
//               >
//                 <Box sx={iconContainerStyle(idx)}>
//                   <Icon 
//                     icon={feature.icon} 
//                     width={40} 
//                     height={40} 
//                     color="#fff"
//                   />
//                 </Box>
                
//                 <Typography 
//                   variant="h5" 
//                   sx={{ 
//                     fontWeight: 700, 
//                     mb: 2, 
//                     color: theme.palette.common.black,
//                     fontSize: '20px',
//                     lineHeight: 1.3,
//                   }}
//                 >
//                   {feature.title}
//                 </Typography>
                
//                 <Typography 
//                   variant="body1" 
//                   sx={{ 
//                     color: '#555',
//                     lineHeight: 1.6,
//                     fontSize: '16px',
//                   }}
//                 >
//                   {feature.description}
//                 </Typography>
//               </Paper>
//             </Grid>
//           ))}
//         </Grid>

//         {/* Decorative elements */}
//         <Box
//           sx={{
//             position: 'absolute',
//             top: '10%',
//             right: '5%',
//             width: 200,
//             height: 200,
//             borderRadius: '50%',
//             background: 'radial-gradient(circle, rgba(255, 136, 0, 0.1) 0%, transparent 70%)',
//             pointerEvents: 'none',
//           }}
//         />
        
//         <Box
//           sx={{
//             position: 'absolute',
//             bottom: '15%',
//             left: '8%',
//             width: 150,
//             height: 150,
//             borderRadius: '50%',
//             background: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, transparent 70%)',
//             pointerEvents: 'none',
//           }}
//         />
//       </Container>
//     </Box>
//   );
// };

// export default WhyChooseUsSection;






import React from 'react';
import { styled, keyframes } from '@mui/material/styles';
import {
  Box,
  Container,
  Typography,
  Grid,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Icon } from '@iconify/react';

// Animations matching your hero section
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

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

// Styled Components
const SectionWrapper = styled(Box)(({ theme }) => ({
  background: `linear-gradient(-45deg, #054ADA, #003FC1, #000, #054ADA, #003FC1)`,
  backgroundSize: '400% 400%',
  animation: `${gradientShift} 20s ease infinite`,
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
    background: `
      radial-gradient(circle at 20% 20%, rgba(255, 136, 0, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255, 136, 0, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)
    `,
    zIndex: 1,
    pointerEvents: 'none',
  },
}));

const FloatingElement = styled(Box)(({ delay = 0, size = 100 }) => ({
  position: 'absolute',
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: '50%',
  background: 'linear-gradient(45deg, rgba(255, 136, 0, 0.1), rgba(255, 255, 255, 0.05))',
  animation: `${float} 8s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 1,
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
  position: 'relative',
  zIndex: 2,
  textAlign: 'center',
  [theme.breakpoints.down('sm')]: {
    padding: '0 12px',
  },
}));

const MainHeading = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 800,
  fontSize: 'clamp(2.2rem, 6vw, 4rem)',
  lineHeight: 1.1,
  color: '#fff',
  marginBottom: '24px',
  textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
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

const SubHeading = styled(Typography)(({ theme }) => ({
  fontFamily: '"DM Sans", sans-serif',
  fontSize: 'clamp(1rem, 2.2vw, 1.4rem)',
  lineHeight: 1.6,
  color: 'rgba(255, 255, 255, 0.9)',
  marginBottom: '40px',
  maxWidth: '800px',
  margin: '0 auto 40px auto',
  fontWeight: 400,
  textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
  animation: `${fadeInUp} 1s ease-out 0.2s both`,
  [theme.breakpoints.down('md')]: {
    maxWidth: '600px',
    marginBottom: '32px',
  },
  [theme.breakpoints.down('sm')]: {
    marginBottom: '28px',
    lineHeight: 1.5,
    maxWidth: '100%',
  },
}));

const FeatureCard = styled(Box)(({ theme, delay = 0 }) => ({
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  borderRadius: '16px',
  padding: '40px 32px',
  textAlign: 'center',
  position: 'relative',
  overflow: 'hidden',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  animation: `${fadeInUp} 1s ease-out ${0.6 + delay}s both`,
  height: '100%',
  [theme.breakpoints.down('md')]: {
    padding: '32px 24px',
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
  '&:hover': {
    transform: 'translateY(-4px)',
    background: 'rgba(255, 255, 255, 0.15)',
    boxShadow: '0 12px 32px rgba(255, 136, 0, 0.2)',
    '&::before': {
      left: '100%',
    },
  },
}));

const IconContainer = styled(Box)(({ gradient }) => ({
  width: 80,
  height: 80,
  borderRadius: '50%',
  background: gradient,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 24px',
  transition: 'all 0.3s ease',
  boxShadow: '0 8px 32px rgba(255, 136, 0, 0.3)',
  border: '2px solid rgba(255, 255, 255, 0.2)',
  backdropFilter: 'blur(10px)',
  '.feature-card:hover &': {
    transform: 'scale(1.05)',
    boxShadow: '0 16px 48px rgba(255, 136, 0, 0.4)',
  },
}));

const GlowingOrb = styled(Box)(({ theme }) => ({
  position: 'absolute',
  width: '300px',
  height: '300px',
  borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(255, 136, 0, 0.1) 0%, transparent 70%)',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  animation: `${pulse} 4s ease-in-out infinite`,
  zIndex: 1,
  filter: 'blur(40px)',
  [theme.breakpoints.down('md')]: {
    width: '200px',
    height: '200px',
    filter: 'blur(30px)',
  },
  [theme.breakpoints.down('sm')]: {
    width: '150px',
    height: '150px',
    filter: 'blur(20px)',
  },
}));

const features = [
  {
    title: '100% White-Hat Methods',
    description: 'No PBNs. No link farms. Just ethical, Google-compliant SEO that builds lasting trust.',
    icon: 'mdi:shield-check',
    gradient: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
  },
  {
    title: 'Manual Outreach Only',
    description: 'Every backlink is earned through real, manual communication — no automation, ever.',
    icon: 'mdi:handshake',
    gradient: 'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)',
  },
  {
    title: 'Real Sites with Real Traffic',
    description: 'We only place links on genuine, high-quality websites with real organic audiences.',
    icon: 'mdi:web',
    gradient: 'linear-gradient(45deg, #4facfe 0%, #00f2fe 100%)',
  },
  {
    title: 'Transparent Reporting',
    description: 'You’ll know exactly where your links are, how they’re performing, and what’s next.',
    icon: 'mdi:chart-bar',
    gradient: 'linear-gradient(45deg, #43e97b 0%, #38f9d7 100%)',
  },
  {
    title: 'In-Content Link Placement',
    description: 'Your links are placed naturally within the body of editorial content — not in footers, bios, or spammy sidebars.',
    icon: 'mdi:link-variant',
    gradient: 'linear-gradient(45deg, #fa709a 0%, #fee140 100%)',
  },
  {
    title: 'Fast Turnaround Time',
    description: 'Stay ahead of the competition with quick yet quality-focused delivery.',
    icon: 'mdi:clock-fast',
    gradient: 'linear-gradient(45deg, #a8edea 0%, #fed6e3 100%)',
  },
];

const WhyChooseUsSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <SectionWrapper>
      {/* Floating Background Elements */}
      <FloatingElement delay={0} size={120} sx={{ top: '15%', left: '10%' }} />
      <FloatingElement delay={2} size={80} sx={{ top: '25%', right: '15%' }} />
      <FloatingElement delay={4} size={100} sx={{ bottom: '20%', left: '20%' }} />
      <FloatingElement delay={6} size={60} sx={{ bottom: '30%', right: '25%' }} />
      
      {/* Glowing Orb */}
      <GlowingOrb />

      <ContentWrapper maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ mb: 8 }}>
          <MainHeading variant="h2" component="h2">
            Why Choose <span className="highlight">Us</span>
          </MainHeading>
          <SubHeading variant="h5">
            We don't just build backlinks — we build authority, trust, and long-term rankings. Here's what sets us apart from the rest:
          </SubHeading>
        </Box>

        {/* Features Grid */}
        <Grid container spacing={4}>
          {features.map((feature, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <FeatureCard delay={idx * 0.1} className="feature-card">
                <IconContainer gradient={feature.gradient}>
                  <Icon 
                    icon={feature.icon} 
                    width={40} 
                    height={40} 
                    color="#fff"
                  />
                </IconContainer>
                
                <Typography 
                  variant="h6" 
                  sx={{ 
                    fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                    fontWeight: 600, 
                    mb: 2, 
                    color: '#fff',
                    fontSize: '1rem',
                    lineHeight: 1.3,
                    textRendering: 'optimizeLegibility',
                  }}
                >
                  {feature.title}
                </Typography>
                
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: 'rgba(255, 255, 255, 0.8)',
                    lineHeight: 1.4,
                    fontSize: '0.9rem',
                    textRendering: 'optimizeLegibility',
                  }}
                >
                  {feature.description}
                </Typography>
              </FeatureCard>
            </Grid>
          ))}
        </Grid>

        {/* Trust Indicators */}
        <Box sx={{ mt: { xs: 6, md: 8 }, textAlign: 'center' }}>
          <Typography
            variant="overline"
            sx={{
              color: 'rgba(255, 255, 255, 0.6)',
              fontSize: { xs: '0.75rem', md: '0.85rem' },
              fontWeight: 500,
              mb: 2,
              display: 'block',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            Proven Track Record of Success
          </Typography>
          
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            flexWrap: 'wrap', 
            gap: { xs: 1.5, md: 2 },
          }}>
            {['⭐ 4.9/5 Client Rating', '🚀 2.5M+ Links Built', '📈 340% Avg Growth'].map((stat, index) => (
              <Box
                key={index}
                sx={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '20px',
                  padding: { xs: '4px 12px', md: '6px 16px' },
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontWeight: 500,
                    fontSize: { xs: '0.7rem', md: '0.8rem' },
                    whiteSpace: 'nowrap',
                  }}
                >
                  {stat}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </ContentWrapper>
    </SectionWrapper>
  );
};

export default WhyChooseUsSection;