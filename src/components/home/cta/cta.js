// import React, { useState } from 'react';
// import { styled } from '@mui/material/styles';
// import {
//   Box,
//   Container,
//   Typography,
//   Button,
//   Card,
//   Stack,
//   TextField,
//   InputAdornment,
//   useTheme,
// } from '@mui/material';
// import { Icon } from '@iconify/react';

// const CTAWrapper = styled(Box)(({ theme }) => ({
//   position: 'relative',
//   padding: theme.spacing(12, 0),
//   background: theme.palette.common.white,
//   overflow: 'hidden',
// }));

// const AnimatedCard = styled(Card)(({ theme, delay = 0 }) => ({
//   background: theme.palette.common.white,
//   backdropFilter: 'blur(10px)',
//   borderRadius: 32,
//   border: `1px solid ${theme.palette.divider}`,
//   padding: theme.spacing(4),
//   position: 'relative',
//   overflow: 'hidden',
//   animation: 'floatUp 0.6s ease-out forwards',
//   animationDelay: `${delay}s`,
//   opacity: 0,
//   transform: 'translateY(20px)',
//   '@keyframes floatUp': {
//     '0%': {
//       opacity: 0,
//       transform: 'translateY(20px)',
//     },
//     '100%': {
//       opacity: 1,
//       transform: 'translateY(0)',
//     },
//   },
// }));

// const StyledTextField = styled(TextField)(({ theme }) => ({
//   '& .MuiOutlinedInput-root': {
//     borderRadius: 30,
//     backgroundColor: theme.palette.background.default,
//     backdropFilter: 'blur(10px)',
//     border: `1px solid ${theme.palette.divider}`,
//     color: theme.palette.common.black,
//     height: 60,
//     '&:hover': {
//       backgroundColor: theme.palette.background.paper,
//     },
//     '& fieldset': {
//       border: 'none',
//     },
//   },
//   '& input': {
//     color: theme.palette.text.primary,
//     '&::placeholder': {
//       color: theme.palette.text.primary,
//       opacity: 0.5,
//     },
//   },
// }));

// const InteractiveButton = styled(Button)(({ theme }) => ({
//   background: theme.palette.secondary.main,
//   color: theme.palette.common.white,
//   borderRadius: 30,
//   padding: '16px 40px',
//   fontSize: '1.1rem',
//   fontWeight: 600,
//   textTransform: 'none',
//   transition: 'all 0.3s ease',
//   position: 'relative',
//   overflow: 'hidden',
//   whiteSpace: 'nowrap',
//   '&::before': {
//     content: '""',
//     position: 'absolute',
//     top: 0,
//     left: '-100%',
//     width: '100%',
//     height: '100%',
//     background: 'linear-gradient(90deg, transparent, rgba(255, 136, 0, 0.2), transparent)',
//     transition: 'all 0.5s ease',
//   },
//   '&:hover': {
//     transform: 'translateY(-3px)',
//     boxShadow: '0 10px 20px rgba(255, 136, 0, 0.2)',
//     '&::before': {
//       left: '100%',
//     },
//   },
// }));

// const AnimatedIcon = styled(Box)(({ animate }) => ({
//   transform: animate ? 'scale(1.2)' : 'scale(1)',
//   transition: 'transform 0.3s ease',
// }));

// const InteractiveSection = () => {
//   const theme = useTheme();
//   const [hoveredCard, setHoveredCard] = useState(null);
//   const [email, setEmail] = useState('');
//   const [submitted, setSubmitted] = useState(false);

//   const benefits = [
//     {
//       icon: 'mdi:rocket-launch',
//       title: 'Rapid Growth',
//       description: 'See significant results in your SEO performance within months',
//     },
//     {
//       icon: 'mdi:shield-check',
//       title: 'Safe & Ethical',
//       description: 'Always compliant with search engine guidelines',
//     },
//     {
//       icon: 'mdi:graph-line',
//       title: 'Real-time Analytics',
//       description: 'Track your progress with detailed performance metrics',
//     },
//   ];

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSubmitted(true);
//   };

