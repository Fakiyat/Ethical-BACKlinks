// import React from 'react';
// import {
//   Box,
//   Typography,
//   Container,
//   Button,
//   useTheme
// } from '@mui/material';
// import { Icon } from '@iconify/react';

// const SearchTrafficSection = () => {
//   const theme = useTheme();
//   return (
//     <Box
//       sx={{
//         width: '100%',
//         backgroundColor: theme.palette.background.white,
//         py: { xs: 8, lg: 12 },
//       }}
//     >
//       <Container maxWidth="lg">
//         <Box sx={{ textAlign: 'center' }}>
//           {/* Main heading */}
//           <Typography
//             variant="h1"
//             component="h1"
//             sx={{
//               fontSize: { xs: '2.5rem', md: '4rem', lg: '5rem' },
//               fontWeight: 700,
//               color: theme.palette.text.contrast,
//               lineHeight: 1.1,
//               mb: 4,
//             }}
//           >
//             Let's Double Your Search Traffic
//           </Typography>

//           {/* Subtitle */}
//           <Box sx={{ maxWidth: '32rem', mx: 'auto', mb: 6 }}>
//             <Typography
//               variant="body1"
//               sx={{
//                 color: theme.palette.text.contrast,
//                 fontSize: '1.125rem',
//                 lineHeight: 1.6,
//               }}
//             >
//               We love talking link building. Let us know about your project
//             </Typography>
//             <Typography
//               variant="body1"
//               sx={{
//                 color: theme.palette.text.contrast,
//                 fontSize: '1.125rem',
//                 lineHeight: 1.6,
//               }}
//             >
//               and we'll send you a free proposal
//             </Typography>
//           </Box>

//           {/* Book a call button only */}
//           <Box sx={{ display: 'flex', justifyContent: 'center' }}>
//             <Button
//               variant="contained"
//               size="large"
//               startIcon={<Icon icon="material-symbols:call" width="20" height="20" />}
//               sx={{
//                 backgroundColor: theme.palette.secondary.main,
//                 color: theme.palette.secondary.contrastText,
//                 fontWeight: 500,
//                 fontSize: '1.125rem',
//                 px: 4,
//                 py: 2,
//                 borderRadius: '2rem',
//                 textTransform: 'none',
//                 boxShadow: 'none',
//                 whiteSpace: 'nowrap',
//                 '&:hover': {
//                   backgroundColor: theme.palette.secondary.main,
//                   color: theme.palette.secondary.contrastText,
//                   boxShadow: 'none',
//                 },
//                 '& .MuiButton-startIcon': {
//                   marginRight: 1,
//                 },
//               }}
//             >
//               Book a call
//             </Button>
//           </Box>
//         </Box>
//       </Container>
//     </Box>
//   );
// };

// export default SearchTrafficSection;

