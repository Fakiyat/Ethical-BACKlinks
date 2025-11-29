import React, { useState } from "react";
import { styled, keyframes } from "@mui/material/styles";
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

/* ------------------ Animations ------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const fadeUpSmall = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const floatParticle = keyframes`
  0% { transform: translateY(0px) rotate(0deg); opacity: 0.5; }
  50% { transform: translateY(-18px) rotate(6deg); opacity: 0.9; }
  100% { transform: translateY(0px) rotate(0deg); opacity: 0.5; }
`;

const pulseGlow = keyframes`
  0%,100% { opacity: .4; transform: scale(1); }
  50% { opacity: .9; transform: scale(1.08); }
`;

/* ------------------ Wrapper ------------------ */

const SectionWrapper = styled(Box)(({ theme }) => ({
  padding: "120px 0",
  background: "#05070D",
  position: "relative",
  overflow: "hidden",

  "&::before": {
    content: '""',
    position: "absolute",
    top: "-20%",
    left: "-10%",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(255,136,0,0.12), transparent 70%)",
    filter: "blur(70px)",
    animation: `${pulseGlow} 12s ease-in-out infinite`,
  },

  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-15%",
    right: "-5%",
    width: "460px",
    height: "460px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(5,74,218,0.12), transparent 70%)",
    filter: "blur(70px)",
    animation: `${pulseGlow} 10s ease-in-out infinite`,
  },
}));
const ContentWrapper = styled(Container)(({ theme }) => ({
  position: "relative",
  zIndex: 5,
  paddingTop: "20px",
  paddingBottom: "20px",

  [theme.breakpoints.down("md")]: {
    paddingLeft: "16px",
    paddingRight: "16px",
  },

  [theme.breakpoints.down("sm")]: {
    paddingLeft: "12px",
    paddingRight: "12px",
  },
}));

/* ------------------ Particle ------------------ */

const Particle = styled(Box)(({ size = 6, left = "50%", delay = 0 }) => ({
  position: "absolute",
  width: size,
  height: size,
  borderRadius: "50%",
  background: "linear-gradient(45deg, #F80, #FFB84D)",
  opacity: 0.25,
  left,
  top: "60%",
  animation: `${floatParticle} 6s ease-in-out ${delay}s infinite`,
  filter: "blur(1px)",
}));

/* ------------------ Spotlight Effect ------------------ */

