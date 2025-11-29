// ⚡️ OPTIMIZED VERSION – SAME DESIGN, FASTER PERFORMANCE

import React, { useState } from "react";
import { styled, keyframes } from "@mui/material/styles";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Container,
  Grid,
  Avatar,
  useTheme,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { LeadForm } from "../../common/LeadForm";
import StyledButton from "@/components/ui/CustomButton/CustomButton";

/* =====================
   OPTIMIZED ANIMATIONS
   ===================== */

const float = keyframes`
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(22px); }
  to { opacity: 1; transform: translateY(0); }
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

const wave = keyframes`
  0% { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
`;

const pulse = keyframes`
  0%,100% { transform: scale(1); }
  50% { transform: scale(1.08); }
`;
// const cardPop = keyframes`
//   from {
//     opacity: 0;
//     transform: translateY(20px) scale(0.97);
//   }
//   to {
//     opacity: 1;
//     transform: translateY(0) scale(1);
//   }
// `;
const popIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(25px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;
const shake = keyframes`
  0% { transform: translateX(0); }
  25% { transform: translateX(-3px); }
  50% { transform: translateX(0); }
  75% { transform: translateX(3px); }
  100% { transform: translateX(0); }
`;

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

/* =====================
   STYLED COMPONENTS
   ===================== */

const SectionWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  background: "linear-gradient(135deg, #043CC7, #001A4F, #000)",
  backgroundSize: "180% 180%",
  padding: "90px 0",
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  minHeight: "100vh",
  [theme.breakpoints.down("md")]: { padding: "60px 0", minHeight: "auto" },
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: `
      radial-gradient(circle at 20% 20%, rgba(255,136,0,.10) 0%, transparent 40%),
      radial-gradient(circle at 80% 80%, rgba(255,136,0,.06) 0%, transparent 40%)
    `,
    zIndex: 1,
    pointerEvents: "none",
  },
}));