import React, { useState } from "react";
import { styled, keyframes } from "@mui/material/styles";
import { Box, Typography, Container, Button, useTheme } from "@mui/material";
import { Icon } from "@iconify/react";
import { CalendlyPopup } from "../../common/CalendlyPopup";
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
    transform: translateX(-45px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;
const shineTitle = keyframes`
  0% { background-position: 0% center; }
  100% { background-position: 200% center; }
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

const countUp = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

// Styled Components
const SectionWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  background: "#fff",
  padding: "120px 0",
  overflow: "hidden",
  [theme.breakpoints.down("md")]: {
    padding: "80px 0",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "60px 0",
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
  paddingLeft: "40px", // Consistent with other sections
  textAlign: "center",
  [theme.breakpoints.down("md")]: {
    paddingLeft: "32px",
  },
  [theme.breakpoints.down("sm")]: {
    paddingLeft: "24px",
  },
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 900,
  fontSize: "clamp(2.8rem, 7vw, 6rem)",
  lineHeight: 1.12,
  color: "#111",
  marginBottom: "24px",
  letterSpacing: "-0.02em",
  textAlign: "center",

  textRendering: "optimizeLegibility",
  WebkitFontSmoothing: "antialiased",

  animation: `${fadeInLeft} 0.9s ease-out`,
  willChange: "transform, opacity",

  [theme.breakpoints.down("md")]: {
    fontSize: "clamp(2.4rem, 8vw, 4.2rem)",
    marginBottom: "20px",
  },

  // 📱 Small Mobile — increase bold presence + prevent text from looking thin
  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(2rem, 9vw, 3.6rem)",
    marginBottom: "18px",
    fontWeight: 900,
    // more depth
  },

  // 📱 Extra-small screens (iPhone SE, 360px, 320px)
  [theme.breakpoints.down(400)]: {
    fontSize: "clamp(1.9rem, 10vw, 3.2rem)",
    marginBottom: "16px",
    fontWeight: 900,
    // boost boldness effect
  },

  "& .highlight": {
    background: "linear-gradient(92deg, #ff7a18, #ffb84d, #ff9933)",
    backgroundSize: "200% auto",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    display: "inline-block",
    fontWeight: 900,

    animation: `${shineTitle} 4s linear infinite`,
    willChange: "background-position",

    position: "relative",

    "&::after": {
      content: '""',
      position: "absolute",
      left: 0,
      bottom: "-8px",
      width: "100%",
      height: "4px",
      background: "linear-gradient(90deg, #F80, #ffc46b)",
      borderRadius: "2px",
      opacity: 0.9,
    },

    [theme.breakpoints.down("sm")]: {
      "&::after": {
        bottom: "-6px",
        height: "3px",
      },
    },
  },
}));

const SubTitle = styled(Typography)(({ theme }) => ({
  fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
  lineHeight: 1.7,
  color: "#666",
  maxWidth: "600px",
  margin: "0 auto 48px",
  animation: `${fadeInUp} 1s ease-out 0.2s both`,
  fontFamily: '"DM Sans", sans-serif',
  fontWeight: 400,
}));

// const StyledButton = styled(Button)(({ theme }) => ({
//   background: "linear-gradient(45deg, #F80, #FFB84D)",
//   color: "#fff",
//   borderRadius: "50px",
//   padding: "20px 48px",
//   fontSize: "1.2rem",
//   fontWeight: 600,
//   fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
//   textTransform: "none",
//   boxShadow: "0 8px 32px rgba(255, 136, 0, 0.3)",
//   border: "2px solid rgba(255, 255, 255, 0.2)",
//   position: "relative",
//   overflow: "hidden",
//   transition: "all 0.4s ease",
//   animation: `${fadeInUp} 1s ease-out 0.4s both, ${glow} 3s ease-in-out infinite`,
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   gap: "12px",
//   minWidth: "200px",
//   [theme.breakpoints.down("sm")]: {
//     padding: "16px 36px",
//     fontSize: "1.1rem",
//     gap: "10px",
//   },
//   "&::before": {
//     content: '""',
//     position: "absolute",
//     top: 0,
//     left: "-100%",
//     width: "100%",
//     height: "100%",
//     background:
//       "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
//     transition: "left 0.6s ease",
//   },
//   "&:hover": {
//     background: "linear-gradient(45deg, #FFB84D, #F80)",
//     transform: "translateY(-4px) scale(1.05)",
//     boxShadow: "0 16px 48px rgba(255, 136, 0, 0.5)",
//     "&::before": {
//       left: "100%",
//     },
//   },
//   "& .MuiButton-startIcon": {
//     margin: 0,
//     animation: `${pulse} 2s ease-in-out infinite`,
//   },
// }));

const StatsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "stretch",
  flexWrap: "wrap",
  gap: "32px",
  marginTop: "64px",
  marginBottom: "48px",

  "& > *": {
    flex: "1 1 260px",
    maxWidth: "320px",
    minWidth: "240px",
    height: "180px",
  },

  [theme.breakpoints.down("sm")]: {
    gap: "24px",
    marginTop: "40px",

    "& > *": {
      flex: "1 1 100%",
      maxWidth: "100%",
      height: "150px",
    },
  },
}));

const StatBox = styled(Box)(({ theme, delay = 0 }) => ({
  textAlign: "center",
  padding: "28px",
  borderRadius: "22px",

  background: "rgba(255, 255, 255, 0.15)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",

  border: "1px solid rgba(255, 255, 255, 0.25)",
  boxShadow: "0 10px 32px rgba(5, 74, 218, 0.15)",

  position: "relative",
  overflow: "hidden",

  animation: `${fadeInUp} 0.8s ease-out ${delay}s both`,
  transition: "all 0.35s ease",

  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(135deg, rgba(1, 78, 245, 0.1), rgba(255, 136, 0, 0.09))",
    opacity: 0,
    transition: "opacity 0.3s ease",
    zIndex: 0,
  },

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: "linear-gradient(90deg, #054ADA, #F80)",
    transform: "scaleX(0)",
    transformOrigin: "left",
    transition: "transform 0.3s ease",
    zIndex: 1,
  },

  "&:hover": {
    transform: "translateY(-10px) scale(1.02)",
    boxShadow: "0 18px 50px rgba(5, 74, 218, 0.25)",

    "&::after": {
      opacity: 1,
    },
    "&::before": {
      transform: "scaleX(1)",
    },
  },
}));

const StatNumber = styled(Typography)(({ theme }) => ({
  fontFamily: "'Inter', sans-serif",
  fontWeight: 800,
  fontSize: "2.6rem",
  color: "#054ADA",
  marginBottom: "10px",
  position: "relative",
  zIndex: 2,

  [theme.breakpoints.down("sm")]: {
    fontSize: "2.2rem",
  },
}));

const StatLabel = styled(Typography)(({ theme }) => ({
  fontFamily: '"DM Sans", sans-serif',
  fontSize: "0.9rem",
  color: "#666",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "1px",
}));

const CTAContainer = styled(Box)(({ theme }) => ({
  background:
    "linear-gradient(135deg, rgba(5, 74, 218, 0.05), rgba(255, 136, 0, 0.03))",
  borderRadius: "32px",
  padding: "60px 40px",
  border: "1px solid rgba(5, 74, 218, 0.1)",
  position: "relative",
  overflow: "hidden",
  marginTop: "60px",
  [theme.breakpoints.down("sm")]: {
    padding: "40px 24px",
    marginTop: "40px",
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

const StunningSearchTrafficSection = () => {
  const theme = useTheme();
  const [calendlyOpen, setCalendlyOpen] = useState(false);

  const stats = [
    { number: "340%", label: "Avg Traffic Growth" },
    { number: "500+", label: "Happy Clients" },
    { number: "2.5M+", label: "Quality Links Built" },
    { number: "94%", label: "Success Rate" },
  ];

  return (
    <SectionWrapper>
      {/* Floating Background Elements */}
      <FloatingElement delay={0} size={120} sx={{ top: "15%", left: "5%" }} />
      <FloatingElement
        delay={4}
        size={80}
        sx={{ bottom: "20%", right: "8%" }}
      />
      <GlowingOrb />
      <ContentWrapper maxWidth="lg">
        {/* Main Content */}
        <MainTitle variant="h2">
          <span className="highlight">Let's Double </span> <br /> Your Search
          Traffic
        </MainTitle>
        <SubTitle variant="h6">
          We love talking link building. Let us know about your project and
          we'll send you a free proposal.
        </SubTitle>
        {/* Stats Section */}
        <StatsContainer>
          {stats.map((stat, index) => (
            <StatBox key={index} delay={0.6 + index * 0.1}>
              <StatNumber variant="h3"> {stat.number} </StatNumber>
              <StatLabel variant="caption"> {stat.label} </StatLabel>
            </StatBox>
          ))}
        </StatsContainer>
        {/* CTA Container */}
        <CTAContainer>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#1a1a1a",
              mb: 2,
              fontSize: { xs: "1.5rem", md: "2rem" },
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            Ready to Transform Your SEO Strategy ?
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: "#666",
              mb: 4,
              fontSize: "1.1rem",
              fontFamily: '"DM Sans", sans-serif',
              maxWidth: "500px",
              margin: "0 auto 32px",
            }}
          >
            Book a free strategy call and discover how our proven link building
            methods can accelerate your organic growth.
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
            <StyledButton
              variant="primary"
              size="large"
              onClick={() => setCalendlyOpen(true)}
              startIcon={<Icon icon="mdi:phone" width="24" height="24" />}
            >
              Book a Call
            </StyledButton>
          </Box>
          {/* Trust Indicators */}
          <Box sx={{ mt: 4 }}>
            <Typography
              variant="caption"
              sx={{
                color: "#888",
                fontSize: "0.85rem",
                mb: 2,
                display: "block",
              }}
            >
              Trusted by industry leaders worldwide
            </Typography>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              {[
                "📞 Free Consultation",
                "📈 Custom Strategy",
                "⚡ Quick Response",
              ].map((feature, index) => (
                <Box
                  key={index}
                  sx={{
                    background: "rgba(255, 255, 255, 0.6)",
                    borderRadius: "16px",
                    padding: "6px 16px",
                    border: "1px solid rgba(5, 74, 218, 0.1)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#054ADA",
                      fontWeight: 600,
                      fontSize: "0.8rem",
                    }}
                  >
                    {feature}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </CTAContainer>
      </ContentWrapper>
      <CalendlyPopup
        open={calendlyOpen}
        onClose={() => setCalendlyOpen(false)}
      />
    </SectionWrapper>
  );
};

export default StunningSearchTrafficSection;