//   return (
//     <CTAWrapper>
//       <Container maxWidth="lg">
//         <Stack spacing={8} alignItems="center">
//           {/* Top Section */}
//           <Stack spacing={3} alignItems="center" textAlign="center">
//             <Typography
//               variant="h2"
//               sx={{
//                 color: theme.palette.common.black,
//                 fontWeight: 800,
//                 fontSize: { xs: '2.5rem', md: '3.5rem' },
//                 lineHeight: 1.2,
//                 textAlign: 'center',
//                 maxWidth: '800px',
//               }}
//             >
//               Ready to Skyrocket Your
//               <br />
//               Website's Authority?
//             </Typography>

//             <Typography
//               variant="h6"
//               sx={{
//                 color: theme.palette.common.black,
//                 maxWidth: '600px',
//                 textAlign: 'center',
//                 mb: 4,
//               }}
//             >
//               Join hundreds of successful businesses that have transformed their online presence with our ethical link building strategies.
//             </Typography>
//           </Stack>

//           {/* Benefits Cards */}
//           <Stack
//             direction={{ xs: 'column', md: 'row' }}
//             spacing={3}
//             sx={{ width: '100%',  }}
//           >
//             {benefits.map((benefit, index) => (
//               <AnimatedCard
//                 key={index}
//                 delay={0.2 * index}
//                 onMouseEnter={() => setHoveredCard(index)}
//                 onMouseLeave={() => setHoveredCard(null)}
//                 sx={{
//                   flex: 1,
//                   cursor: 'pointer',
//                   transform: hoveredCard === index ? 'translateY(-10px)' : 'none',
//                   transition: 'transform 0.3s ease',
//                   background : theme.palette.common.white
//                 }}
//               >
//                 <Stack spacing={3} alignItems="center" textAlign="center">
//                   <Box>
//                     <Icon icon={benefit.icon} width={48} height={48} color={theme.palette.secondary.main} />
//                   </Box>
//                   <Typography variant="h6" sx={{ fontWeight: 700, color: theme.palette.common.black }}>
//                     {benefit.title}
//                   </Typography>
//                   <Typography sx={{ color: theme.palette.common.black }}>
//                     {benefit.description}
//                   </Typography>
//                 </Stack>
//               </AnimatedCard>
//             ))}
//           </Stack>

//           {/* Email Signup Form */}
//           <Box component="form" onSubmit={handleSubmit} sx={{ mt: 6, width: '100%', maxWidth: 600 }}>
//             <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
//               <StyledTextField
//                 fullWidth
//                 placeholder="Enter your email address"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <Icon icon="mdi:email-outline" color={theme.palette.secondary.main} width={24} height={24} />
//                     </InputAdornment>
//                   ),
//                 }}
//               />
//               <InteractiveButton type="submit" variant="contained" size="large">
//                 {submitted ? 'Submitted!' : 'Get Started'}
//               </InteractiveButton>
//             </Stack>
//           </Box>
//         </Stack>
//       </Container>
//     </CTAWrapper>
//   );
// };

// export default InteractiveSection;

import React, { useState, useEffect, useRef } from "react";
import { styled, keyframes } from "@mui/material/styles";
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  Grid,
  Stack,
  TextField,
  InputAdornment,
  useTheme,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { LeadForm } from "../../common/LeadForm";
import StyledButton from "@/components/ui/CustomButton/CustomButton";

// Animations
const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-15px) rotate(1deg); }
  66% { transform: translateY(-8px) rotate(-0.5deg); }
`;

const slideInFromLeft = keyframes`
  from { 
    opacity: 0; 
    transform: translateX(-80px); 
  }
  to { 
    opacity: 1; 
    transform: translateX(0); 
  }
`;

const slideInFromRight = keyframes`
  from { 
    opacity: 0; 
    transform: translateX(80px); 
  }
  to { 
    opacity: 1; 
    transform: translateX(0); 
  }
