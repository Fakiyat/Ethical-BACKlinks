import React, { useState } from "react";
import { styled, keyframes } from "@mui/material/styles";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Avatar,
} from "@mui/material";
import { Icon } from "@iconify/react";
import SEO from "@/components/common/SEO";
import { LeadFormTrigger } from "../../components/common/LeadForm";

// ================== Animations ==================
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-15px) rotate(1deg); }
  66% { transform: translateY(-5px) rotate(-0.5deg); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const countUp = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

// ================== Styled Hero ==================

// Dark curved hero, visually aligned with Blog Hero
const HeroSection = styled(Box)(({ theme }) => ({
  position: "relative",
  background:
    "radial-gradient(circle at 0% 0%, #0f172a 0%, #020617 45%, #000 100%)",
  paddingTop: "130px",
  paddingBottom: "160px",
  minHeight: 720,
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  borderBottomLeftRadius: "72px",
  borderBottomRightRadius: "72px",
  boxShadow: "0 32px 80px rgba(0,0,0,0.6)",

  // subtle noise / texture like Framer / Linear
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "url('/textures/grain.png'), radial-gradient(circle at 50% 0%, rgba(148,163,184,0.18), transparent 60%)",
    opacity: 0.26,
    mixBlendMode: "overlay",
    pointerEvents: "none",
    zIndex: 1,
  },
  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(circle at 0% 100%, rgba(15,23,42,0.9), transparent 55%), radial-gradient(circle at 100% 0%, rgba(15,23,42,0.7), transparent 55%)",
    pointerEvents: "none",
    zIndex: 1,
  },

  [theme.breakpoints.down("md")]: {
    paddingTop: "110px",
    paddingBottom: "120px",
    minHeight: 620,
    borderBottomLeftRadius: "48px",
    borderBottomRightRadius: "48px",
  },
  [theme.breakpoints.down("sm")]: {
    paddingTop: "96px",
    paddingBottom: "90px",
    minHeight: 560,
    borderBottomLeftRadius: "32px",
    borderBottomRightRadius: "32px",
  },
}));

const CurveLayer = styled(Box)(({ theme }) => ({
  position: "absolute",
  inset: 0,
  background:
    "radial-gradient(circle at 10% 0%, rgba(37,99,235,0.55), transparent 55%)",
  opacity: 0.45,
  zIndex: 0,
}));

const CurveLayer2 = styled(Box)(({ theme }) => ({
  position: "absolute",
  inset: 0,
  background:
    "radial-gradient(circle at 90% 20%, rgba(249,115,22,0.65), transparent 60%)",
  opacity: 0.4,
  mixBlendMode: "screen",
  zIndex: 0,
}));

const WaveLine = styled(Box)(({ top = "50%", opacity = 0.28, delay = 0 }) => ({
  position: "absolute",
  left: "-10%",
  right: "-10%",
  top,
  height: "120px",
  background:
    "url(\"data:image/svg+xml,%3Csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,80 C250,140 450,20 800,90 C1200,190 1500,0 1800,80' stroke='rgba(148,163,184,0.35)' stroke-width='2' fill='transparent'/%3E%3C/svg%3E\")",
  backgroundSize: "200% 200%",
  opacity,
  animation: `${gradientShift} 14s ease-in-out ${delay}s infinite`,
  pointerEvents: "none",
  zIndex: 1,
}));

const Blob = styled(Box)(({ theme }) => ({
  position: "absolute",
  width: 420,
  height: 420,
  borderRadius: "50%",
  filter: "blur(120px)",
  opacity: 0.48,
  animation: `${float} 12s ease-in-out infinite alternate`,
  "&.blob-1": {
    background: "#3b82f6",
    top: -120,
    left: -120,
  },
  "&.blob-2": {
    background: "#f97316",
    bottom: -140,
    right: -130,
    animationDelay: "2s",
  },
  [theme.breakpoints.down("md")]: {
    width: 300,
    height: 300,
    filter: "blur(90px)",
  },
}));

