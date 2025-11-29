import React, { useState } from "react";
import { styled, keyframes } from "@mui/material/styles";
import { Box, Container, Typography, Grid } from "@mui/material";
import { Icon } from "@iconify/react";
import { LeadForm } from "../../common/LeadForm";
import { CalendlyPopup } from "../../common/CalendlyPopup";
import StyledButton from "@/components/ui/CustomButton/CustomButton";

/* -------------------------------------------------------------
   ANIMATIONS
------------------------------------------------------------- */

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const fadeInUp = keyframes`
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-14px); }
`;

/* -------------------------------------------------------------
   HERO WRAPPER (Matches Blog Hero)
------------------------------------------------------------- */

const HeroSection = styled(Box)(({ theme }) => ({
  position: "relative",
  paddingTop: "135px",
  paddingBottom: "160px",
  overflow: "hidden",
  background: "linear-gradient(180deg, #0A0F1F 0%, #020617 100%)",
  borderBottomLeftRadius: "90px",
  borderBottomRightRadius: "90px",
  boxShadow: "0 25px 60px rgba(0,0,0,0.5)",

  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "url('/textures/grain.png'), radial-gradient(circle at 50% 0%, rgba(255,255,255,0.06), transparent 55%)",
    opacity: 0.22,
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
    paddingBottom: "100px",
    borderBottomLeftRadius: "40px",
    borderBottomRightRadius: "40px",
  },
}));

/* Floating Bg Blobs */
const Blob = styled(Box)(({ size = 320, top, left, opacity = 0.25 }) => ({
  position: "absolute",
  width: size,
  height: size,
  borderRadius: "50%",
  background:
    "linear-gradient(45deg, rgba(59,130,246,0.25), rgba(168,85,247,0.25))",
  filter: "blur(60px)",
  opacity,
  top,
  left,
  animation: `${float} 10s ease-in-out infinite`,
}));

/* -------------------------------------------------------------
   TEXT STYLING
------------------------------------------------------------- */

const HeroTitle = styled(Typography)(({ theme }) => ({
  fontSize: "clamp(2.5rem, 6vw, 4rem)",
  fontWeight: 900,
  color: "#fff",
  letterSpacing: "-0.03em",
  lineHeight: 1.05,
  marginBottom: "20px",
  animation: `${fadeInUp} 0.7s ease-out`,

  "& .highlight": {
    background: "linear-gradient(45deg, #fb923c, #facc15)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
}));

const SubText = styled(Typography)(({ theme }) => ({
  color: "rgba(203,213,225,0.96)",
  fontSize: "clamp(1rem, 1.6vw, 1.2rem)",
  lineHeight: 1.7,
  maxWidth: 520,
  animation: `${fadeInUp} 0.8s ease-out`,
}));

/* Feature Pills */
const FeaturePill = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: 12,
  background: "rgba(255,255,255,0.08)",
  borderRadius: 12,
  padding: "10px 16px",
  backdropFilter: "blur(8px)",
  color: "#fff",
  fontWeight: 500,
  fontSize: "0.95rem",
}));

/* -------------------------------------------------------------
   FINAL HERO COMPONENT
------------------------------------------------------------- */

const StunningHero = () => {
  const [leadFormOpen, setLeadFormOpen] = useState(false);
  const [calendlyOpen, setCalendlyOpen] = useState(false);

  return (
    <HeroSection>
      {/* Soft Blobs Behind */}
      <Blob size={360} top="5%" left="-10%" opacity={0.27} />
      <Blob size={300} top="60%" left="80%" opacity={0.22} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 3 }}>
        <Grid
          container
          spacing={6}
          alignItems="center"
          sx={{ animation: `${fadeInUp} 0.9s ease-out` }}
        >
          {/* LEFT CONTENT */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="overline"
              sx={{
                color: "rgba(148,163,184,0.9)",
                letterSpacing: "0.25em",
                fontWeight: 600,
                fontSize: "0.78rem",
              }}
            >
              PREMIUM SEO PARTNER
            </Typography>

            <HeroTitle>
              We Help a <span className="highlight">Brand</span> Become The{" "}
              <span className="highlight">Brand</span>
            </HeroTitle>

            <SubText>
              We help SaaS brands drive revenue from organic search 10x faster
              than hiring in-house. No recruiting, no micromanagement — just
              growth.
            </SubText>

            <Box sx={{ mt: 4 }}>
              <StyledButton
                variant="primary"
                onClick={() => setCalendlyOpen(true)}
              >
                <Icon icon="mdi:calendar-check" width={20} height={20} />
                Book Discovery Call
              </StyledButton>
            </Box>

            {/* Pills */}
            <Box
              sx={{ mt: 5, display: "flex", flexDirection: "column", gap: 2 }}
            >
              <FeaturePill>
                <Icon icon="mdi:shield-check" width={22} height={22} />
                100% White Hat SEO
              </FeaturePill>

              <FeaturePill>
                <Icon icon="mdi:trending-up" width={22} height={22} />
                Proven 340% Average Organic Growth
              </FeaturePill>

              <FeaturePill>
                <Icon icon="mdi:handshake" width={22} height={22} />
                Genuine Outreach — No Spam
              </FeaturePill>
            </Box>
          </Grid>

          {/* RIGHT IMAGE */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              minHeight: { xs: 260, md: 420 },
            }}
          >
            <Box
              sx={{
                width: "100%",
                maxWidth: 520,
                bottom: "-25px",
                position: "relative",
              }}
            >
              <img
                src="/service.svg"
                alt="Hero Illustration"
                style={{
                  width: "100%",
                  height: "auto",
                  filter: "drop-shadow(0px 12px 35px rgba(0,0,0,0.45))",
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Modals */}
      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
      <CalendlyPopup
        open={calendlyOpen}
        onClose={() => setCalendlyOpen(false)}
      />
    </HeroSection>
  );
};

export default StunningHero;
