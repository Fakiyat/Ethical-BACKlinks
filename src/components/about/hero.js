import React from "react";
import { styled, keyframes } from "@mui/material/styles";
import { Box, Container, Typography, Grid } from "@mui/material";

/* -------------------------------------------------------------
   ANIMATIONS
------------------------------------------------------------- */
const fadeInUp = keyframes`
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-14px); }
`;

/* -------------------------------------------------------------
   HERO WRAPPER (Same as Blog + Pricing + Case Studies)
------------------------------------------------------------- */
const HeroSection = styled(Box)(({ theme }) => ({
  position: "relative",
  paddingTop: "135px",
  paddingBottom: "160px",
  overflow: "hidden",
  background: "linear-gradient(180deg, #0A0F1F 0%, #020617 100%)",

  boxShadow: "0 25px 60px rgba(0,0,0,0.5)",

  // Grain texture + lighting
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "url('/textures/grain.png'), radial-gradient(circle at 50% 0%, rgba(255,255,255,0.06), transparent 55%)",
    opacity: 0.23,
    pointerEvents: "none",
    mixBlendMode: "overlay",
  },

  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(circle at center, transparent 55%, rgba(0,0,0,0.45) 90%)",
    pointerEvents: "none",
  },

  [theme.breakpoints.down("md")]: {
    paddingTop: "110px",
    paddingBottom: "140px",
    borderBottomLeftRadius: "60px",
    borderBottomRightRadius: "60px",
  },
  [theme.breakpoints.down("sm")]: {
    paddingTop: "90px",
    paddingBottom: "110px",
    borderBottomLeftRadius: "40px",
    borderBottomRightRadius: "40px",
  },
}));

/* -------------------------------------------------------------
   FLOATING BLOBS
------------------------------------------------------------- */
const SoftBlob = styled(Box)(({ size = 320, top, left, opacity = 0.25 }) => ({
  position: "absolute",
  width: size,
  height: size,
  borderRadius: "50%",
  background:
    "radial-gradient(circle, rgba(59,130,246,0.25), rgba(168,85,247,0.25))",
  filter: "blur(65px)",
  opacity,
  top,
  left,
  animation: `${float} 10s ease-in-out infinite`,
  pointerEvents: "none",
}));

/* -------------------------------------------------------------
   TYPOGRAPHY COMPONENTS
------------------------------------------------------------- */

const Title = styled(Typography)(({ theme }) => ({
  fontSize: "clamp(2.4rem, 6vw, 4rem)",
  fontWeight: 900,
  color: "#fff",
  letterSpacing: "-0.03em",
  lineHeight: 1.05,
  animation: `${fadeInUp} 0.7s ease-out`,
  marginBottom: "22px",
  textAlign: "center",

  "& .highlight": {
    background: "linear-gradient(45deg, #fb923c, #facc15)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    position: "relative",

    "&::after": {
      content: '""',
      position: "absolute",
      bottom: -6,
      left: 0,
      width: "100%",
      height: 3,

      borderRadius: 2,
    },
  },
}));

const SubText = styled(Typography)(({ theme }) => ({
  fontSize: "clamp(1rem, 1.6vw, 1.25rem)",
  color: "rgba(203,213,225,0.92)",
  lineHeight: 1.7,
  maxWidth: "700px",
  margin: "0 auto",
  animation: `${fadeInUp} 0.85s ease-out`,
  textAlign: "center",
}));

/* -------------------------------------------------------------
   ABOUT HERO V2
------------------------------------------------------------- */

const AboutHero = () => {
  return (
    <HeroSection>
      {/* Floating Blobs */}
      <SoftBlob size={380} top="6%" left="-12%" opacity={0.22} />
      <SoftBlob size={330} top="65%" left="70%" opacity={0.2} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 3 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.3fr 1fr" },
            gap: { xs: 6, md: 10 },
            alignItems: "center",
          }}
        >
          <Grid item xs={12} md={10} lg={9}>
            {/* OVERLINE */}
            <Typography
              variant="overline"
              sx={{
                color: "rgba(148,163,184,0.9)",
                letterSpacing: "0.25em",
                fontWeight: 600,
                fontSize: "0.78rem",
                display: "block",
                textAlign: "center",
                marginBottom: "14px",
                animation: `${fadeInUp} 0.55s ease-out`,
              }}
            >
              ABOUT OUR AGENCY
            </Typography>

            {/* TITLE */}
            <Title>
              More Than Just <span className="highlight">Backlinks — </span> We
              Build <span className="highlight">Ethical SEO</span> That Drives
              Results
            </Title>

            {/* SUBTEXT */}
            <SubText>
              We're not just another link building agency. We're your partner in
              long-term, search-driven growth. Our mission is simple—to help
              SaaS companies, digital brands, and ambitious founders grow their
              visibility through strategic, white-hat SEO.
            </SubText>
          </Grid>
          {/* RIGHT IMAGE OR VECTOR */}
          <Box>
            <img
              src="/About (2).svg"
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
    </HeroSection>
  );
};

export default AboutHero;
