import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import Image from "next/image";

// Animations
const infiniteScroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const floatGlow = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
`;

const shimmerEffect = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

const pulseGradient = keyframes`
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

// Styled Components
const TrustSection = styled(Box)(({ theme }) => ({
  background: "#000",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(circle at 25% 25%, rgba(5, 74, 218, 0.03) 0%, transparent 50%),
      radial-gradient(circle at 75% 75%, rgba(255, 136, 0, 0.03) 0%, transparent 50%)
    `,
    zIndex: 1,
  },
}));

const LogoContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  height: "70px",
  minWidth: "190px",
  margin: "0 24px",
  padding: "16px",
  background: "rgba(255, 255, 255, 0.75)",
  backdropFilter: "blur(14px)",
  borderRadius: "18px",
  border: "1px solid rgba(255, 255, 255, 0.25)",
  transition: "transform .35s ease, box-shadow .35s ease, background .3s",
  cursor: "pointer",
  overflow: "hidden",
  animation: `${floatGlow} 6s ease-in-out infinite`,
  willChange: "transform",
  boxShadow: "0 8px 22px rgba(255, 255, 255, 0.06)",

  "&:hover": {
    transform: "translateY(-6px) scale(1.06)",
    background: "rgba(255, 255, 255, 0.92)",
    boxShadow: "0 20px 45px rgba(255, 140, 0, 0.25)",
  },

  "& img": {
    filter: "grayscale(100%) opacity(0.75)",
    transition: "all .35s ease",
    willChange: "transform",
  },

  "&:hover img": {
    filter: "grayscale(0%) opacity(1)",
    transform: "scale(1.06)",
  },

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "3px",
    background: "linear-gradient(90deg, #F80, #FFB84D, #F80)",
    backgroundSize: "200% auto",
    animation: `${pulseGradient} 3s ease infinite`,
    opacity: 0,
    transition: "opacity .35s ease",
  },

  "&:hover::before": {
    opacity: 1,
  },
}));

const ScrollingContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  width: "fit-content",
  animation: `${infiniteScroll} 40s linear infinite`,
  "&:hover": {
    animationPlayState: "paused",
  },
}));

const HeaderSection = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: theme.spacing(6),
  position: "relative",
  zIndex: 2,
  animation: `${fadeInUp} 0.8s ease-out`,
}));

const FloatingOrb = styled(Box)(({ delay = 0, size = 60 }) => ({
  position: "absolute",
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: "50%",
  background:
    "radial-gradient(circle, rgba(255, 136, 0, 0.2), rgba(255, 136, 0, 0.05))",
  animation: `${floatGlow} 8s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  pointerEvents: "none",
  zIndex: 1,
}));

// Logos
const logos = [
  { src: "/logos2/auralcrave.com@2x.png", alt: "Auralcrave" },
  { src: "/logos2/promodo-2@2x.png", alt: "Promodo" },
  { src: "/logos2/tech_captures@2x.png", alt: "Tech Captures" },
  { src: "/logos2/uniweb-one@2x.png", alt: "Uniweb One" },
  { src: "/logos2/https___nexuslinkagency.com_.png", alt: "Nexus Link Agency" },
  { src: "/logos2/G2_Crowd_logo.svg.png", alt: "G2 Crowd" },
];

const StunningTrustLogos = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [hoveredLogo, setHoveredLogo] = useState(null);

  const carouselLogos = React.useMemo(() => [...logos, ...logos, ...logos], []);

  return (
    <TrustSection sx={{ py: { xs: 6, md: 10 } }}>
      {/* Floating Orbs */}
      <FloatingOrb sx={{ top: "20%", left: "10%" }} delay={0} size={80} />
      <FloatingOrb sx={{ top: "60%", right: "15%" }} delay={3} size={60} />
      <FloatingOrb sx={{ bottom: "30%", left: "20%" }} delay={6} size={100} />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <HeaderSection>
          <Typography
            variant="overline"
            sx={{
              color: "#F80",
              fontWeight: 700,
              letterSpacing: "3px",
              fontSize: "0.9rem",
              mb: 2,
              display: "block",
              background: "linear-gradient(45deg, #F80, #FFB84D)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            TRUSTED PARTNERSHIPS
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 700,
              color: "#fff",
              fontSize: { xs: "1.8rem", md: "2.5rem" },
              mb: 2,
              lineHeight: 1.2,
            }}
          >
            Trusted by Industry Leaders
            <Box
              sx={{
                display: "inline-block",
                position: "relative",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  bottom: "-5px",
                  width: "100%",
                  height: "3px",
                  background: "linear-gradient(90deg, #F80, #FFB84D, #F80)",
                  animation: `${pulseGradient} 3s ease infinite`,
                },
              }}
            ></Box>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              fontSize: "1.1rem",
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Join hundreds of successful companies who have transformed their
            online presence with our proven strategies
          </Typography>
        </HeaderSection>

        {/* Logo Carousel */}
        <Box
          sx={{
            width: "100%",
            overflow: "hidden",
            position: "relative",
            height: "120px",
            display: "flex",
            alignItems: "center",
            "&::before, &::after": {
              content: '""',
              position: "absolute",
              top: 0,
              width: "80px",
              height: "100%",
              zIndex: 3,
              pointerEvents: "none",
            },
            "&::before": {
              left: 0,
              background:
                "linear-gradient(90deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%)",
            },
            "&::after": {
              right: 0,
              background:
                "linear-gradient(270deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%)",
            },
          }}
        >
          <ScrollingContainer>
            {carouselLogos.map((logo, idx) => (
              <LogoContainer key={idx}>
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  height={60}
                  width={180}
                  style={{
                    objectFit: "contain",
                    maxHeight: "40px",
                    width: "auto",
                    filter: "grayscale(100%) opacity(0.7)",
                  }}
                />
              </LogoContainer>
            ))}
          </ScrollingContainer>
        </Box>
      </Container>
    </TrustSection>
  );
};

export default StunningTrustLogos;
