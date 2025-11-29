import React, { useState } from "react";
import { styled, keyframes } from "@mui/material/styles";
import { Box, Container, Typography } from "@mui/material";
import { Icon } from "@iconify/react";

import StyledButton from "@/components/ui/CustomButton/CustomButton";
import { LeadForm } from "@/components/common/LeadForm";
import { CalendlyPopup } from "@/components/common/CalendlyPopup";

/* -------------------- Animations -------------------- */

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulseGlow = keyframes`
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.05); }
`;

/* -------------------- Layout Wrappers -------------------- */

const SectionWrapper = styled(Box)(({ theme }) => ({
  padding: "120px 0",
  background: "linear-gradient(135deg, #0a0f1f, #091427)",
  position: "relative",
  overflow: "visible",
  [theme.breakpoints.down("md")]: {
    padding: "90px 0",
  },
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
  position: "relative",
  zIndex: 5,
}));

/* -------------------- CTA Main Card -------------------- */

const CTAWrapper = styled(Box)(({ theme }) => ({
  background: "linear-gradient(135deg, #0a0f1f, #091427)",
  padding: "60px 40px",
  borderRadius: "28px",
  textAlign: "center",
  boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
  border: "1px solid rgba(255,255,255,0.09)",
  position: "relative",
  overflow: "hidden",
  animation: `${fadeInUp} 0.9s ease-out both`,

  "&::before": {
    content: '""',
    position: "absolute",
    top: "-20%",
    left: "-10%",
    width: "380px",
    height: "380px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(255,136,0,0.18), transparent 70%)",
    filter: "blur(80px)",
    animation: `${pulseGlow} 8s ease-in-out infinite`,
  },

  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-15%",
    right: "-8%",
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(255,255,255,0.06), transparent 70%)",
    filter: "blur(60px)",
    animation: `${pulseGlow} 10s ease-in-out infinite`,
  },

  [theme.breakpoints.down("sm")]: {
    padding: "40px 22px",
    borderRadius: "22px",
  },
}));

/* -------------------- Typography -------------------- */

const MainHeading = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', sans-serif",
  fontWeight: 800,
  fontSize: "clamp(2rem, 6vw, 3rem)",
  color: "#fff",
  textAlign: "center",
  lineHeight: 1.2,
  marginBottom: "18px",

  "& .highlight": {
    background: "linear-gradient(45deg, #F80, #FFB84D)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
}));

const SubHeading = styled(Typography)(({ theme }) => ({
  color: "rgba(255,255,255,0.85)",
  fontSize: "clamp(1rem, 2.2vw, 1.25rem)",
  lineHeight: 1.6,
  maxWidth: "620px",
  margin: "0 auto",
  textAlign: "center",
  marginBottom: "32px",
}));

/* -------------------- CTA Section -------------------- */

const BottomBanner = () => {
  const [leadFormOpen, setLeadFormOpen] = useState(false);
  const [calendlyOpen, setCalendlyOpen] = useState(false);

  return (
    <SectionWrapper variant="light" sx={{ py: 10 }}>
      <ContentWrapper maxWidth="lg">
        <CTAWrapper>
          <MainHeading>
            Ready to <span className="highlight">Dominate</span> Search Ranking?
          </MainHeading>

          <SubHeading>
            Join 500+ growing businesses who trust us with their link building.
            Book a free discovery call and let's discuss your SEO goals.
          </SubHeading>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 2,
              flexWrap: "wrap",
              mt: 3,
            }}
          >
            <StyledButton
              onClick={() => setLeadFormOpen(true)}
              variant="primary"
              sx={{ minWidth: 200 }}
              startIcon={<Icon icon="mdi:email" width={20} height={20} />}
            >
              Get In Touch
            </StyledButton>

            <StyledButton
              variant="outline"
              onClick={() => setCalendlyOpen(true)}
              sx={{ minWidth: 200 }}
              startIcon={<Icon icon="mdi:calendar" width={20} height={20} />}
            >
              Book a Call
            </StyledButton>
          </Box>

          <Typography
            variant="body2"
            sx={{
              color: "rgba(255,255,255,0.55)",
              mt: 4,
              pt: 3,
              fontSize: "0.9rem",
              borderTop: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            🔒 No commitment • 📞 Free 30-minute consultation • 💯 100%
            confidential
          </Typography>
        </CTAWrapper>
      </ContentWrapper>

      {/* Popups */}
      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
      <CalendlyPopup
        open={calendlyOpen}
        onClose={() => setCalendlyOpen(false)}
      />
    </SectionWrapper>
  );
};

export default BottomBanner;