`;

const slideInFromBottom = keyframes`
  from { 
    opacity: 0; 
    transform: translateY(80px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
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

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(255, 136, 0, 0.3); }
  50% { box-shadow: 0 0 30px rgba(255, 136, 0, 0.5); }
`;

const success = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
`;

// Styled Components
const CTAWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  background: "#f8f9fa",
  padding: "120px 0",
  overflow: "hidden",
  [theme.breakpoints.down("xl")]: {
    padding: "100px 0",
  },
  [theme.breakpoints.down("lg")]: {
    padding: "90px 0",
  },
  [theme.breakpoints.down("md")]: {
    padding: "70px 0",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "50px 0",
  },
  [theme.breakpoints.down(480)]: {
    padding: "40px 0",
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(circle at 30% 20%, rgba(5, 74, 218, 0.03) 0%, transparent 50%),
      radial-gradient(circle at 70% 80%, rgba(255, 136, 0, 0.03) 0%, transparent 50%)
    `,
    zIndex: 1,
  },
}));

const FloatingElement = styled(Box)(({ delay = 0, size = 100 }) => ({
  position: "absolute",
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: "50%",
  background:
    "linear-gradient(45deg, rgba(5, 74, 218, 0.08), rgba(255, 136, 0, 0.05))",
  animation: `${float} 10s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 1,
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
}));

const HeaderSection = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isVisible",
})(({ theme, isVisible }) => ({
  textAlign: "center",
  marginBottom: "80px",
  opacity: isVisible ? 1 : 0,
  animation: isVisible ? `${slideInFromBottom} 1s ease-out` : "none",
  [theme.breakpoints.down("lg")]: {
    marginBottom: "60px",
  },
  [theme.breakpoints.down("md")]: {
    marginBottom: "50px",
  },
  [theme.breakpoints.down("sm")]: {
    marginBottom: "40px",
  },
}));

const MainTitle = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isVisible",
})(({ theme, isVisible }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 800,
  fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
  lineHeight: 1.1,
  color: "#1a1a1a",
  marginBottom: "24px",
  letterSpacing: "-0.02em",
  textAlign: "center",
  opacity: isVisible ? 1 : 0,
  animation: isVisible ? `${slideInFromLeft} 1s ease-out` : "none",
  [theme.breakpoints.down("lg")]: {
    fontSize: "clamp(2rem, 4.5vw, 3.8rem)",
    marginBottom: "20px",
  },
  [theme.breakpoints.down("md")]: {
    fontSize: "clamp(1.8rem, 4vw, 3rem)",
    marginBottom: "18px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(1.6rem, 5.5vw, 2.5rem)",
    marginBottom: "16px",
    lineHeight: 1.2,
  },
  [theme.breakpoints.down(400)]: {
    fontSize: "clamp(1.4rem, 6vw, 2rem)",
  },
  "& .highlight": {
    background: "linear-gradient(45deg, #F80, #FFB84D)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    position: "relative",
    "&::after": {
      content: '""',
      position: "absolute",
      bottom: "-4px",
      left: "0",
      right: "0",
      height: "4px",
      background: "linear-gradient(90deg, #F80, #FFB84D)",
      borderRadius: "2px",
    },
  },
}));

const SubTitle = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isVisible",
})(({ theme, isVisible }) => ({
  fontSize: "clamp(1.1rem, 2vw, 1.2rem)",
  lineHeight: 1.6,
  color: "#666",
  maxWidth: "700px",
  margin: "0 auto",
  fontFamily: '"DM Sans", sans-serif',
  textAlign: "center",
  opacity: isVisible ? 1 : 0,
  animation: isVisible ? `${slideInFromRight} 1s ease-out 0.2s both` : "none",
  [theme.breakpoints.down("lg")]: {
    maxWidth: "600px",
    fontSize: "clamp(1rem, 2.2vw, 1.3rem)",
  },
  [theme.breakpoints.down("md")]: {
    maxWidth: "90%",
    fontSize: "clamp(0.95rem, 2.5vw, 1.2rem)",
    padding: "0 20px",
  },
  [theme.breakpoints.down("sm")]: {
    maxWidth: "95%",
    fontSize: "clamp(0.9rem, 3vw, 1.1rem)",
    padding: "0 16px",
    lineHeight: 1.7,
  },
  [theme.breakpoints.down(400)]: {
    fontSize: "clamp(0.85rem, 3.5vw, 1rem)",
    padding: "0 12px",
  },
}));