const FloatingElement = styled(Box)(({ size = 100, delay = 0 }) => ({
  position: "absolute",
  width: size,
  height: size,
  borderRadius: "50%",
  background: "rgba(255,255,255,0.05)",
  animation: `${float} 10s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  filter: "blur(10px)",
  willChange: "transform",
  zIndex: 1,
  pointerEvents: "none",
}));

const GlowingOrb = styled(Box)(({ theme }) => ({
  position: "absolute",
  width: 260,
  height: 260,
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(255,136,0,0.12), transparent 70%)",
  top: "35%",
  right: "12%",
  filter: "blur(35px)",
  animation: `${pulse} 6s ease-in-out infinite`,
  willChange: "transform",
  zIndex: 1,
  pointerEvents: "none",
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
  position: "relative",
  zIndex: 3,
  maxWidth: "1200px",
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 800,
  fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
  lineHeight: 1.1,
  color: "#fff",
  textAlign: "center",
  letterSpacing: "-0.02em",
  marginBottom: "60px",
  animation: `${fadeInLeft} 1s ease-out`,
  textShadow: "0 4px 20px rgba(0,0,0,0.3)",

  [theme.breakpoints.down("md")]: {
    fontSize: "clamp(1.9rem, 4.5vw, 3rem)",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(1.5rem, 6vw, 2.5rem)",
  },
  [theme.breakpoints.down(400)]: {
    fontSize: "clamp(1.3rem, 6vw, 2rem)",
    marginBottom: "25px",
  },
}));
const HighlightBox = styled(Box)(({ theme }) => ({
  display: "inline-block",
  padding: "8px 20px",
  fontWeight: 800,
  borderRadius: "16px",
  fontSize: "inherit",
  background: "linear-gradient(45deg, #F80, #FFB84D)",
  color: "#fff",
  boxShadow: "0 6px 20px rgba(255, 136, 0, 0.35)",
  position: "relative",
  animation: `${shake} 2s ease-in-out infinite`,
  [theme.breakpoints.down("md")]: {
    padding: "6px 16px",
    borderRadius: "12px",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "5px 14px",
    borderRadius: "10px",
  },

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
    borderRadius: "16px",
    animation: `${shimmer} 3s ease-in-out infinite`,
  },
}));

const PainCard = styled(Card)(({ delay = 0 }) => ({
  background: "rgba(255,255,255,0.06)",
  borderRadius: 22,
  border: "1px solid rgba(255,255,255,0.15)",
  backdropFilter: "blur(16px)",

  boxShadow: "0 10px 30px rgba(0,0,0,0.20)",
  padding: "22px",
  textAlign: "center",

  // 👉 SET YOUR CARD HEIGHT HERE
  minHeight: "320px", // change this to 280px / 300px / etc.
  height: "auto",

  position: "relative",
  cursor: "pointer",
  overflow: "hidden",

  animation: `${popIn} .7s ease-out ${delay}s both`,
  willChange: "transform, opacity",

  transition: "transform .3s ease, box-shadow .3s ease, border .3s ease",

  // ⭐ TOP LINE — FIXED (no height jump)
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,

    height: "4px", // always fixed → no layout shift
    background: "linear-gradient(90deg, #ff4d4d, #ff7b7b)",

    transform: "scaleX(0)",
    transformOrigin: "left",
    transition: "transform .35s ease",

    pointerEvents: "none",
    zIndex: 3,
  },

  // ⭐ SHIMMER EFFECT (unchanged)
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(90deg, transparent, rgba(255,136,0,0.15), transparent)",
    left: "-100%",
    transition: "left .55s ease",
  },

  // ⭐ HOVER STATES
  "&:hover": {
    transform: "translateY(-12px) scale(1.03)",
    boxShadow: "0 20px 50px rgba(255,0,0,0.25)",
    borderColor: "rgba(255, 100, 100, 0.5)",

    "&::after": {
      transform: "scaleX(1)", // highlight line animates without expanding height
    },

    "&::before": {
      left: "100%",
    },

    "& .pain-icon": {
      transform: "scale(1.15)",
      animation: `${shake} .6s ease-in-out infinite`,
      willChange: "transform",
    },
  },
}));

const StyledAvatar = styled(Avatar)(() => ({
  width: 90,
  height: 90,
  background: "linear-gradient(45deg,#F80,#FFB84D)",
  color: "#fff",
  fontSize: "2rem",
  fontWeight: 700,
  animation: `${pulse} 5s ease-in-out infinite`,
  willChange: "transform",
}));

const CTACard = styled(Card)(() => ({
  background: "rgba(255,255,255,0.12)",
  padding: "32px",
  borderRadius: 28,
  backdropFilter: "blur(16px)",
  animation: `${fadeInUp} .8s ease-out .3s both`,
}));

/* =====================
   MAIN COMPONENT
   ===================== */

const StunningComparisonSection = () => {
  const [leadFormOpen, setLeadFormOpen] = useState(false);

  const painPoints = [
    {
      icon: "😵‍💫",
      title: "Full Time Employee",
      description: "$40k+/year salary",
    },
    { icon: "😰", title: "Webmaster Fees", description: "Minimum $100/link" },
    {
      icon: "😮",
      title: "Staff Training",
      description: "Wasted time & money!",
    },
    {
      icon: "😓",
      title: "No Guarantee",
      description: "You may not get results",
    },
  ];

  return (
    <SectionWrapper>
      <FloatingElement size={110} delay={0} sx={{ top: "12%", left: "6%" }} />
      <FloatingElement
        size={80}
        delay={4}
        sx={{ bottom: "14%", right: "6%" }}
      />
      <GlowingOrb />

      <ContentWrapper maxWidth="lg">
        <MainTitle variant="h2">
          Don't even <HighlightBox component="span">think </HighlightBox> <br />{" "}
          about building links in-house
        </MainTitle>

        {/* Pain Points */}
        <Grid container spacing={5} sx={{ mb: 10 }}>
          {painPoints.map((p, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <PainCard delay={i * 0.1}>
                <Typography sx={{ fontSize: "3rem", pb: 9 }}>
                  {p.icon}
                </Typography>
                <Typography
                  sx={{
                    color: "#ff8e05ff",
                    fontWeight: 700,
                    mb: 1.5,
                    fontSize: 22,
                  }}
                >
                  {p.title}
                </Typography>
                <Typography
                  sx={{ color: "rgba(255,255,255,0.9)", fontSize: 13 }}
                >
                  {p.description}
                </Typography>
              </PainCard>
            </Grid>
          ))}
        </Grid>

        {/* CTA */}
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <CTACard sx={{ maxWidth: 600 }}>
            <Box
              sx={{
                display: "flex",
                gap: 3,
                flexDirection: { xs: "column", sm: "row" },
                alignItems: "center",
              }}
            >
              <StyledAvatar>🚀</StyledAvatar>

              <Box>
                <Typography
                  sx={{
                    color: "#fff",
                    fontSize: "1.7rem",
                    fontWeight: 700,
                    mb: 1.5,
                    textShadow: "0 2px 6px rgba(0,0,0,0.3)",
                  }}
                >
                  Ready to get started?
                </Typography>

                <Typography
                  sx={{
                    color: "rgba(255,255,255,0.9)",
                    mb: 3,
                    lineHeight: 1.6,
                  }}
                >
                  Skip the headaches and let our experts handle your link
                  building.
                </Typography>

                <StyledButton
                  variant="primary"
                  onClick={() => setLeadFormOpen(true)}
                >
                  <Icon icon="mdi:email" /> Get In Touch
                </StyledButton>
              </Box>
            </Box>
          </CTACard>
        </Box>
      </ContentWrapper>

      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
    </SectionWrapper>
  );
};

export default StunningComparisonSection;
