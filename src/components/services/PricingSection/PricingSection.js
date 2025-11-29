/*  
========================================================
   RESPONSIVE + OPTIMIZED VERSION OF StunningPricing
========================================================
*/

import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Chip,
  useMediaQuery,
} from "@mui/material";
import { styled, keyframes, useTheme } from "@mui/material/styles";
import { Icon } from "@iconify/react";
import { LeadForm } from "../../common/LeadForm";

/* -------------------- ANIMATIONS -------------------- */

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(26px); }
  to { opacity: 1; transform: translateY(0); }
`;

/* ----------------------------------------------------
   RESPONSIVE WRAPPER
---------------------------------------------------- */
const PricingSection = styled(Box)(({ theme }) => ({
  position: "relative",
  paddingTop: "120px",
  paddingBottom: "120px",
  background: "linear-gradient(-45deg, #020617, #020617)",
  backgroundSize: "350% 350%",
  animation: `${gradientShift} 26s ease infinite`,
  overflow: "hidden",
  boxShadow: "0 26px 60px rgba(0,0,0,0.65)",

  /* Removed fixed height → automatic / fully responsive */
  minHeight: "100vh",

  /* Overlay */
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "url('/textures/grain.png'), radial-gradient(circle at 20% 0%, rgba(148,163,184,0.16), transparent 60%)",
    opacity: 0.32,
    pointerEvents: "none",
    zIndex: 1,
  },

  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(circle at center, transparent 58%, rgba(0,0,0,0.65) 100%)",
    pointerEvents: "none",
    zIndex: 1,
  },

  [theme.breakpoints.down("lg")]: {
    paddingTop: 110,
    paddingBottom: 110,
  },
  [theme.breakpoints.down("md")]: {
    paddingTop: 90,
    paddingBottom: 90,
  },
  [theme.breakpoints.down("sm")]: {
    paddingTop: 70,
    paddingBottom: 80,
  },
}));

const FloatingOrb = styled(Box)(({ delay = 0, size = 80, theme }) => ({
  position: "absolute",
  width: size,
  height: size,
  borderRadius: "50%",
  background:
    "radial-gradient(circle, rgba(56,189,248,0.28), rgba(15,23,42,0.05))",
  filter: "blur(2px)",
  opacity: 0.65,
  pointerEvents: "none",
  zIndex: 0,
  animation: `${float} 10s ease-in-out infinite`,
  animationDelay: `${delay}s`,

  /* Disable floating animation on mobile for performance */
  [theme.breakpoints.down("sm")]: {
    animation: "none",
    transform: "translateY(0px)",
    opacity: 0.4,
  },
}));

/* ----------------------------------------------------
   HEADINGS 
---------------------------------------------------- */

const MainTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', sans-serif",
  fontWeight: 900,
  fontSize: "clamp(2.3rem, 4vw, 3.6rem)",
  textAlign: "center",
  color: "#f9fafb",
  lineHeight: 1.1,
  textShadow: "0 10px 28px rgba(0,0,0,0.75)",
}));

const SubTitle = styled(Typography)(({ theme }) => ({
  fontSize: "clamp(0.98rem, 1.8vw, 1.14rem)",
  color: "rgba(148,163,184,0.9)",
  maxWidth: 620,
  margin: "14px auto 0",
  textAlign: "center",
  lineHeight: 1.65,
}));

/* ----------------------------------------------------
   PRICING CARD (responsive + performant)
---------------------------------------------------- */

const PricingCard = styled(Paper, {
  shouldForwardProp: (prop) => prop !== "isHighlight" && prop !== "isHovered",
})(({ theme, isHighlight, isHovered }) => ({
  background: isHighlight
    ? "linear-gradient(185deg, #0f172a, #1e293b)"
    : "rgba(15,23,42,0.92)",
  backdropFilter: "blur(22px)",

  borderRadius: 22,
  padding: theme.spacing(3.8),
  border: isHighlight
    ? "1px solid rgba(251,191,36,0.9)"
    : "1px solid rgba(51,65,85,0.65)",

  position: "relative",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  overflow: "hidden",

  /* Smooth hover */
  transform: isHovered ? "translateY(-8px)" : "translateY(0)",
  transition:
    "transform .3s ease, box-shadow .3s ease, border-color .3s ease, background .3s ease",

  /* Hover shadows */
  boxShadow: isHovered
    ? "0 22px 60px rgba(0,0,0,0.6)"
    : "0 18px 40px rgba(0,0,0,0.35)",

  /* Disable hover movement on mobile */
  [theme.breakpoints.down("sm")]: {
    transform: "none",
    boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
  },
}));

/* ----------------------------------------------------
   AMENDMENTS BOX (Responsive)
---------------------------------------------------- */

const AmendmentsBox = styled(Box)(({ theme }) => ({
  marginTop: "16px",
  padding: "20px 24px",
  borderRadius: "16px",

  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.14)",
  backdropFilter: "blur(14px)",

  [theme.breakpoints.down("sm")]: {
    padding: "16px 18px",
  },
}));

/* ----------------------------------------------------
   BUTTON 
---------------------------------------------------- */

const StyledButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(45deg, #f97316, #fbbf24)",
  color: "#0f172a",
  borderRadius: 999,
  fontWeight: 700,
  padding: "10px 20px",
  fontSize: "0.95rem",
  textTransform: "none",
  "&:hover": {
    background: "linear-gradient(45deg, #fbbf24, #f97316)",
  },
}));

/* ----------------------------------------------------
   DATA
---------------------------------------------------- */
const plans = [
  {
    name: "Starter",
    price: 1499,
    period: "mo",
    description: "Perfect for businesses starting their link building journey.",
    button: "Get started",
    highlight: false,
    amendments: [
      "1 Minor Amendment Included",
      "Anchor Text Adjustment (1 time)",
      "Placement Edit Within 5 Days",
    ],
    features: [
      "10 Links Quantity",
      "DR Range: 30–40+",
      "Organic Traffic: 1K above",
      "Link Type: Do-Follow",
      "One link per domain",
      "SaaS & Marketing Industries",
      "Priority Email Support",
      "24*7 Custom Tracking Sheet",
      "Pre Payments Required",
    ],
    icon: "mdi:rocket-launch",
  },
  {
    name: "Standard",
    price: 2799,
    period: "mo",
    description:
      "Ideal for growing companies looking to scale their SEO efforts.",
    button: "Get started",
    highlight: true,
    badge: "Popular",
    amendments: [
      "2 Amendments Included",
      "Anchor Text Change Anytime Before Live",
      "Free Replacement If Link Removed (30 Days)",
    ],
    features: [
      "20 Links Quantity",
      "DR Range: 40–50+",
      "Organic Traffic: 2K above",
      "Link Type: Do-Follow",
      "One link per domain",
      "SaaS & Marketing Industries",
      "Dedicated Manager Support",
      "24*7 Custom Tracking Sheet",
      "Pre Payments Required",
    ],
    icon: "mdi:star",
  },
  {
    name: "Advanced",
    price: 2999,
    period: "mo",
    description:
      "Premium solution for enterprises with advanced link building needs.",
    button: "Get started",
    highlight: false,
    amendments: [
      "Unlimited Minor Amendments",
      "Full Anchor Text Flexibility",
      "Free Replacement Guarantee (45 Days)",
    ],
    features: [
      "30 Links Quantity",
      "DR Range: 60+ (incl. niche edits)",
      "Organic Traffic: 5K above",
      "Link Type: Do-Follow",
      "One link per domain",
      "SaaS & Marketing Industries",
      "Manager + Slack/Call Support",
      "24*7 Custom Tracking Sheet",
      "Pre Payments Required",
    ],
    icon: "mdi:trending-up",
  },
];

/* ====================================================================
                        MAIN COMPONENT
===================================================================== */

const StunningPricing = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [leadFormOpen, setLeadFormOpen] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <PricingSection>
      {/* Responsive floating orbs */}
      <FloatingOrb size={160} delay={0} sx={{ top: "8%", left: "4%" }} />
      <FloatingOrb size={120} delay={2} sx={{ bottom: "8%", right: "8%" }} />
      <FloatingOrb size={90} delay={4} sx={{ top: "50%", left: "18%" }} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 3 }}>
        {/* HEADER */}
        <Box sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            sx={{
              color: "rgba(148,163,184,0.65)",
              letterSpacing: "0.22em",
              fontSize: "0.78rem",
              fontWeight: 700,
              mb: 1,
            }}
          >
            PRICING PLANS
          </Typography>

          <MainTitle>
            Choose Your <span style={{ color: "#facc15" }}>Growth</span> Tier
          </MainTitle>

          <SubTitle>
            Transparent, performance-focused plans for teams who care about
            sustainable SEO.
          </SubTitle>
        </Box>

        {/* RESPONSIVE GRID */}
        <Grid container spacing={{ xs: 3, sm: 3, md: 4 }} alignItems="stretch">
          {plans.map((plan, idx) => (
            <Grid item xs={12} sm={6} md={4} key={plan.name}>
              <PricingCard
                isHighlight={plan.highlight}
                isHovered={hoveredCard === idx}
                onMouseEnter={() => !isMobile && setHoveredCard(idx)}
                onMouseLeave={() => !isMobile && setHoveredCard(null)}
              >
                {/* Card Content */}
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Icon
                    icon={plan.icon}
                    width={22}
                    style={{
                      marginRight: 8,
                      color: plan.highlight ? "#facc15" : "#f97316",
                    }}
                  />
                  <Typography sx={{ fontWeight: 700, color: "#fff" }}>
                    {plan.name}
                  </Typography>
                  {plan.badge && (
                    <Chip
                      label={plan.badge}
                      size="small"
                      sx={{
                        ml: 1,
                        background: "linear-gradient(45deg,#facc15,#f97316)",
                        color: "#111",
                        fontWeight: 700,
                      }}
                    />
                  )}
                </Box>

                {/* Price */}
                <Typography
                  variant="h3"
                  sx={{ color: "#fff", fontWeight: 800, mt: 1 }}
                >
                  ${plan.price}
                  <span
                    style={{
                      color: "rgba(148,163,184,0.9)",
                      fontSize: "16px",
                      marginLeft: 6,
                    }}
                  >
                    /{plan.period}
                  </span>
                </Typography>

                <Typography
                  sx={{ color: "rgba(148,163,184,0.9)", mt: 1, mb: 2 }}
                >
                  {plan.description}
                </Typography>

                <StyledButton
                  fullWidth
                  onClick={() => setLeadFormOpen(true)}
                  sx={{ mb: 3 }}
                >
                  {plan.button}
                </StyledButton>

                {/* Features */}
                <Box>
                  {plan.features.map((feature, i) => (
                    <Typography
                      key={i}
                      sx={{
                        color: "rgba(200,200,200,0.9)",
                        fontSize: "0.92rem",
                        mb: 1,
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <span style={{ color: "#f97316", fontSize: "1.2rem" }}>
                        •
                      </span>
                      {feature}
                    </Typography>
                  ))}
                </Box>

                {/* Amendments OUTSIDE card */}
                <AmendmentsBox>
                  <Typography
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      fontWeight: 700,
                      fontSize: "1.05rem",
                      mb: 1.5,
                      color: "#fff",
                    }}
                  >
                    <Icon
                      icon="mdi:shield-check"
                      width={22}
                      color="#FFB84D"
                      style={{ marginRight: 10 }}
                    />
                    Amendments Included
                  </Typography>

                  {plan.amendments.map((item, i) => (
                    <Typography
                      key={i}
                      sx={{
                        color: "rgba(255,255,255,0.9)",
                        fontSize: "0.88rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: "#f97316",
                        }}
                      />
                      {item}
                    </Typography>
                  ))}
                </AmendmentsBox>
              </PricingCard>
            </Grid>
          ))}
        </Grid>
      </Container>

      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
    </PricingSection>
  );
};

export default StunningPricing;
