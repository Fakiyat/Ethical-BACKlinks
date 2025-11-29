import React, { useState, useEffect, useRef, useMemo } from "react";
import { styled, keyframes } from "@mui/material/styles";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  useTheme,
  Grid2,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { CalendlyPopup } from "../../common/CalendlyPopup";
import { LeadForm } from "../../common/LeadForm";
import { Grid2X2 } from "lucide-react";
import StyledButton from "@/components/ui/CustomButton/CustomButton";

const hexToRgb = (hex) => {
  hex = hex.replace("#", "");

  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((c) => c + c)
      .join("");
  }

  const bigint = parseInt(hex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;

  return `${r}, ${g}, ${b}`;
};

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
    transform: translateY(60px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slideInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-60px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(60px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const scaleUp = keyframes`
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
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

const pulseAnimation = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.5; }
  100% { opacity: 1; }
`;

// Styled Components
const SectionWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  padding: "120px 0",
  background: "#fff",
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
      radial-gradient(circle at 80% 20%, rgba(5, 74, 218, 0.03) 0%, transparent 50%),
      radial-gradient(circle at 20% 80%, rgba(255, 136, 0, 0.03) 0%, transparent 50%)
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
    "linear-gradient(45deg, rgba(5, 74, 218, 0.06), rgba(255, 136, 0, 0.04))",
  animation: `${float} 10s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 1,
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
}));

const AnimatedHeader = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isVisible",
})(({ isVisible }) => ({
  textAlign: "center",
  marginBottom: "80px",
  opacity: isVisible ? 1 : 0,
  transform: isVisible ? "translateY(0)" : "translateY(40px)",
  transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 800,
  fontSize: "clamp(2.5rem, 5vw, 4rem)",
  lineHeight: 1.1,
  color: "#1a1a1a",
  marginBottom: "24px",
  letterSpacing: "-0.02em",
  textAlign: "center",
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
      left: "50%",
      transform: "translateX(-50%)",
      width: "60%",
      height: "4px",
      background: "linear-gradient(90deg, #F80, #FFB84D)",
      borderRadius: "2px",
    },
  },
}));

const SubTitle = styled(Typography)(({ theme }) => ({
  fontSize: "clamp(1.1rem, 2vw, 1.3rem)",
  lineHeight: 1.6,
  color: "#666",
  maxWidth: "600px",
  margin: "0 auto",
  fontFamily: '"DM Sans", sans-serif',
  textAlign: "center",
}));

const ServiceCard = styled(Card, {
  shouldForwardProp: (prop) =>
    !["isVisible", "animationType", "delay", "accent"].includes(prop),
})(({ theme, accent, isVisible, animationType = "up", delay = 0 }) => ({
  padding: "40px 32px",
  background: `rgba(${hexToRgb(accent)}, 0.1)`,
  backdropFilter: "blur(20px)",
  borderRadius: "20px",
  height: "100%",
  border: `1px solid rgba(${hexToRgb(accent)}, 0.3)`,
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.06)",
  transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${delay}s`,
  position: "relative",
  overflow: "hidden",
  cursor: "pointer",
  display: "flex",
  flexDirection: "column",
  opacity: isVisible ? 1 : 0,
  transform: isVisible
    ? "translateY(0) translateX(0) scale(1)"
    : animationType === "up"
    ? "translateY(60px) scale(0.9)"
    : animationType === "left"
    ? "translateX(-60px) scale(0.9)"
    : "translateX(60px) scale(0.9)",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(255, 136, 0, 0.05), transparent)",
    transition: "left 0.6s ease",
    zIndex: 1,
  },
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,
    right: 0,
    width: "60px",
    height: "70px",
    background: `linear-gradient(135deg, ${accent}, rgba(0,0,0,0.1))`,
    borderTopLeftRadius: "24px",
    transform: "scale(0)",
    transformOrigin: "bottom right",
    transition: "transform 0.4s ease",
  },
  "&:hover": {
    transform: isVisible
      ? "translateY(-12px) scale(1.02)"
      : "translateY(60px) scale(0.9)",
    boxShadow: `0 24px 60px ${accent}20`,
    border: `1px solid ${accent}30`,

    "&::before": {
      left: "100%",
    },
    "&::after": {
      transform: "scale(1)",
    },
    "& .icon-wrapper": {
      transform: "scale(1.1) rotate(5deg)",
      border: `1px solid ${accent}`,
      "& svg": {
        color: accent,
        transition: "all 0.4s ease",
        filter: `drop-shadow(0 2px 4px rgba(${hexToRgb(accent)}, 0.3))`,
      },
    },
    "& .service-arrow": {
      opacity: 1,
      transform: "translateX(8px)",
    },
  },
}));