const Spotlight = styled(Box)(({ x, y }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  pointerEvents: "none",
  background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(255,255,255,0.07), transparent 70%)`,
  zIndex: 2,
}));

/* ------------------ Headings ------------------ */

const MainHeading = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', sans-serif",
  fontWeight: 800,
  textAlign: "center",
  fontSize: "clamp(2.5rem, 6vw, 4rem)",
  color: "#fff",
  marginBottom: "40px",

  "& .highlight": {
    background: "linear-gradient(45deg, #F80, #FFB84D)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
}));

/* ------------------ FAQ Card ------------------ */

const FAQCard = styled(motion.div)(({ theme }) => ({
  background: "rgba(255,255,255,0.06)",
  backdropFilter: "blur(16px)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: "18px",
  overflow: "hidden",
  marginBottom: "18px",
  transition: "0.25s ease",

  "&:hover": {
    borderColor: "rgba(255,136,0,0.4)",
    background: "rgba(255,255,255,0.08)",
  },

  ".MuiAccordionSummary-root": { padding: "0 22px" },
  ".MuiAccordionDetails-root": { padding: "0 22px 20px 22px" },
}));

/* ------------------ Testimonials ------------------ */

const TestimonialCard = styled(motion.div)(({ theme }) => ({
  background: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.11)",
  borderRadius: "22px",
  padding: "36px",
  backdropFilter: "blur(22px)",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  transition: "0.3s ease",
  boxShadow: "0 25px 55px rgba(0,0,0,0.45)",

  "&:hover": {
    transform: "translateY(-12px)",
    boxShadow: "0 35px 70px rgba(0,0,0,0.55)",
    borderColor: "rgba(255,136,0,0.5)",
  },
}));

/* ------------------ DATA ------------------ */

const faqs = [
  {
    question: "How long does it take to see results?",
    answer: "Most clients begin seeing improvements within 2–3 months.",
  },
  {
    question: "Do you guarantee rankings?",
    answer:
      "No ethical agency can guarantee rankings — but we guarantee quality.",
  },
  {
    question: "Where do backlinks come from?",
    answer: "Authoritative sites with real traffic, not PBNs or spam.",
  },
  {
    question: "Do you share examples?",
    answer: "Case studies provided during discovery calls.",
  },
  {
    question: "Which industries do you work with?",
    answer: "All except adult, gambling, pharma.",
  },
];

const testimonials = [
  {
    title: "EthicalBacklinks makes link building effortless.",
    content: "They consistently deliver real, high-quality backlinks.",
    author: "Aidan Corbet",
    position: "Founder at WayFlyer",
  },
  {
    title: "They get placements nobody else could.",
    content: "We got links from SEJ, HubSpot & more.",
    author: "Samantha Wen",
    position: "Marketing at Speakeasy",
  },
  {
    title: "Our organic grew from 0 → 70k/month.",
    content: "The best ethical link-building partner we’ve worked with.",
    author: "Erik Bernhardsson",
    position: "CEO at Modal",
  },
];

/* ------------------ Component ------------------ */

const FAQSection = () => {
  const [expanded, setExpanded] = useState(false);
  const [mouse, setMouse] = useState({ x: -500, y: -500 });

  return (
    <>
      <Spotlight x={mouse.x} y={mouse.y} />

      <SectionWrapper
        onMouseMove={(e) => setMouse({ x: e.clientX, y: e.clientY })}
      >
        {/* Floating particles */}
        <Particle size={6} left="15%" delay={0} />
        <Particle size={8} left="55%" delay={1.5} />
        <Particle size={5} left="80%" delay={0.8} />

        <ContentWrapper maxWidth="md">
          <MainHeading
            component={motion.h2}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
          >
            Frequently Asked <span className="highlight">Questions</span>
          </MainHeading>

          {faqs.map((faq, i) => (
            <FAQCard
              key={i}
              variants={fadeUpSmall}
              initial="hidden"
              whileInView="show"
            >
              <Accordion
                expanded={expanded === i}
                onChange={() => setExpanded(i === expanded ? false : i)}
                sx={{
                  background: "transparent",
                  boxShadow: "none",
                }}
              >
                <AccordionSummary
                  expandIcon={<Icon icon="mdi:chevron-down" color="#fff" />}
                >
                  <Typography sx={{ color: "#fff", fontWeight: 600 }}>
                    {faq.question}
                  </Typography>
                </AccordionSummary>

                <AccordionDetails>
                  <Typography sx={{ color: "rgba(255,255,255,0.8)" }}>
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </FAQCard>
          ))}
        </ContentWrapper>
      </SectionWrapper>

      {/* ---------------- Testimonials --------------- */}

      <SectionWrapper>
        <ContentWrapper maxWidth="lg">
          <MainHeading
            component={motion.h2}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
          >
            What Our <span className="highlight">Clients Say</span>
          </MainHeading>

          <Grid container spacing={4}>
            {testimonials.map((t, i) => (
              <Grid item xs={12} md={4} key={i}>
                <TestimonialCard
                  variants={fadeUpSmall}
                  initial="hidden"
                  whileInView="show"
                >
                  <Box sx={{ mb: 2 }}>
                    <Icon
                      icon="mdi:format-quote-close"
                      width={32}
                      color="#fff"
                    />
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{ color: "#fff", fontWeight: 700, mb: 2 }}
                  >
                    "{t.title}"
                  </Typography>

                  <Typography sx={{ color: "rgba(255,255,255,0.85)", mb: 3 }}>
                    {t.content}
                  </Typography>

                  <Typography sx={{ color: "#FFB84D", fontWeight: 600 }}>
                    {t.author}
                  </Typography>

                  <Typography sx={{ color: "rgba(255,255,255,0.6)" }}>
                    {t.position}
                  </Typography>
                </TestimonialCard>
              </Grid>
            ))}
          </Grid>
        </ContentWrapper>
      </SectionWrapper>
    </>
  );
};

export default FAQSection;
