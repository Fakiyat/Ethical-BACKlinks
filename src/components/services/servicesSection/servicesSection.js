import React, { useState } from "react";
import { styled, keyframes } from "@mui/material/styles";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  IconButton,
  Stack,
  useTheme,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { LeadForm } from "../../common/LeadForm";
import StyledButton from "@/components/ui/CustomButton/CustomButton";

// Stunning Animations
const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const floatUpDown = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
`;

const shimmerEffect = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

const pulseGlow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(255, 136, 0, 0.3); }
  50% { box-shadow: 0 0 40px rgba(255, 136, 0, 0.6); }
`;

const rotateIcon = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const morphShape = keyframes`
  0%, 100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
  25% { border-radius: 58% 42% 75% 25% / 76% 46% 54% 24%; }
  50% { border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%; }
  75% { border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%; }
`;

// Styled Components
const SectionWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  padding: theme.spacing(12, 0),
  background: "linear-gradient(135deg, #cececeff 0%, #e2e8f0 100%)",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    right: 0,
    width: "60%",
    height: "100%",
    background: `
      radial-gradient(circle at 70% 30%, rgba(5, 74, 218, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 30% 70%, rgba(255, 136, 0, 0.03) 0%, transparent 50%)
    `,
    zIndex: 1,
  },
}));

