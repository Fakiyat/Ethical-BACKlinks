import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  useTheme,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { styled, keyframes } from "@mui/material/styles";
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
  33% { transform: translateY(-15px) rotate(2deg); }
  66% { transform: translateY(-8px) rotate(-1deg); }
`;

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

const countUp = keyframes`
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
`;

// Styled Components
const StyledSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(-45deg, #000, #054ADA, #003FC1, #000, #054ADA)`,
  backgroundSize: "400% 400%",
  animation: `${gradientShift} 20s ease infinite`,
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "radial-gradient(circle at 30% 20%, rgba(255, 136, 0, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(5, 74, 218, 0.1) 0%, transparent 50%)",
    zIndex: 1,
  },
}));

const FloatingCard = styled(Paper)(({ theme, delay = 0 }) => ({
  background:
    "linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))",
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  borderRadius: "24px",
  padding: "32px",
  minHeight: "520px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  position: "relative",
  overflow: "hidden",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  // animation: `${float} 6s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  cursor: "pointer",
  "&:hover": {
    transform: "translateY(-10px) scale(1.02)",
    boxShadow: "0 20px 40px rgba(255, 136, 0, 0.3)",
    "& .percentage-text": {
      background: "linear-gradient(45deg, #F80, #FFB84D, #F80)",
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundSize: "200% auto",
      animation: `${gradientShift} 2s linear infinite`,
    },
    "& .shimmer-effect": {
      "&::after": {
        animation: `${shimmer} 1.5s ease-in-out`,
      },
    },
  },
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
  },
}));

const GlowingIcon = styled(Box)(({ theme }) => ({
  width: "80px",
  height: "80px",
  borderRadius: "50%",
  background: "linear-gradient(135deg, #F80, #FFB84D)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "24px",
  boxShadow: "0 8px 32px rgba(255, 136, 0, 0.4)",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: "-2px",
    left: "-2px",
    right: "-2px",
    bottom: "-2px",
    background: "linear-gradient(45deg, #F80, #FFB84D, #F80)",
    borderRadius: "50%",
    zIndex: -1,
    animation: `${gradientShift} 3s linear infinite`,
  },
}));

const AnimatedPercentage = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 800,
  fontSize: "clamp(2rem, 5vw, 3rem)",
  background: "linear-gradient(45deg, #fff, #F80)",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  marginBottom: "16px",
  animation: `${countUp} 0.8s ease-out`,
  textShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
  lineHeight: 1,
  wordBreak: "break-word",
  hyphens: "auto",
  textAlign: "center",
  maxWidth: "100%",
  overflow: "hidden",
}));

const CompanyName = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 700,
  fontSize: "1.4rem",
  color: "#fff",
  textTransform: "uppercase",
  letterSpacing: "2px",
  marginBottom: "24px",
  textAlign: "center",
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-8px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "40px",
    height: "2px",
    background: "linear-gradient(90deg, #F80, #FFB84D)",
  },
}));

// const StyledButton = styled(Button)(({ theme }) => ({
//   background: 'linear-gradient(45deg, #F80, #FFB84D)',
//   color: '#fff',
//   borderRadius: '20px',
//   fontWeight: 600,
//   fontSize: '0.85rem',
//   padding: '10px 20px',
//   textTransform: 'none',
//   boxShadow: '0 4px 12px rgba(255, 136, 0, 0.25)',
//   border: '1px solid rgba(255, 255, 255, 0.15)',
//   backdropFilter: 'blur(10px)',
//   position: 'relative',
//   overflow: 'hidden',
//   transition: 'all 0.3s ease',
//   marginTop: 'auto',
//   minHeight: '36px',
//   '&:hover': {
//     transform: 'translateY(-1px)',
//     boxShadow: '0 6px 16px rgba(255, 136, 0, 0.3)',
//     background: 'linear-gradient(45deg, #FFB84D, #F80)',
//   },
//   '&::before': {
//     content: '""',
//     position: 'absolute',
//     top: 0,
//     left: '-100%',
//     width: '100%',
//     height: '100%',
//     background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
//     transition: 'left 0.5s ease',
//   },
//   '&:hover::before': {
//     left: '100%',
//   },
// }));

const caseStudies = [
  {
    percent: "806",
    company: "MODASH",
    traffic: "Organic traffic increased from 20.4K to 185K",
    percentText: "806% increase in organic traffic",
    links: "132 links built",
    months: "32 months",
  },
  {
    percent: "2.8M",
    displayPercent: "2,785,614",
    company: "encharge",
    traffic: "Organic traffic increased from 0.7K to 19.5K",
    percentText: "2,785,614% increase in organic traffic",
    links: "215 links built",
    months: "37 months",
  },
  {
    percent: "733",
    company: "SOCIAL STATUS",
    traffic: "Organic traffic increased from 0.6K to 5K",
    percentText: "733% increase in organic traffic",
    links: "91 links built",
    months: "34 months",
  },
  {
    percent: "340",
    company: "MOSTLY.AI",
    traffic: "Organic traffic increased from 0.5K to 2.2K",
    percentText: "340% increase in organic traffic",
    links: "49 links built",
    months: "11 months",
  },
];