const BenefitsSection = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isVisible",
})(({ theme, isVisible }) => ({
  marginBottom: "80px",
  opacity: isVisible ? 1 : 0,
  animation: isVisible ? `${fadeInUp} 1s ease-out 0.4s both` : "none",
  [theme.breakpoints.down("lg")]: {
    marginBottom: "60px",
  },
  [theme.breakpoints.down("md")]: {
    marginBottom: "50px",
  },
  [theme.breakpoints.down("sm")]: {
    marginBottom: "40px",
  },
}));

const BenefitCard = styled(Card, {
  shouldForwardProp: (prop) => !["delay", "isVisible"].includes(prop),
})(({ theme, delay = 0, isVisible }) => ({
  background: "rgba(255, 255, 255, 0.95)",
  backdropFilter: "blur(20px)",
  borderRadius: "24px",
  padding: "32px 24px",
  border: "1px solid rgba(255, 255, 255, 0.3)",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  overflow: "hidden",
  cursor: "pointer",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  opacity: isVisible ? 1 : 0,
  transform: isVisible ? "translateX(0)" : "translateX(-50px)",
  animation: isVisible
    ? `${slideInFromLeft} 0.8s ease-out ${delay}s both`
    : "none",
  [theme.breakpoints.down("lg")]: {
    padding: "28px 20px",
    borderRadius: "20px",
  },
  [theme.breakpoints.down("md")]: {
    padding: "24px 18px",
    borderRadius: "18px",
    marginBottom: "16px",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "20px 16px",
    borderRadius: "16px",
    marginBottom: "20px",
  },
  [theme.breakpoints.down(400)]: {
    padding: "18px 14px",
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(255, 136, 0, 0.1), transparent)",
    transition: "left 0.6s ease",
    zIndex: 1,
  },
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: "linear-gradient(90deg, #F80, #FFB84D)",
    transform: "scaleX(0)",
    transformOrigin: "left",
    transition: "transform 0.4s ease",
  },
  "&:hover": {
    transform: "translateY(-12px) scale(1.02)",
    boxShadow: "0 24px 60px rgba(5, 74, 218, 0.15)",
    "&::before": {
      left: "100%",
    },
    "&::after": {
      transform: "scaleX(1)",
    },
    "& .benefit-icon": {
      background: "linear-gradient(135deg, #F80, #FFB84D)",
      transform: "scale(1.1) rotate(5deg)",
      animation: `${glow} 2s ease-in-out infinite`,
      "& svg": {
        color: "#fff",
        transform: "scale(1.1)",
      },
    },
  },
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  width: "80px",
  height: "80px",
  borderRadius: "20px",
  background:
    "linear-gradient(135deg, rgba(5, 74, 218, 0.1), rgba(255, 136, 0, 0.05))",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "24px",
  transition: "all 0.4s ease",
  position: "relative",
  zIndex: 2,
  border: "2px solid rgba(5, 74, 218, 0.2)",
  "& svg": {
    color: "#054ADA",
    transition: "all 0.4s ease",
    filter: "drop-shadow(0 2px 4px rgba(5, 74, 218, 0.3))",
  },
}));

const FormSection = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isVisible",
})(({ isVisible }) => ({
  opacity: isVisible ? 1 : 0,
  animation: isVisible ? `${slideInFromBottom} 1s ease-out 0.6s both` : "none",
}));

