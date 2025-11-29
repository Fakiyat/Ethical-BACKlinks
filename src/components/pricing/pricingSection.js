import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Chip,
  Paper,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { Icon } from "@iconify/react";
import { LeadForm } from "../common/LeadForm";

/* ------------------------------------------------------------------
   THEME — MATCHES YOUR DARK BLUE HERO/BLOG PAGE
------------------------------------------------------------------ */
const colors = {
  bgGradient: "linear-gradient(180deg, #0A0F1F 0%, #111827 100%)",
  card: "#0F172A",
  border: "#1E293B",
  textMain: "#F1F5F9",
  textSub: "#94A3B8",
  accent: "#3B82F6", // BLUE
  accentSoft: "#60A5FA",
  highlight: "linear-gradient(180deg, #1E3A8A 0%, #312E81 100%)",
};

/* ------------------------------------------------------------------
   SCROLL FADE-IN ANIMATION
------------------------------------------------------------------ */
const fadeInUpStyle = {
  opacity: 0,
  transform: "translateY(30px)",
  transition: "all 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
};

const visibleStyle = {
  opacity: 1,
  transform: "translateY(0px)",
};

/* ------------------------------------------------------------------
   PAGE WRAPPER
------------------------------------------------------------------ */
const PricingWrapper = styled(Box)(({ theme }) => ({
  background: colors.bgGradient,
  paddingTop: "80px",
  paddingBottom: "110px",
  minHeight: "100vh",
}));

/* ------------------------------------------------------------------
   BILLING TOGGLE SWITCH
------------------------------------------------------------------ */
const BillingToggle = styled(Box)(({ theme }) => ({
  background: colors.card,
  border: `1px solid ${colors.border}`,
  borderRadius: "40px",
  padding: "6px",
  width: "330px",
  margin: "40px auto 70px",
  display: "flex",
  justifyContent: "space-between",
}));

const ToggleButton = styled("button")(({ active }) => ({
  flex: 1,
  borderRadius: "30px",
  padding: "12px 0",
  fontWeight: 600,
  fontSize: "0.95rem",
  background: active ? colors.accent : "transparent",
  color: active ? "#fff" : colors.textSub,
  border: "none",
  cursor: "pointer",
  transition: "0.25s",
}));

/* ------------------------------------------------------------------
   PRICING CARDS
------------------------------------------------------------------ */
const PricingCard = styled(Paper)(({ highlight }) => ({
  background: highlight ? colors.highlight : colors.card,
  borderRadius: "20px",
  padding: "32px",
  border: `1px solid ${colors.border}`,
  boxShadow: highlight
    ? "0 10px 35px rgba(59,130,246,0.35)"
    : "0 10px 25px rgba(0,0,0,0.25)",

  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between", // ⬅️ ensures same height
  height: "100%", // ⬅️ cards fill column
  minHeight: "520px", // ⬅️ unified baseline height

  color: colors.textMain,
  position: "relative",
  transition: "transform 0.35s ease, box-shadow 0.35s",

  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
  },
}));

/* ------------------------------------------------------------------
   CTA BUTTON
------------------------------------------------------------------ */
const CTAButton = styled(Button)(({ theme }) => ({
  background: colors.accent,
  color: "#fff",
  borderRadius: "10px",
  padding: "12px",
  marginTop: "20px",
  fontWeight: 700,
  textTransform: "none",
  "&:hover": {
    background: colors.accentSoft,
  },
}));