const IconWrapper = styled(Box)(({ theme, accent }) => ({
  width: "90px",
  height: "70px",
  borderRadius: "20px",
  background: `linear-gradient(135deg, ${accent}10, ${accent}05)`,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "24px",
  transition: "all 0.4s ease",
  position: "relative",
  zIndex: 2,
  border: `2px solid ${accent}20`,
  "& svg": {
    color: accent,
    transition: "all 0.4s ease",
    filter: `drop-shadow(0 6px 4px ${accent}30)`,
  },
}));

const ServiceTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 700,
  fontSize: "1.4rem",
  color: "#1a1a1a",
  marginBottom: "16px",
  lineHeight: 1.3,
  position: "relative",
  zIndex: 2,
}));

const ServiceDescription = styled(Typography)(({ theme }) => ({
  color: "#666",
  lineHeight: 1.7,
  fontSize: "1rem",
  fontFamily: '"DM Sans", sans-serif',
  flex: 1,
  position: "relative",
  zIndex: 2,
}));

const ServiceArrow = styled(Box)(({ theme, accent }) => ({
  position: "absolute",
  bottom: "24px",
  right: "24px",
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  background: accent,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  opacity: 0,
  transition: "all 0.3s ease",
  zIndex: 3,
  "& svg": {
    color: "#fff",
    filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2))",
  },
}));

// const GlowingOrb = styled(Box)(({ theme }) => ({
//   position: "absolute",
//   width: "300px",
//   height: "300px",
//   borderRadius: "50%",
//   background:
//     "radial-gradient(circle, rgba(5, 74, 218, 0.06) 0%, transparent 70%)",
//   bottom: "20%",
//   left: "10%",
//   animation: `${pulse} 8s ease-in-out infinite`,
//   zIndex: 1,
//   filter: "blur(60px)",
//   [theme.breakpoints.down("md")]: {
//     width: "200px",
//     height: "200px",
//     filter: "blur(40px)",
//   },
// }));

// const StyledButton = styled(Box)(({ theme, variant = "primary" }) => ({
//   background:
//     variant === "primary"
//       ? "linear-gradient(45deg, #F80, #FFB84D)"
//       : "transparent",
//   color: variant === "primary" ? "#fff" : "#054ADA",
//   border: variant === "primary" ? "none" : "2px solid #054ADA",
//   borderRadius: "50px",
//   padding: variant === "primary" ? "9px 26px" : "10px 19px",
//   fontSize: "1rem",
//   fontWeight: 600,
//   cursor: "pointer",
//   transition: "all 0.3s ease",
//   fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
//   boxShadow:
//     variant === "primary" ? "0 8px 32px rgba(255, 136, 0, 0.3)" : "none",
//   display: "flex",
//   alignItems: "center",
//   gap: "8px",
//   textDecoration: "none",
//   "&:hover": {
//     transform: "translateY(-2px)",
//     boxShadow:
//       variant === "primary"
//         ? "0 12px 40px rgba(255, 136, 0, 0.4)"
//         : "0 8px 32px rgba(5, 74, 218, 0.2)",
//     background:
//       variant === "primary"
//         ? "linear-gradient(45deg, #FFB84D, #F80)"
//         : "#054ADA",
//     color: "#fff",
//   },
// }));