const FormContainer = styled(Box)(({ theme }) => ({
  background:
    "linear-gradient(135deg, rgba(5, 74, 218, 0.05), rgba(255, 136, 0, 0.03))",
  backdropFilter: "blur(20px)",
  borderRadius: "32px",
  padding: "30px 20px",
  border: "1px solid rgba(5, 74, 218, 0.1)",
  boxShadow: "0 20px 60px rgba(5, 74, 218, 0.1)",
  position: "relative",
  overflow: "hidden",
  width: "100%",
  textAlign: "center",
  [theme.breakpoints.down("sm")]: {
    padding: "40px 24px",
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: "linear-gradient(90deg, #054ADA, #F80, #003FC1, #F80)",
    backgroundSize: "300% auto",
    animation: `${gradientShift} 4s linear infinite`,
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "50px",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(10px)",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    color: "#1a1a1a",
    height: "64px",
    fontSize: "1rem",
    fontFamily: '"DM Sans", sans-serif',
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      borderColor: "rgba(255, 136, 0, 0.3)",
      transform: "translateY(-2px)",
      boxShadow: "0 8px 24px rgba(255, 136, 0, 0.15)",
    },
    "&.Mui-focused": {
      backgroundColor: "rgba(255, 255, 255, 0.98)",
      borderColor: "#F80",
      boxShadow: "0 0 0 4px rgba(255, 136, 0, 0.15)",
      transform: "translateY(-2px)",
    },
    "& fieldset": {
      border: "none",
    },
  },
  "& input": {
    color: "#1a1a1a",
    fontWeight: 500,
    "&::placeholder": {
      color: "#666",
      opacity: 0.8,
    },
  },
}));

const InteractiveButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "submitted",
})(({ submitted = false, theme }) => ({
  background: "linear-gradient(45deg, #F80, #FFB84D)",
  color: "#fff",
  borderRadius: "50px",
  padding: "18px 40px",
  fontSize: "1.1rem",
  fontWeight: 600,
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  textTransform: "none",
  transition: "all 0.4s ease",
  position: "relative",
  overflow: "hidden",
  whiteSpace: "nowrap",
  minWidth: "180px",
  boxShadow: "0 8px 32px rgba(255, 136, 0, 0.3)",
  animation: submitted ? `${success} 0.6s ease` : "none",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
    transition: "all 0.6s ease",
  },
  "&:hover": {
    transform: "translateY(-3px)",
    boxShadow: "0 12px 40px rgba(255, 136, 0, 0.4)",
    background: "linear-gradient(45deg, #FFB84D, #F80)",
    "&::before": {
      left: "100%",
    },
  },
  "&:disabled": {
    background: "linear-gradient(45deg, #F80, #FFB84D)",
    color: "#fff",
    opacity: 0.7,
  },
}));

const GlowingOrb = styled(Box)(({ theme }) => ({
  position: "absolute",
  width: "300px",
  height: "300px",
  borderRadius: "50%",
  background:
    "radial-gradient(circle, rgba(5, 74, 218, 0.08) 0%, transparent 70%)",
  top: "20%",
  right: "10%",
  animation: `${pulse} 8s ease-in-out infinite`,
  zIndex: 1,
  filter: "blur(60px)",
  [theme.breakpoints.down("md")]: {
    width: "200px",
    height: "200px",
    filter: "blur(40px)",
  },
}));