const FloatingElement = styled(Box)(({ delay = 0, size = 120 }) => ({
  position: "absolute",
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: "50%",
  background:
    "linear-gradient(45deg, rgba(148,163,184,0.25), rgba(15,23,42,0.1))",
  border: "1px solid rgba(148,163,184,0.25)",
  boxShadow: "0 20px 60px rgba(15,23,42,0.7)",
  animation: `${float} 11s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 2,
}));

const StatsPill = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
  justifyContent: "center",
  marginTop: "28px",
  "& > div": {
    padding: "6px 14px",
    borderRadius: "999px",
    border: "1px solid rgba(148,163,184,0.35)",
    background:
      "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(15,23,42,0.4))",
    color: "rgba(226,232,240,0.96)",
    fontSize: "0.8rem",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    boxShadow: "0 10px 25px rgba(15,23,42,0.75)",
  },
}));

const StatsSection = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0,1fr))",
  gap: 16,
  background:
    "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(15,23,42,0.55))",
  borderRadius: 24,
  padding: "22px 22px",
  border: "1px solid rgba(148,163,184,0.35)",
  boxShadow: "0 22px 50px rgba(15,23,42,0.9)",
  marginTop: 40,
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "repeat(2, minmax(0,1fr))",
    padding: "18px 16px",
  },
}));

const StatCard = styled(Box)(({ theme }) => ({
  textAlign: "left",
  borderRadius: 18,
  padding: "14px 12px",
  background:
    "radial-gradient(circle at 0% 0%, rgba(15,23,42,0.9), rgba(15,23,42,0.6))",
  border: "1px solid rgba(30,64,175,0.7)",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(135deg, rgba(56,189,248,0.15), rgba(249,115,22,0.08))",
    opacity: 0,
    transition: "opacity 0.35s ease",
  },
  "&:hover::before": {
    opacity: 1,
  },
}));

const MetricNumber = styled(Typography)(({ theme }) => ({
  fontSize: "1.9rem",
  fontWeight: 800,
  background: "linear-gradient(45deg, #f97316, #facc15)",
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  lineHeight: 1.05,
  marginBottom: 4,
  animation: `${countUp} 0.8s ease-out`,
}));

// ================== Light Sections ==================

const FeaturedCaseCard = styled(Card)(({ theme }) => ({
  borderRadius: 28,
  overflow: "hidden",
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  boxShadow: "0 22px 60px rgba(15,23,42,0.12)",
  position: "relative",
  cursor: "pointer",
  marginBottom: "72px",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "4px",
    background: "linear-gradient(90deg, #fb923c, #facc15, #fb923c)",
    backgroundSize: "200% auto",
    animation: `${gradientShift} 5s linear infinite`,
  },
}));

const CaseStudyCard = styled(Card)(({ theme }) => ({
  height: "100%",
  borderRadius: 22,
  overflow: "hidden",
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  boxShadow: "0 14px 40px rgba(15,23,42,0.06)",
  transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  cursor: "pointer",
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(circle at 0% 0%, rgba(249,115,22,0.06), transparent 55%)",
    opacity: 0,
    transition: "opacity 0.35s ease",
  },
  "&:hover": {
    transform: "translateY(-10px)",
    boxShadow: "0 22px 70px rgba(15,23,42,0.16)",
  },
  "&:hover::before": {
    opacity: 1,
  },
  "&:hover .case-image": {
    transform: "scale(1.06)",
  },
}));

const ResultsGrid = styled(Grid)(() => ({
  marginTop: 32,
  marginBottom: 24,
}));

const ResultCard = styled(Box)(() => ({
  background: "#f9fafb",
  borderRadius: 16,
  padding: 18,
  textAlign: "center",
  border: "1px solid #e5e7eb",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
  },
}));

const IndustryChip = styled(Chip)(() => ({
  background: "linear-gradient(45deg, #fb923c, #facc15)",
  color: "#111827",
  fontWeight: 600,
  fontSize: "0.8rem",
  height: 32,
  borderRadius: 999,
  border: "1px solid rgba(209,213,219,0.6)",
  boxShadow: "0 4px 14px rgba(249,115,22,0.35)",
}));

const FilterTabs = styled("div")(() => ({
  display: "inline-flex",
  padding: 4,
  borderRadius: 999,
  background: "#f3f4f6",
  border: "1px solid #e5e7eb",
}));

const FilterChip = styled(Button)(({ active }) => ({
  textTransform: "none",
  fontSize: "0.95rem",
  fontWeight: 600,
  borderRadius: 999,
  padding: "8px 18px",
  minHeight: 0,
  border: "none",
  background: active
    ? "linear-gradient(45deg, #2563eb, #1d4ed8)"
    : "transparent",
  color: active ? "#ffffff" : "#4b5563",
  boxShadow: active ? "0 8px 22px rgba(37,99,235,0.4)" : "none",
  "&:hover": {
    background: active ? "linear-gradient(45deg, #1d4ed8, #1d4ed8)" : "#e5e7eb",
  },
}));

const StyledButton = styled(Button)(() => ({
  background: "linear-gradient(45deg, #fb923c, #facc15)",
  color: "#111827",
  borderRadius: 999,
  textTransform: "none",
  fontWeight: 600,
  fontSize: "1rem",
  padding: "12px 30px",
  boxShadow: "0 12px 30px rgba(249,115,22,0.35)",
  border: "1px solid rgba(248,250,252,0.9)",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)",
    transition: "left 0.5s ease",
  },
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 16px 40px rgba(249,115,22,0.4)",
    background: "linear-gradient(45deg, #f97316, #facc15)",
    "&::before": {
      left: "100%",
    },
  },
}));

const TestimonialCard = styled(Box)(() => ({
  background: "#ffffff",
  borderRadius: 20,
  padding: 26,
  border: "1px solid #e5e7eb",
  boxShadow: "0 12px 40px rgba(15,23,42,0.08)",
  position: "relative",
  height: "100%",
  display: "flex",
  flexDirection: "column",
}));

// ================== Data ==================

const globalStats = [
  { number: "500+", label: "Successful Campaigns", icon: "mdi:rocket-launch" },
  {
    number: "340%",
    label: "Average Traffic Increase",
    icon: "mdi:trending-up",
  },
  {
    number: "2.8M",
    label: "Quality Backlinks Built",
    icon: "mdi:link-variant",
  },
  { number: "98%", label: "Client Satisfaction Rate", icon: "mdi:star" },
];

const caseStudies = [
  {
    id: 1,
    title: "MODASH: 806% Organic Traffic Growth",
    industry: "SaaS",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    challenge:
      "MODASH needed to scale their organic presence to compete with established influencer marketing platforms.",
    solution:
      "Strategic link building campaign targeting marketing publications and industry thought leaders over 32 months.",
    results: {
      organicTraffic: "+806%",
      domainAuthority: "35 → 68",
      keywordRankings: "+450%",
      linksBuilt: "132 links",
    },
    timeframe: "32 months",
    testimonial: {
      text: "EthicalBacklinks helped us achieve extraordinary growth. Our organic traffic increased from 20.4K to 185K - results that speak for themselves.",
      author: "Marketing Team",
      role: "Growth Team",
      company: "MODASH",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b812b833?w=100&h=100&fit=crop&crop=face",
    },
    featured: true,
  },
  {
    id: 2,
    title: "Encharge: 2,785,614% Organic Traffic Explosion",
    industry: "SaaS",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    challenge:
      "Encharge was starting from virtually zero organic traffic and needed to establish market presence.",
    solution:
      "Comprehensive link building strategy focusing on email marketing and automation industry publications.",
    results: {
      organicTraffic: "+2,785,614%",
      domainAuthority: "12 → 58",
      keywordRankings: "+890%",
      linksBuilt: "215 links",
    },
    timeframe: "37 months",
    testimonial: {
      text: "The growth we achieved with EthicalBacklinks is phenomenal. From 0.7K to 19.5K organic traffic - it transformed our business.",
      author: "Growth Team",
      role: "Marketing Director",
      company: "Encharge",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    },
  },
  {
    id: 3,
    title: "Social Status: 733% Traffic Growth Success",
    industry: "Marketing",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    challenge:
      "Social Status needed to increase organic visibility in the competitive social media marketing space.",
    solution:
      "Targeted link building campaign with social media and digital marketing publications.",
    results: {
      organicTraffic: "+733%",
      domainAuthority: "28 → 52",
      keywordRankings: "+420%",
      linksBuilt: "91 links",
    },
    timeframe: "34 months",
    testimonial: {
      text: "Our organic traffic increased from 0.6K to 5K. The quality of backlinks and strategic approach made all the difference.",
      author: "Marketing Team",
      role: "Head of Growth",
      company: "Social Status",
      avatar:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face",
    },
  },
  {
    id: 4,
    title: "Mostly.AI: 340% Organic Growth in AI Sector",
    industry: "AI/Tech",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
    challenge:
      "Mostly.AI needed to establish authority in the competitive AI and data privacy market.",
    solution:
      "Strategic link building focused on AI, tech, and data privacy publications and industry authorities.",
    results: {
      organicTraffic: "+340%",
      domainAuthority: "25 → 48",
      keywordRankings: "+280%",
      linksBuilt: "49 links",
    },
    timeframe: "11 months",
    testimonial: {
      text: "EthicalBacklinks helped us grow from 0.5K to 2.2K organic traffic in just 11 months. Exceptional results in the AI space.",
      author: "Growth Team",
      role: "VP of Marketing",
      company: "Mostly.AI",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    },
  },
];

const industries = ["All Industries", "SaaS", "Marketing", "AI/Tech"];

// ================== Component ==================

const StunningCaseStudies = () => {
  const [selectedIndustry, setSelectedIndustry] = useState(0);
  const [visibleCases, setVisibleCases] = useState(6);

  const filteredCases =
    selectedIndustry === 0
      ? caseStudies
      : caseStudies.filter(
          (study) => study.industry === industries[selectedIndustry]
        );

  const featuredCase = caseStudies.find((study) => study.featured);
  const regularCases = filteredCases.filter((study) => !study.featured);

  const handleIndustryChange = (_, newValue) => {
    setSelectedIndustry(newValue);
    setVisibleCases(6);
  };

  const loadMore = () => {
    setVisibleCases((prev) => Math.min(prev + 6, filteredCases.length));
  };

  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh" }}>
      <SEO
        title="Link Building Case Studies & Success Stories"
        description="See our results for yourself. Explore our case studies to see how we've helped brands like yours achieve impressive results with our ethical link building services."
        canonical="/case-studies"
        showTitle={false}
      />

      {/* HERO – matches Blog Hero styling language */}
      <HeroSection>
        <CurveLayer />
        <CurveLayer2 />
        <Blob className="blob-1" />
        <Blob className="blob-2" />
        <WaveLine top="24%" opacity={0.32} />
        <WaveLine top="64%" opacity={0.24} />

        <FloatingElement
          delay={0.4}
          size={120}
          sx={{ top: "14%", left: "8%" }}
        />
        <FloatingElement
          delay={1.1}
          size={80}
          sx={{ bottom: "18%", right: "12%" }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 3 }}>
          <Grid
            container
            spacing={6}
            alignItems="center"
            sx={{
              animation: `${fadeInUp} 0.9s ease-out`,
            }}
          >
            {/* Left: Text */}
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
                CASE STUDIES & RESULTS
              </Typography>

              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontSize: { xs: "2.4rem", md: "3.5rem", lg: "4.1rem" },
                  fontWeight: 800,
                  color: "#f9fafb",
                  mb: 2,
                  mt: 1,
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                  fontFamily:
                    "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                }}
              >
                Proven{" "}
                <Box
                  component="span"
                  sx={{
                    background: "linear-gradient(45deg, #fb923c, #facc15)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Results
                </Box>{" "}
                That Speak
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  color: "rgba(203,213,225,0.96)",
                  maxWidth: 520,
                  fontSize: { xs: "1rem", md: "1.12rem" },
                  lineHeight: 1.7,
                  mb: 3,
                }}
              >
                Discover how we’ve helped growth teams turn SEO into a reliable
                acquisition channel with strategic, ethical link building.
              </Typography>

              <StatsPill>
                <div>
                  <Icon icon="mdi:rocket-launch" width={18} height={18} />
                  Campaigns across SaaS, AI & B2B
                </div>
                <div>
                  <Icon icon="mdi:shield-check" width={18} height={18} />
                  100% editorial, manual outreach
                </div>
              </StatsPill>
            </Grid>

            {/* Right: Image (bottom aligned) */}
            <Grid
              item
              xs={12}
              md={6}
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-end",
                position: "relative",
                height: "100%",
                minHeight: { xs: 260, md: 420 },
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  maxWidth: 500,
                  position: "relative",
                  bottom: "-20px", // pushes image downward
                }}
              >
                <img
                  src="/case-study.svg"
                  alt="Pricing Illustration"
                  style={{
                    width: "100%",
                    height: "auto",
                    filter: "drop-shadow(0px 10px 25px rgba(0,0,0,0.35))",
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      {/* MAIN CONTENT – light / premium */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        {/* Featured Case Study */}
        {featuredCase && (
          <FeaturedCaseCard sx={{ animation: `${fadeInUp} 0.8s ease-out` }}>
            <Grid container>
              <Grid item xs={12} md={6}>
                <Box
                  sx={{
                    height: { xs: 280, md: 420 },
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <Box
                    component="img"
                    src={featuredCase.image}
                    alt={featuredCase.title}
                    className="featured-image"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s ease",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      top: 20,
                      left: 20,
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                    }}
                  >
                    <IndustryChip label={featuredCase.industry} />
                    <Chip
                      label="FEATURED"
                      sx={{
                        background: "linear-gradient(45deg, #2563eb, #1d4ed8)",
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: "0.7rem",
                        height: 28,
                        borderRadius: 999,
                      }}
                    />
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <CardContent
                  sx={{
                    p: { xs: 4, md: 5 },
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Typography
                    variant="h3"
                    component="h2"
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: "1.9rem", md: "2.2rem" },
                      lineHeight: 1.2,
                      mb: 2,
                      color: "#0f172a",
                      fontFamily:
                        "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                    }}
                  >
                    {featuredCase.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4b5563",
                      lineHeight: 1.7,
                      mb: 2,
                      fontSize: "1rem",
                    }}
                  >
                    <strong>Challenge:</strong> {featuredCase.challenge}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: "#4b5563",
                      lineHeight: 1.7,
                      mb: 3,
                      fontSize: "1rem",
                    }}
                  >
                    <strong>Solution:</strong> {featuredCase.solution}
                  </Typography>

                  <ResultsGrid container spacing={2}>
                    {Object.entries(featuredCase.results).map(
                      ([key, value], index) => (
                        <Grid item xs={6} key={index}>
                          <ResultCard>
                            <Typography
                              variant="h5"
                              sx={{
                                fontWeight: 800,
                                fontSize: "1.5rem",
                                color: index === 0 ? "#f97316" : "#1d4ed8",
                                mb: 0.5,
                              }}
                            >
                              {value}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                color: "#6b7280",
                                textTransform: "capitalize",
                                fontSize: "0.85rem",
                              }}
                            >
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </Typography>
                          </ResultCard>
                        </Grid>
                      )
                    )}
                  </ResultsGrid>

                  <Box sx={{ mt: "auto", pt: 2 }}>
                    <StyledButton>
                      <Icon
                        icon="mdi:eye"
                        width={18}
                        height={18}
                        style={{ marginRight: 8 }}
                      />
                      View Full Case Study
                    </StyledButton>
                  </Box>
                </CardContent>
              </Grid>
            </Grid>
          </FeaturedCaseCard>
        )}

        {/* Industry Filter */}
        <Box sx={{ mb: 6, textAlign: "center" }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: "#0f172a",
              mb: 3,
              fontSize: { xs: "2rem", md: "2.4rem" },
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            Success Stories by Industry
          </Typography>

          <FilterTabs>
            {industries.map((industry, index) => (
              <FilterChip
                key={industry}
                active={selectedIndustry === index}
                onClick={(e) => handleIndustryChange(e, index)}
              >
                {industry}
              </FilterChip>
            ))}
          </FilterTabs>
        </Box>

        {/* Case Studies Grid */}
        <Grid container spacing={4}>
          {regularCases.slice(0, visibleCases).map((study, index) => (
            <Grid item key={study.id} xs={12} sm={6} lg={4}>
              <CaseStudyCard
                sx={{
                  animation: `${fadeInUp} 0.6s ease-out ${index * 0.08}s both`,
                }}
              >
                <Box sx={{ position: "relative", overflow: "hidden" }}>
                  <CardMedia
                    component="img"
                    height="230"
                    image={study.image}
                    alt={study.title}
                    className="case-image"
                    sx={{
                      transition: "transform 0.6s ease",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      top: 14,
                      left: 14,
                      right: 14,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <IndustryChip label={study.industry} size="small" />
                    <Chip
                      label={study.timeframe}
                      sx={{
                        background: "rgba(15,23,42,0.85)",
                        color: "#f9fafb",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        borderRadius: 999,
                        backdropFilter: "blur(10px)",
                      }}
                      size="small"
                    />
                  </Box>
                </Box>

                <CardContent sx={{ p: 3 }}>
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontWeight: 700,
                      fontSize: "1.25rem",
                      lineHeight: 1.3,
                      mb: 1.5,
                      color: "#0f172a",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      fontFamily:
                        "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                    }}
                  >
                    {study.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "#6b7280",
                      lineHeight: 1.6,
                      mb: 2.5,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {study.challenge}
                  </Typography>

                  {/* Key results compact */}
                  <Box sx={{ mb: 2.5 }}>
                    <Grid container spacing={1.5}>
                      <Grid item xs={6}>
                        <Box
                          sx={{
                            textAlign: "center",
                            p: 1.5,
                            bgcolor: "#f9fafb",
                            borderRadius: 12,
                            border: "1px solid #e5e7eb",
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 800,
                              color: "#fb923c",
                              fontSize: "1.2rem",
                              mb: 0.3,
                            }}
                          >
                            {study.results.organicTraffic}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: "#6b7280", fontSize: "0.72rem" }}
                          >
                            Traffic Growth
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box
                          sx={{
                            textAlign: "center",
                            p: 1.5,
                            bgcolor: "#f9fafb",
                            borderRadius: 12,
                            border: "1px solid #e5e7eb",
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 800,
                              color: "#2563eb",
                              fontSize: "1.2rem",
                              mb: 0.3,
                            }}
                          >
                            {study.results.domainAuthority}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: "#6b7280", fontSize: "0.72rem" }}
                          >
                            Domain Authority
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>

                  {/* Testimonial preview */}
                  <Box sx={{ mb: 2.5 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#4b5563",
                        fontStyle: "italic",
                        lineHeight: 1.5,
                        mb: 1.5,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      "{study.testimonial.text}"
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Avatar
                        src={study.testimonial.avatar}
                        alt={study.testimonial.author}
                        sx={{ width: 32, height: 32 }}
                      />
                      <Box>
                        <Typography
                          variant="caption"
                          sx={{
                            color: "#111827",
                            fontWeight: 600,
                            display: "block",
                          }}
                        >
                          {study.testimonial.author}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ color: "#6b7280", fontSize: "0.75rem" }}
                        >
                          {study.testimonial.role}, {study.testimonial.company}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                      borderColor: "#2563eb",
                      color: "#2563eb",
                      textTransform: "none",
                      fontWeight: 600,
                      py: 1.3,
                      borderRadius: 999,
                      "&:hover": {
                        backgroundColor: "#2563eb",
                        color: "#fff",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    <Icon
                      icon="mdi:arrow-right"
                      width={18}
                      height={18}
                      style={{ marginRight: 8 }}
                    />
                    View Case Study
                  </Button>
                </CardContent>
              </CaseStudyCard>
            </Grid>
          ))}
        </Grid>

        {/* Load More */}
        {visibleCases < regularCases.length && (
          <Box sx={{ textAlign: "center", mt: 6 }}>
            <StyledButton onClick={loadMore}>
              <Icon
                icon="mdi:plus"
                width={18}
                height={18}
                style={{ marginRight: 8 }}
              />
              Load More Case Studies
            </StyledButton>
          </Box>
        )}

        {/* Testimonials */}
        <Box sx={{ mt: 12, mb: 8 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: "#0f172a",
              mb: 2,
              fontSize: { xs: "2rem", md: "2.4rem" },
              textAlign: "center",
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
            }}
          >
            What Our Clients Say
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: "#6b7280",
              fontWeight: 400,
              maxWidth: 600,
              margin: "0 auto 50px",
              textAlign: "center",
            }}
          >
            Real results from real businesses who trusted us with their growth.
          </Typography>

          <Grid container spacing={4}>
            {caseStudies.slice(0, 3).map((study, index) => (
              <Grid item xs={12} md={4} key={index}>
                <TestimonialCard
                  sx={{
                    animation: `${fadeInUp} 0.7s ease-out ${
                      index * 0.12
                    }s both`,
                  }}
                >
                  <Box sx={{ mb: 2 }}>
                    <Icon
                      icon="mdi:format-quote-open"
                      width={30}
                      height={30}
                      style={{ color: "#f97316", marginBottom: 12 }}
                    />
                    <Typography
                      variant="body1"
                      sx={{
                        color: "#111827",
                        lineHeight: 1.6,
                        fontSize: "0.98rem",
                        mb: 2,
                      }}
                    >
                      {study.testimonial.text}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                    }}
                  >
                    <Avatar
                      src={study.testimonial.avatar}
                      alt={study.testimonial.author}
                      sx={{ width: 46, height: 46 }}
                    />
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: 600, color: "#111827" }}
                      >
                        {study.testimonial.author}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "#4b5563" }}>
                        {study.testimonial.role}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "#9ca3af" }}>
                        {study.testimonial.company}
                      </Typography>
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      mt: 3,
                      pt: 2,
                      borderTop: "1px solid #e5e7eb",
                    }}
                  >
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography
                          variant="h6"
                          sx={{
                            color: "#f97316",
                            fontWeight: 700,
                            fontSize: "1.1rem",
                          }}
                        >
                          {study.results.organicTraffic}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#6b7280" }}>
                          Traffic Growth
                        </Typography>
                      </Grid>
                      <Grid item xs={6}>
                        <Typography
                          variant="h6"
                          sx={{
                            color: "#2563eb",
                            fontWeight: 700,
                            fontSize: "1.1rem",
                          }}
                        >
                          {study.results.domainAuthority}
                        </Typography>
                        <Typography variant="caption" sx={{ color: "#6b7280" }}>
                          Domain Authority
                        </Typography>
                      </Grid>
                    </Grid>
                  </Box>
                </TestimonialCard>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* CTA – Light, premium */}
        <Box
          sx={{
            background: "linear-gradient(135deg, #ffffff, #f9fafb)",
            borderRadius: 32,
            padding: { xs: "40px 24px", md: "60px 48px" },
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
            mt: 4,
            border: "1px solid #e5e7eb",
            boxShadow: "0 24px 70px rgba(15,23,42,0.12)",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: -80,
              background:
                "radial-gradient(circle at 0% 0%, rgba(59,130,246,0.12), transparent 55%), radial-gradient(circle at 100% 100%, rgba(249,115,22,0.12), transparent 55%)",
              opacity: 0.9,
              pointerEvents: "none",
            }}
          />
          <Box sx={{ position: "relative", zIndex: 2 }}>
            <Typography
              variant="h3"
              sx={{
                color: "#0f172a",
                fontWeight: 700,
                mb: 2,
                fontSize: { xs: "2rem", md: "2.4rem" },
                fontFamily:
                  "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              }}
            >
              Ready to Be Our Next Success Story?
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "#4b5563",
                mb: 4,
                maxWidth: 620,
                margin: "0 auto 32px",
                fontSize: { xs: "1.05rem", md: "1.18rem" },
              }}
            >
              Join hundreds of businesses that have transformed their online
              presence with our proven link building strategies.
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 2.5,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <StyledButton size="large">
                <Icon
                  icon="mdi:rocket-launch"
                  width={20}
                  height={20}
                  style={{ marginRight: 8 }}
                />
                Start Your Campaign
              </StyledButton>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  color: "#1f2937",
                  borderColor: "#d1d5db",
                  borderRadius: 999,
                  textTransform: "none",
                  fontWeight: 600,
                  padding: "12px 28px",
                  fontSize: "1rem",
                  background: "rgba(249,250,251,0.9)",
                  "&:hover": {
                    borderColor: "#2563eb",
                    backgroundColor: "#eff6ff",
                    color: "#1d4ed8",
                  },
                }}
              >
                <Icon
                  icon="mdi:calendar"
                  width={20}
                  height={20}
                  style={{ marginRight: 8 }}
                />
                Book Free Consultation
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>

      <LeadFormTrigger />
    </Box>
  );
};

export default StunningCaseStudies;
