import React from "react";
import { styled, keyframes } from "@mui/material/styles";
import { Box, Container, Typography } from "@mui/material";

/* ------------------------------ Animations ------------------------------ */
const fadeSlideUp = keyframes`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%,100% { transform: translateY(0px); }
  50% { transform: translateY(-14px); }
`;

const slowGlowPulse = keyframes`
  0%,100% { opacity: .4; transform: scale(1); }
  50% { opacity: .75; transform: scale(1.12); }
`;

/* ------------------------------ Main Wrapper ------------------------------ */
const PricingHeroWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  height: "780px",
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#020617",

  [theme.breakpoints.down("lg")]: {
    height: "720px",
  },
  [theme.breakpoints.down("md")]: {
    height: "680px",
    paddingTop: "40px",
    paddingBottom: "40px",
  },
  [theme.breakpoints.down("sm")]: {
    height: "auto",
    paddingTop: "60px",
    paddingBottom: "90px",
  },

  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: "url('/textures/grain.png')",
    opacity: 0.12,
    mixBlendMode: "overlay",
    pointerEvents: "none",
    zIndex: 2,
  },

  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(circle at center, transparent 50%, rgba(0,0,0,0.55) 100%)",
    pointerEvents: "none",
    zIndex: 2,
  },
}));

/* ------------------------------ Blobs ------------------------------ */
const Blob = styled("div")(({ size, top, left, rgb, theme }) => ({
  position: "absolute",
  width: size,
  height: size,
  borderRadius: "50%",
  top,
  left,
  background: `radial-gradient(circle, rgba(${rgb},0.55) 0%, rgba(${rgb},0.08) 70%, transparent 100%)`,
  filter: "blur(55px)",
  animation: `${float} 9s ease-in-out infinite`,
  zIndex: 1,

  [theme.breakpoints.down("md")]: {
    width: size * 0.75,
    height: size * 0.75,
  },
  [theme.breakpoints.down("sm")]: {
    width: size * 0.55,
    height: size * 0.55,
  },
}));

/* ------------------------------ Glow Ring ------------------------------ */
const GlowRing = styled("div")(({ size, top, left, delay, theme }) => ({
  position: "absolute",
  width: size,
  height: size,
  borderRadius: "50%",
  top,
  left,
  background:
    "radial-gradient(circle, rgba(255,140,0,.35) 0%, rgba(255,140,0,0.05) 70%, transparent 100%)",
  animation: `${slowGlowPulse} 6s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  filter: "blur(30px)",
  opacity: 0.4,
  zIndex: 1,

  [theme.breakpoints.down("sm")]: {
    width: size * 0.6,
    height: size * 0.6,
  },
}));

/* ------------------------------ Wavy Lines ------------------------------ */
const WaveLine = styled("div")(({ top, opacity, delay }) => ({
  position: "absolute",
  width: "100%",
  height: "2px",
  top,
  background:
    "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
  opacity,
  animation: `${float} 7s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 1,
}));

/* ------------------------------ Heading ------------------------------ */
const HeroTitle = styled(Typography)(({ theme }) => ({
  fontSize: "clamp(2.2rem, 6vw, 4.4rem)",
  fontWeight: 900,
  lineHeight: 1.1,
  textAlign: "left",
  color: "#fff",
  animation: `${fadeSlideUp} 0.85s ease-out both`,

  "& .highlight": {
    background: "linear-gradient(45deg, #FF8A00, #FFB84D)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  [theme.breakpoints.down("sm")]: {
    textAlign: "center",
  },
}));

/* ------------------------------ Subtitle ------------------------------ */
const SubTitle = styled(Typography)(({ theme }) => ({
  color: "rgba(148,163,184,0.96)",
  fontSize: "clamp(1rem, 2.2vw, 1.3rem)",
  maxWidth: "540px",
  lineHeight: 1.6,
  marginTop: "22px",
  animation: `${fadeSlideUp} 0.9s ease-out both`,

  [theme.breakpoints.down("sm")]: {
    textAlign: "center",
    marginLeft: "auto",
    marginRight: "auto",
  },
}));

/* ------------------------------ Feature Tag ------------------------------ */
const FeatureTag = styled(Box)(({ theme }) => ({
  background: "rgba(255,255,255,0.09)",
  padding: "8px 14px",
  borderRadius: "14px",
  border: "1px solid rgba(255,255,255,0.12)",
  fontSize: ".9rem",
  fontWeight: 500,
  color: "rgba(255,255,255,0.92)",
  backdropFilter: "blur(10px)",

  [theme.breakpoints.down("sm")]: {
    fontSize: ".8rem",
    padding: "6px 10px",
  },
}));

/* ------------------------------ Main Component ------------------------------ */
export default function PricingHero() {
  return (
    <PricingHeroWrapper>
      <Blob size={420} rgb="255,120,0" top="-12%" left="-10%" />
      <Blob size={340} rgb="0,150,255" top="65%" left="72%" />

      <GlowRing size={300} top="8%" left="60%" delay={0} />
      <GlowRing size={240} top="65%" left="20%" delay={2} />

      <WaveLine top="24%" opacity={0.25} delay={0} />
      <WaveLine top="60%" opacity={0.22} delay={1.2} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 5 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.3fr 1fr" },
            gap: { xs: 6, md: 10 },
            alignItems: "center",
            textAlign: { xs: "center", md: "left" },
          }}
        >
          {/* LEFT TEXT */}
          <Box>
            <Typography
              variant="overline"
              sx={{
                color: "rgba(148,163,184,0.9)",
                letterSpacing: "0.25em",
                fontWeight: 600,
                fontSize: "0.78rem",
                animation: `${fadeSlideUp} 0.7s ease-out both`,
                textAlign: { xs: "center", md: "left" },
                display: "block",
              }}
            >
              PRICING PLANS
            </Typography>

            <HeroTitle>
              Choose Your <span className="highlight">Growth Plan</span>
            </HeroTitle>

            <SubTitle>
              Transparent pricing for every stage. No hidden fees, no contracts.
              Start building authority with ethical editorial backlinks.
            </SubTitle>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: { xs: "center", md: "flex-start" },
                gap: 2,
                mt: 4,
                animation: `${fadeSlideUp} 1s ease-out both`,
              }}
            >
              <FeatureTag>🚀 No Setup Fees</FeatureTag>
              <FeatureTag>📈 Cancel Anytime</FeatureTag>
              <FeatureTag>💯 Satisfaction Guaranteed</FeatureTag>
            </Box>
          </Box>

          {/* RIGHT IMAGE */}
          <Box
            sx={{
              animation: `${fadeSlideUp} 0.9s ease-out both`,
              width: "100%",
              maxWidth: { xs: "80%", sm: "70%", md: "100%" },
              margin: { xs: "0 auto", md: 0 },
            }}
          >
            <img
              src="/Pricing-logo.svg"
              alt="Pricing Illustration"
              style={{
                width: "100%",
                height: "auto",
                filter: "drop-shadow(0px 10px 25px rgba(0,0,0,0.35))",
              }}
            />
          </Box>
        </Box>
      </Container>
    </PricingHeroWrapper>
  );
}