const StunningCTASection = () => {
  const theme = useTheme();
  const [hoveredCard, setHoveredCard] = useState(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [leadFormOpen, setLeadFormOpen] = useState(false);

  const sectionRef = useRef(null);

  // Make content immediately visible for better SEO
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const benefits = [
    {
      icon: "mdi:rocket-launch",
      title: "Rapid Growth",
      description:
        "See significant results in your SEO performance within months, not years.",
    },
    {
      icon: "mdi:shield-check",
      title: "Safe & Ethical",
      description:
        "Always compliant with search engine guidelines and best practices.",
    },
    {
      icon: "mdi:chart-line",
      title: "Real-time Analytics",
      description:
        "Track your progress with detailed performance metrics and insights.",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setLeadFormOpen(true);
  };

  return (
    <CTAWrapper ref={sectionRef}>
      {/* Floating Background Elements */}
      <FloatingElement delay={0} size={120} sx={{ top: "15%", left: "5%" }} />
      <FloatingElement
        delay={4}
        size={80}
        sx={{ bottom: "20%", right: "8%" }}
      />
      <GlowingOrb />

      <ContentWrapper maxWidth="lg">
        <Stack spacing={8}>
          {/* Header Section - Center Aligned */}
          <HeaderSection isVisible={isVisible}>
            <MainTitle variant="h2" isVisible={isVisible}>
              Ready to <span className="highlight">Skyrocket</span>
              <br />
              Your Website's Authority?
            </MainTitle>
            <SubTitle variant="h6" isVisible={isVisible}>
              Join hundreds of successful businesses that have transformed their
              online presence with our ethical link building strategies and
              proven SEO expertise.
            </SubTitle>
          </HeaderSection>

          {/* Benefits Cards */}
          <BenefitsSection isVisible={isVisible}>
            <Grid container spacing={4}>
              {benefits.map((benefit, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <BenefitCard
                    delay={0.6 + 0.2 * index}
                    isVisible={isVisible}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                    sx={{
                      transform:
                        hoveredCard === index ? "translateY(-8px)" : "none",
                    }}
                  >
                    <IconWrapper className="benefit-icon">
                      <Icon icon={benefit.icon} width={36} height={36} />
                    </IconWrapper>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: "#1a1a1a",
                        mb: 2,
                        fontFamily:
                          "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                        position: "relative",
                        zIndex: 2,
                      }}
                    >
                      {benefit.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "#666",
                        lineHeight: 1.6,
                        fontFamily: '"DM Sans", sans-serif',
                        position: "relative",
                        zIndex: 2,
                      }}
                    >
                      {benefit.description}
                    </Typography>
                  </BenefitCard>
                </Grid>
              ))}
            </Grid>
          </BenefitsSection>

          {/* Email Signup Form */}
          <FormSection isVisible={isVisible}>
            <FormContainer>
              <Box sx={{ pb: 4 }}>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 700,
                    color: "#F82",
                    mb: 2,
                    fontFamily:
                      "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                  }}
                >
                  Ready to Get Started?
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: "#7d7d7dff",
                    fontFamily: '"DM Sans", sans-serif',
                    maxWidth: "500px",
                    margin: "0 auto",
                  }}
                >
                  Let's discuss your SEO goals and create a custom strategy for
                  your business.
                </Typography>
              </Box>

              <Box sx={{ textAlign: "center" }}>
                <StyledButton
                  onClick={() => setLeadFormOpen(true)}
                  variant="primary"
                  size="large"
                >
                  <Icon
                    icon="mdi:email"
                    width={20}
                    height={20}
                    style={{ marginRight: "8px" }}
                  />
                  Get In Touch
                </StyledButton>
              </Box>

              {/* Trust Indicators */}
              <Box sx={{ mt: 6 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: "rgba(26, 26, 26, 0.7)",
                    fontSize: "0.9rem",
                    mb: 3,
                    display: "block",
                    fontWeight: 500,
                  }}
                >
                  Trusted by 500+ businesses worldwide
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    flexWrap: "wrap",
                    gap: 2,
                  }}
                >
                  {["🔒 100% Secure", "📧 No Spam", "⚡ Instant Results"].map(
                    (feature, index) => (
                      <Box
                        key={index}
                        sx={{
                          background: "rgba(255, 255, 255, 0.15)",
                          borderRadius: "16px",
                          padding: "6px 16px",
                          border: "1px solid rgba(255, 255, 255, 0.2)",
                          backdropFilter: "blur(10px)",
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            color: "rgba(26, 26, 26, 0.8)",
                            fontWeight: 500,
                            fontSize: "0.85rem",
                          }}
                        >
                          {feature}
                        </Typography>
                      </Box>
                    )
                  )}
                </Box>
              </Box>
            </FormContainer>
          </FormSection>
        </Stack>
      </ContentWrapper>

      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
    </CTAWrapper>
  );
};

export default StunningCTASection;