/* ------------------------------------------------------------------
   PLAN DATA
------------------------------------------------------------------ */
const plans = [
  {
    name: "Starter",
    price: 1499,
    description: "Perfect for businesses starting their link building journey.",
    features: [
      "10 Links Quantity",
      "DR Range: 30–40+",
      "Organic Traffic: 1K above",
      "Do-Follow Links",
      "One link per domain",
      "SaaS & Marketing Industries",
      "Priority Email Support",
      "24×7 Tracking Sheet",
    ],
  },
  {
    name: "Standard",
    price: 2799,
    description: "Scale your SEO efforts with reliable monthly links.",
    highlight: true,
    features: [
      "20 Links Quantity",
      "DR Range: 40–50+",
      "Organic Traffic: 2K above",
      "Do-Follow Links",
      "One link per domain",
      "Dedicated Manager",
      "Slack Support",
      "24/7 Reporting",
    ],
  },
  {
    name: "Advanced",
    price: 2999,
    description: "Premium solution for aggressive SEO growth.",
    features: [
      "30 Links Quantity",
      "DR 60+ (incl. niche edits)",
      "Organic Traffic: 5K above",
      "Do-Follow Links",
      "Slack / Call Support",
      "Full Transparency Report",
    ],
  },
];

/* ------------------------------------------------------------------
   MAIN COMPONENT
------------------------------------------------------------------ */
const StunningPricing = () => {
  const [billing, setBilling] = useState("monthly");
  const [leadFormOpen, setLeadFormOpen] = useState(false);

  const cardRefs = useRef([]);

  /* --------------------------------------------------------
     SCROLL ANIMATION (IntersectionObserver)
  -------------------------------------------------------- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";
          }
        });
      },
      { threshold: 0.25 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <PricingWrapper>
      <Container maxWidth="lg">
        {/* Title */}
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontWeight: 800,
            color: "#fff",
            mb: 2,
          }}
        >
          Pricing Plans
        </Typography>

        <Typography
          align="center"
          sx={{
            color: colors.textSub,
            maxWidth: "520px",
            margin: "0 auto",
            fontSize: "1.08rem",
          }}
        >
          Choose the perfect plan to accelerate your SEO growth.
        </Typography>

        {/* Billing Toggle */}
        <BillingToggle>
          <ToggleButton
            active={billing === "monthly"}
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </ToggleButton>
          <ToggleButton
            active={billing === "quarterly"}
            onClick={() => setBilling("quarterly")}
          >
            Quarterly (save 10%)
          </ToggleButton>
        </BillingToggle>

        {/* Pricing Cards */}
        <Grid container spacing={4}>
          {plans.map((plan, idx) => (
            <Grid item xs={12} md={4} key={plan.name}>
              <PricingCard
                highlight={plan.highlight}
                ref={(el) => (cardRefs.current[idx] = el)}
                style={fadeInUpStyle}
              >
                <Chip
                  label={plan.name}
                  sx={{
                    background: plan.highlight
                      ? colors.accent
                      : "rgba(255,255,255,0.08)",
                    color: plan.highlight ? "#fff" : colors.textMain,
                    fontWeight: 700,
                    mb: 2,
                  }}
                />

                <Typography
                  sx={{ fontSize: "2.4rem", fontWeight: 800, color: "#fff" }}
                >
                  $
                  {billing === "monthly"
                    ? plan.price
                    : Math.round(plan.price * 0.9)}
                  <Typography
                    component="span"
                    sx={{ fontSize: "1rem", ml: 1, color: colors.textSub }}
                  >
                    /mo
                  </Typography>
                </Typography>

                <Typography sx={{ color: colors.textSub, mt: 1 }}>
                  {plan.description}
                </Typography>

                <Box sx={{ flexGrow: 1, mt: 3, mb: 3 }}>
                  {plan.features.map((f, i) => (
                    <Typography
                      key={i}
                      sx={{
                        color: colors.textMain,
                        display: "flex",
                        alignItems: "center",
                        mb: 1,
                      }}
                    >
                      <Icon
                        icon="mdi:check-bold"
                        width={20}
                        height={20}
                        color={colors.accent}
                        style={{ marginRight: 8 }}
                      />
                      {f}
                    </Typography>
                  ))}
                </Box>

                <CTAButton onClick={() => setLeadFormOpen(true)}>
                  Get Started
                </CTAButton>
              </PricingCard>
            </Grid>
          ))}
        </Grid>

        {/* Modal */}
        <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
      </Container>
    </PricingWrapper>
  );
};

export default StunningPricing;