const FloatingShape = styled(Box)(({ theme, delay = 0, size = 100 }) => ({
  position: "absolute",
  width: `${size}px`,
  height: `${size}px`,
  background:
    "linear-gradient(45deg, rgba(5, 74, 218, 0.1), rgba(255, 136, 0, 0.1))",
  animation: `${morphShape} 15s ease-in-out infinite, ${floatUpDown} 6s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 1,
}));

const FeatureCard = styled(Card)(({ theme, isHovered = false }) => ({
  padding: theme.spacing(5),
  background: "rgba(255, 255, 255, 0.9)",
  backdropFilter: "blur(20px)",
  borderRadius: "32px",
  height: "100%",
  border: "1px solid rgba(255, 255, 255, 0.3)",
  transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  overflow: "hidden",
  cursor: "pointer",
  transform: isHovered
    ? "translateY(-15px) scale(1.02)"
    : "translateY(0) scale(1)",
  boxShadow: isHovered
    ? "0 30px 60px rgba(5, 74, 218, 0.15)"
    : "0 10px 30px rgba(0, 0, 0, 0.08)",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: "linear-gradient(90deg, #F80, #FFB84D, #F80)",
    backgroundSize: "200% auto",
    animation: `${gradientShift} 3s linear infinite`,
    opacity: isHovered ? 1 : 0,
    transition: "opacity 0.3s ease",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
    transition: "left 0.6s ease",
    pointerEvents: "none",
  },
  "&:hover::after": {
    left: "100%",
  },
}));

const IconWrapper = styled(Box)(({ theme, isHovered = false }) => ({
  width: "80px",
  height: "80px",
  borderRadius: "24px",
  background: isHovered
    ? "linear-gradient(135deg, #054ADA, #003FC1)"
    : "linear-gradient(135deg, rgba(5, 74, 218, 0.1), rgba(5, 74, 218, 0.05))",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: theme.spacing(3),
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  boxShadow: isHovered
    ? "0 15px 35px rgba(5, 74, 218, 0.3)"
    : "0 5px 15px rgba(5, 74, 218, 0.1)",
  "&::before": {
    content: '""',
    position: "absolute",
    top: "-4px",
    left: "-4px",
    right: "-4px",
    bottom: "-4px",
    background: "linear-gradient(45deg, #F80, #FFB84D, #F80)",
    borderRadius: "28px",
    zIndex: -1,
    opacity: isHovered ? 0.6 : 0,
    transition: "opacity 0.3s ease",
    animation: isHovered ? `${gradientShift} 3s linear infinite` : "none",
  },
  "& svg": {
    color: isHovered ? "#fff" : "#054ADA",
    transition: "all 0.3s ease",
    animation: isHovered ? `${rotateIcon} 1s ease-in-out` : "none",
  },
}));

const MetricCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(2), // Reduced default padding
  background: "linear-gradient(135deg, #054ADA, #003FC1)",
  color: "#fff",
  borderRadius: "16px", // Reduced border radius for mobile
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5), // Reduced gap
  border: "2px solid rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(20px)",
  position: "relative",
  overflow: "hidden",
  transition: "all 0.3s ease",
  animation: `${floatUpDown} 8s ease-in-out infinite`,
  minHeight: "100px", // Ensure consistent height
  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(3),
    borderRadius: "20px",
    gap: theme.spacing(2),
    minHeight: "120px",
  },
  [theme.breakpoints.up("md")]: {
    padding: theme.spacing(4),
    borderRadius: "24px",
    minHeight: "140px",
  },
  "&:hover": {
    transform: "translateY(-4px) scale(1.02)", // Reduced scale on mobile
    boxShadow: "0 20px 40px rgba(5, 74, 218, 0.4)",
    [theme.breakpoints.up("sm")]: {
      transform: "translateY(-8px) scale(1.05)",
    },
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "linear-gradient(45deg, rgba(255, 136, 0, 0.1), transparent, rgba(255, 255, 255, 0.1))",
    pointerEvents: "none",
  },
}));

const GlowingIconButton = styled(IconButton)(({ theme }) => ({
  background: "rgba(255, 136, 0, 0.2)",
  color: "#F80",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(255, 136, 0, 0.3)",
  transition: "all 0.3s ease",
  animation: `${pulseGlow} 3s ease-in-out infinite`,
  "&:hover": {
    background: "rgba(255, 136, 0, 0.3)",
    transform: "scale(1.1)",
  },
}));

const StunningFeatures = () => {
  const theme = useTheme();
  const [hoveredCard, setHoveredCard] = useState(null);
  const [leadFormOpen, setLeadFormOpen] = useState(false);

  const features = [
    {
      icon: "mdi:link-variant",
      title: "Quality Link Building",
      description:
        "Build high-authority backlinks from reputable websites to boost your domain authority and search rankings.",
    },
    {
      icon: "mdi:chart-line-variant",
      title: "SEO Performance",
      description:
        "Track and optimize your link building campaigns with comprehensive analytics and real-time insights.",
    },
    {
      icon: "mdi:shield-check",
      title: "White Hat Techniques",
      description:
        "Employ only ethical, Google-compliant methods to ensure sustainable growth and avoid penalties.",
    },
    {
      icon: "mdi:target-account",
      title: "Targeted Outreach",
      description:
        "Connect with relevant industry leaders and authoritative domains in your specific niche.",
    },
    {
      icon: "mdi:file-document-check",
      title: "Content Strategy",
      description:
        "Create valuable content that naturally attracts quality backlinks and drives engagement.",
    },
    {
      icon: "mdi:chart-areaspline",
      title: "Growth Monitoring",
      description:
        "Monitor your link profile growth with detailed reporting and actionable insights.",
    },
  ];

  return (
    <SectionWrapper>
      {/* Floating Background Shapes */}
      <FloatingShape sx={{ top: "10%", left: "5%" }} delay={0} size={120} />
      <FloatingShape sx={{ top: "60%", right: "10%" }} delay={3} size={80} />
      <FloatingShape sx={{ bottom: "20%", left: "15%" }} delay={6} size={100} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        {/* Header Section */}
        <Grid container spacing={4} alignItems="center" sx={{ mb: 10 }}>
          <Grid item xs={12} md={6}>
            <Stack spacing={4}>
              <Typography
                variant="overline"
                sx={{
                  color: "#F80",
                  fontWeight: 700,
                  letterSpacing: "3px",
                  fontSize: "0.9rem",
                  background: "linear-gradient(45deg, #F80, #FFB84D)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                OUR SERVICES
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontFamily:
                    "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                  fontWeight: 800,
                  color: "#000",
                  fontSize: { xs: "2.5rem", md: "3.5rem" },
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                }}
              >
                {" "}
                <Box
                  component="span"
                  sx={{
                    background: "linear-gradient(45deg, #054ADA, #003FC1)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Link Building
                </Box>
                <br />
                Solutions
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: "rgba(0, 0, 0, 0.7)",
                  fontSize: "1.2rem",
                  lineHeight: 1.6,
                  maxWidth: "500px",
                }}
              >
                Transform your online presence with our comprehensive link
                building strategies.
              </Typography>
            </Stack>
          </Grid>

          <Grid item xs={12} md={6}>
            <Grid container spacing={3}>
              <Grid item xs={6}>
                <MetricCard sx={{ animationDelay: "0s" }}>
                  <GlowingIconButton>
                    <Icon
                      icon="mdi:arrow-up-bold"
                      width={24}
                      height={24}
                      style={{
                        width: "clamp(20px, 4vw, 28px)",
                        height: "clamp(20px, 4vw, 28px)",
                      }}
                    />
                  </GlowingIconButton>
                  <Box>
                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily:
                          "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                        fontWeight: 800,
                        mb: 0.5,
                        fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.5rem" },
                        color: theme.palette.common.white,
                      }}
                    >
                      847%
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        opacity: 0.9,
                        color: theme.palette.common.white,
                        fontSize: { xs: "0.75rem", sm: "0.875rem", md: "1rem" },
                        lineHeight: 1.2,
                      }}
                    >
                      Average Traffic Growth
                    </Typography>
                  </Box>
                </MetricCard>
              </Grid>

              <Grid item xs={6}>
                <MetricCard sx={{ animationDelay: "1s" }}>
                  <GlowingIconButton>
                    <Icon
                      icon="mdi:trophy"
                      width={24}
                      height={24}
                      style={{
                        width: "clamp(20px, 4vw, 28px)",
                        height: "clamp(20px, 4vw, 28px)",
                      }}
                    />
                  </GlowingIconButton>
                  <Box>
                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily:
                          "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                        fontWeight: 800,
                        mb: 0.5,
                        fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.5rem" },
                        color: theme.palette.common.white,
                      }}
                    >
                      2.5M+
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        opacity: 0.9,
                        color: theme.palette.common.white,
                        fontSize: { xs: "0.75rem", sm: "0.875rem", md: "1rem" },
                        lineHeight: 1.2,
                      }}
                    >
                      Quality Links Built for our Clients
                    </Typography>
                  </Box>
                </MetricCard>
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        {/* Features Grid */}
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <FeatureCard
                isHovered={hoveredCard === index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <IconWrapper
                  className="icon-wrapper"
                  isHovered={hoveredCard === index}
                >
                  <Icon icon={feature.icon} width={36} height={36} />
                </IconWrapper>

                <Typography
                  variant="h5"
                  sx={{
                    fontFamily:
                      "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                    fontWeight: 700,
                    color: "#000",
                    mb: 2,
                    fontSize: "1.4rem",
                    lineHeight: 1.3,
                  }}
                >
                  {feature.title}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "rgba(0, 0, 0, 0.7)",
                    lineHeight: 1.6,
                    fontSize: "1rem",
                  }}
                >
                  {feature.description}
                </Typography>
              </FeatureCard>
            </Grid>
          ))}
        </Grid>

        {/* Bottom CTA */}
        <Box sx={{ textAlign: "center", mt: 12 }}>
          <Typography
            variant="h4"
            sx={{
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 600,
              color: "#000",
              mb: 4,
              fontSize: { xs: "1.8rem", md: "2.5rem" },
            }}
          >
            Ready to build your link empire?
          </Typography>

          <StyledButton variant="primary" onClick={() => setLeadFormOpen(true)}>
            Get In Touch
          </StyledButton>
        </Box>
      </Container>

      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
    </SectionWrapper>
  );
};

export default StunningFeatures;