const StunningCaseStudies = () => {
  const theme = useTheme();
  const [hoveredCard, setHoveredCard] = useState(null);
  const [leadFormOpen, setLeadFormOpen] = useState(false);

  return (
    <StyledSection sx={{ py: { xs: 10, md: 16 } }}>
      {/* Floating background elements */}
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "200px",
          height: "200px",
          background:
            "radial-gradient(circle, rgba(255, 136, 0, 0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          zIndex: 1,
          animation: `${float} 8s ease-in-out infinite`,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: "150px",
          height: "150px",
          background:
            "radial-gradient(circle, rgba(5, 74, 218, 0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          zIndex: 1,
          animation: `${float} 10s ease-in-out infinite reverse`,
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        {/* Main Title */}
        <Box sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            variant="h2"
            sx={{
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 800,
              fontSize: { xs: "3rem", md: "4.5rem", lg: "5.5rem" },
              color: "#fff",
              textShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
              mb: 2,
              lineHeight: 1.1,
            }}
          >
            We Get Results
          </Typography>

          <Typography
            variant="h5"
            sx={{
              color: "rgba(255, 255, 255, 0.8)",
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 400,
              fontSize: { xs: "1.1rem", md: "1.3rem" },
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Real businesses, real growth. See how our link building strategies
            transformed these companies.
          </Typography>
        </Box>

        {/* Case Studies Grid */}
        <Grid container spacing={4} justifyContent="center">
          {caseStudies.map((study, idx) => (
            <Grid item xs={12} sm={6} lg={3} key={idx}>
              <FloatingCard
                elevation={0}
                delay={idx * 0.5}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
                className="shimmer-effect"
                sx={{
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: "-100%",
                    width: "100%",
                    height: "100%",
                    background:
                      "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)",
                    pointerEvents: "none",
                  },
                }}
              >
                {/* Glowing Icon */}
                <GlowingIcon>
                  <Icon
                    icon="mdi:trending-up"
                    width={40}
                    height={40}
                    color="#fff"
                    style={{
                      filter: "drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))",
                    }}
                  />
                </GlowingIcon>

                {/* Percentage */}
                <AnimatedPercentage
                  variant="h3"
                  className="percentage-text"
                  sx={{
                    animationDelay: `${idx * 0.2}s`,
                  }}
                >
                  {study.percent}%
                </AnimatedPercentage>

                {/* Display full number for large percentages */}
                {study.displayPercent && (
                  <Typography
                    variant="caption"
                    sx={{
                      color: "rgba(255, 255, 255, 0.7)",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      mb: 1,
                      display: "block",
                    }}
                  >
                    ({study.displayPercent}%)
                  </Typography>
                )}

                {/* Company Name */}
                <CompanyName variant="h6">{study.company}</CompanyName>

                {/* Stats */}
                <Box sx={{ mb: 4, textAlign: "center", flex: 1 }}>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "rgba(255, 255, 255, 0.9)",
                      fontSize: "1rem",
                      fontWeight: 500,
                      mb: 2,
                      lineHeight: 1.5,
                    }}
                  >
                    {study.traffic}
                  </Typography>

                  <Box sx={{ mt: 3 }}>
                    {[study.links, study.months].map((stat, statIdx) => (
                      <Box
                        key={statIdx}
                        sx={{
                          background: "rgba(255, 255, 255, 0.1)",
                          borderRadius: "12px",
                          padding: "8px 16px",
                          margin: "8px 0",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                          backdropFilter: "blur(10px)",
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{
                            color: "rgba(255, 255, 255, 0.8)",
                            fontSize: "0.9rem",
                            fontWeight: 500,
                          }}
                        >
                          {stat}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </FloatingCard>
            </Grid>
          ))}
        </Grid>

        {/* Bottom CTA */}
        <Box sx={{ textAlign: "center", mt: 10 }}>
          <Typography
            variant="h4"
            sx={{
              color: "#fff",
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 600,
              mb: 3,
              fontSize: { xs: "1.5rem", md: "2rem" },
            }}
          >
            Ready to be our next success story?
          </Typography>

          <StyledButton
            variant="primary"
            onClick={() => setLeadFormOpen(true)}
            sx={{
              fontSize: "1rem",
              padding: "10px 32px",
              borderRadius: "24px",
              fontWeight: 600,
            }}
          >
            Get In Touch
          </StyledButton>
        </Box>
      </Container>

      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
    </StyledSection>
  );
};

export default StunningCaseStudies;