const CTASection = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isVisible",
})(({ isVisible }) => ({
  textAlign: "center",
  marginTop: "96px",
  padding: "48px",
  borderRadius: "32px",
  background:
    "linear-gradient(135deg, rgba(5, 74, 218, 0.05), rgba(255, 136, 0, 0.03))",
  border: "1px solid rgba(5, 74, 218, 0.1)",
  position: "relative",
  overflow: "hidden",
  opacity: isVisible ? 1 : 0,
  transform: isVisible
    ? "translateY(0) scale(1)"
    : "translateY(40px) scale(0.95)",
  transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.6s",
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

const StunningServicesSection = () => {
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [leadFormOpen, setLeadFormOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Remove refs for intersection observers
  const cardRefs = useRef([]);

  const SERVICES = useMemo(
    () => [
      {
        title: "Full Managed Link Building",
        description:
          "Set up monthly backlink campaigns and get consistent authority backlinks.",
        icon: "mdi:link-variant",
        accent: "#054ADA",
      },
      {
        title: "White Label Link Building",
        description:
          "Scalable link-building for agencies with white-label reporting.",
        icon: "mdi:label-outline",
        accent: "#F80",
      },
      {
        title: "SaaS Backlinks",
        description: "Authority links from tech and SaaS publications.",
        icon: "mdi:cloud-outline",
        accent: "#003FC1",
      },
      {
        title: "Country Specific Links",
        description: "Link-building campaigns tailored to specific countries.",
        icon: "mdi:earth",
        accent: "#054ADA",
      },
      {
        title: "Link Insertions",
        description:
          "Authority backlinks placed on aged posts with existing traffic.",
        icon: "mdi:link-plus",
        accent: "#F80",
      },
      {
        title: "Blogger Outreach Links",
        description: "Guest posts on real blogs with real traffic.",
        icon: "mdi:account-group-outline",
        accent: "#003FC1",
      },
    ],
    []
  );

  useEffect(() => {
    // Simple loading effect - show content immediately
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  //   if (!isLoaded) {
  //     return (
  //       <SectionWrapper>
  //         <ContentWrapper maxWidth="lg">
  //           <Box sx={{ textAlign: "center", mb: 8 }}>
  //             <Box
  //               sx={{
  //                 height: "60px",
  //                 backgroundColor: "#f0f0f0",
  //                 borderRadius: "8px",
  //                 mb: 2,
  //                 animation: `${pulseAnimation} 1.5s ease-in-out infinite`,
  //                 maxWidth: "400px",
  //                 margin: "0 auto 16px",
  //               }}
  //             />
  //             <Box
  //               sx={{
  //                 height: "20px",
  //                 backgroundColor: "#f0f0f0",
  //                 borderRadius: "4px",
  //                 animation: `${pulseAnimation} 1.5s ease-in-out infinite`,
  //                 maxWidth: "600px",
  //                 margin: "0 auto",
  //               }}
  //             />
  //           </Box>
  //           <Grid container spacing={4}>
  //             {[...Array(6)].map((_, idx) => (
  //               <Grid item xs={12} sm={6} lg={4} key={idx}>
  //                 <Box
  //                   sx={{
  //                     p: 4,
  //                     borderRadius: "24px",
  //                     backgroundColor: "#f0f0f0",
  //                     height: "280px",
  //                     animation: `${pulseAnimation} 1.5s ease-in-out infinite`,
  //                     animationDelay: `${idx * 0.1}s`,
  //                   }}
  //                 />
  //               </Grid>
  //             ))}
  //           </Grid>
  //         </ContentWrapper>
  //       </SectionWrapper>
  //     );
  //   }
  if (!isLoaded) {
    return (
      <SectionWrapper>
        <ContentWrapper maxWidth="lg">
          <Typography sx={{ textAlign: "center", opacity: 0.6 }}>
            Loading services…
          </Typography>
        </ContentWrapper>
      </SectionWrapper>
    );
  }
  return (
    <SectionWrapper>
      {/* Floating Background Elements */}
      <FloatingElement delay={1} size={130} sx={{ top: "12%", right: "10%" }} />
      <FloatingElement
        delay={3}
        size={90}
        sx={{ bottom: "20%", left: "12%" }}
      />
      {/* <GlowingOrb /> */}

      <ContentWrapper maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ textAlign: "center", mb: 8 }}>
          <MainTitle variant="h2">
            Services <span className="highlight">That We Offer</span>
          </MainTitle>
          <SubTitle variant="h7">
            Comprehensive link building solutions designed to accelerate your
            SEO growth. From managed campaigns to specialized outreach, we have
            the expertise to deliver results.
          </SubTitle>
        </Box>

        {/* Services Grid */}
        {/* Services Grid */}
        <Box
          sx={{
            display: "grid",
            gap: { xs: 3, sm: 4, md: 4 },
            gridTemplateColumns: {
              xs: "1fr", // 1 column on mobile
              sm: "repeat(2, minmax(0, 1fr))", // 2 columns on tablets
              lg: "repeat(3, minmax(0, 1fr))", // 3 columns on desktop
            },
            mt: 4,
          }}
        >
          {SERVICES.map((service, idx) => (
            <Box
              key={idx}
              sx={{
                display: "flex",
              }}
            >
              <ServiceCard
                accent={service.accent}
                isVisible={true}
                elevation={0}
                sx={{
                  width: "100%",
                  animation: `${fadeInUp} 0.6s ease-out ${idx * 0.1}s both`,
                }}
              >
                <IconWrapper className="icon-wrapper" accent={service.accent}>
                  <Icon icon={service.icon} width={36} height={36} />
                </IconWrapper>

                <ServiceTitle variant="h5">{service.title}</ServiceTitle>

                <ServiceDescription>{service.description}</ServiceDescription>

                <ServiceArrow className="service-arrow" accent={service.accent}>
                  <Icon icon="mdi:arrow-right" width={23} height={23} />
                </ServiceArrow>
              </ServiceCard>
            </Box>
          ))}
        </Box>

        {/* Bottom CTA Section */}
        <Box
          sx={{
            textAlign: "center",
            mt: { xs: 8, md: 12 },
            p: { xs: 4, sm: 5, md: 6 },
            borderRadius: "36px",
            background: "rgba(255, 255, 255, 0.6)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(5, 74, 218, 0.12)",
            position: "relative",
            overflow: "hidden",
            animation: `${fadeInUp} 0.7s ease-out 0.4s both`,
            transition: "all 0.4s ease",
            boxShadow: "0 8px 32px rgba(0,0,0,0.06)",

            "&:hover": {
              transform: "translateY(-6px)",
              boxShadow: "0 16px 40px rgba(5, 74, 218, 0.12)",
              border: "1px solid rgba(5, 74, 218, 0.2)",
            },

            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "5px",
              background:
                "linear-gradient(90deg, #054ADA, #F80, #003FC1, #F80, #054ADA)",
              backgroundSize: "400% 100%",
              animation: `${gradientShift} 6s linear infinite`,
            },

            "&::after": {
              // Glow orb
              content: '""',
              position: "absolute",
              bottom: "-60px",
              right: "-40px",
              width: "220px",
              height: "220px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(5,74,218,0.15), transparent 70%)",
              filter: "blur(40px)",
              zIndex: 0,
            },
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 900,
              color: "#111",
              mb: 2,
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: { xs: "1.8rem", md: "2.3rem" },
              letterSpacing: "-0.01em",
              position: "relative",
              zIndex: 2,
              lineHeight: 1.6,
            }}
          >
            Not Sure Which Service is Right for You?
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "#808080ff",
              maxWidth: "600px",
              margin: "0 auto",
              mb: 4,
              lineHeight: 1.6,
              fontFamily: '"DM Sans", sans-serif',
              fontSize: { xs: "0.7rem", md: "1rem" },
              position: "relative",
              zIndex: 2,
            }}
          >
            Our link building experts will analyze your SEO strategy and
            recommend the ideal combination of services tailored to your growth
            goals.
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
              position: "relative",
              zIndex: 2,
            }}
          >
            <StyledButton
              variant="outlined"
              onClick={() => setLeadFormOpen(true)}
            >
              Get In Touch
            </StyledButton>
          </Box>
        </Box>
      </ContentWrapper>

      <CalendlyPopup
        open={calendlyOpen}
        onClose={() => setCalendlyOpen(false)}
      />

      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
    </SectionWrapper>
  );
};

export default StunningServicesSection;
