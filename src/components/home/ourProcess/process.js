import React from "react";
import { styled, keyframes } from "@mui/material/styles";
import { Box, Container, Typography, Card, useTheme } from "@mui/material";
import { Icon } from "@iconify/react";
import { LeadForm } from "../../common/LeadForm";
import StyledButton from "@/components/ui/CustomButton/CustomButton";

/* =======================
   Animations (Optimized)
   ======================= */

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pathAnimation = keyframes`
  from { stroke-dashoffset: 200; }
  to { stroke-dashoffset: 0; }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.2); opacity: 1; }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

/* =======================
   Styled Components
   ======================= */

const ProcessWrapper = styled(Box)(({ theme }) => ({
  position: "relative",
  background: "linear-gradient(-45deg, #054ADA, #003FC1, #000, #054ADA)",
  backgroundSize: "200% 200%", // smaller than full screen to reduce GPU cost
  // No continuous background animation -> huge perf win
  padding: "100px 0 110px",
  overflow: "hidden",
  [theme.breakpoints.down("md")]: {
    padding: "70px 0 80px",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "50px 0 70px",
  },
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: `
      radial-gradient(circle at 20% 20%, rgba(255, 136, 0, 0.12) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255, 136, 0, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 40% 60%, rgba(255, 255, 255, 0.04) 0%, transparent 50%)
    `,
    zIndex: 1,
  },
}));

const FloatingElement = styled(Box)(({ delay = 0, size = 100 }) => ({
  position: "absolute",
  width: size,
  height: size,
  borderRadius: "50%",
  background:
    "linear-gradient(45deg, rgba(255, 136, 0, 0.1), rgba(255, 255, 255, 0.06))",
  animation: `${float} 10s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 1,
  pointerEvents: "none",
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
  maxWidth: "1200px",
  paddingInline: 24,
  [theme.breakpoints.down("md")]: {
    paddingInline: 20,
  },
  [theme.breakpoints.down("sm")]: {
    paddingInline: 16,
  },
}));

const AnimatedHeader = styled(Box)(({ theme }) => ({
  textAlign: "center",
  marginBottom: 72,
  animation: `${fadeInUp} 0.7s ease-out`,
  [theme.breakpoints.down("md")]: {
    marginBottom: 56,
  },
}));

const OverlineText = styled(Typography)(({ theme }) => ({
  color: "#F80",
  fontWeight: 700,
  fontSize: "0.85rem",
  letterSpacing: "2px",
  textTransform: "uppercase",
  marginBottom: 12,
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 800,
  fontSize: "clamp(2.1rem, 5vw, 3.8rem)",
  lineHeight: 1.15,
  color: "#fff",
  marginBottom: 20,
  letterSpacing: "-0.02em",
  textShadow: "0 4px 18px rgba(0, 0, 0, 0.35)",
  "& .highlight": {
    background: "linear-gradient(45deg, #F80, #FFB84D)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    position: "relative",
    display: "inline-block",
    "&::after": {
      content: '""',
      position: "absolute",
      bottom: -6,
      left: "50%",
      transform: "translateX(-50%)",
      width: "80%",
      height: 3,
      borderRadius: 999,
      background: "linear-gradient(90deg, #F80, #FFB84D)",
    },
  },
}));

const SubTitle = styled(Typography)(({ theme }) => ({
  fontSize: "clamp(1rem, 2.1vw, 1.2rem)",
  lineHeight: 1.6,
  color: "rgba(255, 255, 255, 0.9)",
  maxWidth: 700,
  margin: "0 auto",
  fontFamily: '"DM Sans", sans-serif',
  textShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
}));

const ProcessCard = styled(Card)(({ theme }) => ({
  background: "rgba(255, 255, 255, 0.95)",
  borderRadius: 24,
  padding: "28px 22px",
  border: "1px solid rgba(255, 255, 255, 0.3)",
  boxShadow: "0 18px 48px rgba(0, 0, 0, 0.18)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  position: "relative",
  overflow: "hidden",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  animation: `${fadeInUp} 0.7s ease-out`,
  [theme.breakpoints.up("md")]: {
    padding: "32px 26px",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    transform: "scaleX(0)",
    transformOrigin: "left",
    background: "linear-gradient(90deg, #F80, #FFB84D)",
    transition: "transform 0.3s ease",
  },
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: "0 26px 70px rgba(5, 74, 218, 0.25)",
    "&::after": {
      transform: "scaleX(1)",
    },
  },
}));

const IconCircle = styled(Box)(({ theme }) => ({
  width: 72,
  height: 72,
  borderRadius: "50%",
  background:
    "linear-gradient(135deg, rgba(5, 74, 218, 0.12), rgba(255, 136, 0, 0.08))",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: 18,
  boxShadow: "0 10px 30px rgba(5, 74, 218, 0.25)",
  border: "2px solid rgba(5, 74, 218, 0.2)",
  "& svg": {
    color: "#054ADA",
    filter: "drop-shadow(0 2px 4px rgba(5, 74, 218, 0.4))",
  },
}));

const StepNumber = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 10,
  right: 12,
  width: 42,
  height: 42,
  borderRadius: "50%",
  background: "linear-gradient(135deg, #F80, #FFB84D)",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 800,
  fontSize: "1.1rem",
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  boxShadow: "0 8px 24px rgba(255, 136, 0, 0.45)",
}));

const ProcessTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  fontWeight: 700,
  fontSize: "1.25rem",
  marginBottom: 10,
  color: "#1a1a1a",
}));

const ProcessDescription = styled(Typography)(({ theme }) => ({
  fontFamily: '"DM Sans", sans-serif',
  fontSize: "0.95rem",
  lineHeight: 1.7,
  color: "#555",
}));

const MobileProcessFlow = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: 32,
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));

const DesktopProcessFlow = styled(Box)(({ theme }) => ({
  display: "none",
  [theme.breakpoints.up("md")]: {
    display: "block",
    position: "relative",
    marginTop: 64,
  },
}));

const CTASection = styled(Box)(({ theme }) => ({
  marginTop: 120,
  padding: "32px 24px",
  borderRadius: 28,
  background: "rgba(255, 255, 255, 0.12)",
  border: "1px solid rgba(255, 255, 255, 0.18)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  textAlign: "center",
  position: "relative",
  overflow: "hidden",
  animation: `${fadeInUp} 0.8s ease-out`,
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    background: "linear-gradient(90deg, #F80, #FFB84D, #F80)",
    backgroundSize: "200% auto",
    animation: `${gradientShift} 4s linear infinite`,
  },
}));

/* =======================
   Component
   ======================= */

const StunningProcessSection = () => {
  const theme = useTheme();
  const [leadFormOpen, setLeadFormOpen] = React.useState(false);

  const processSteps = [
    {
      icon: "mdi:magnify",
      title: "Analyze and Planning",
      description:
        "We start with an in-depth analysis of your website's backlink profile to find key opportunities. From there, we craft targeted link-building tactics aligned perfectly with your goals.",
    },
    {
      icon: "mdi:strategy",
      title: "Customized Outreach for Your Niche",
      description:
        "Outreach campaigns are tailored to your industry, so backlinks come from relevant, authoritative websites with personalized messaging that actually gets responses.",
    },
    {
      icon: "mdi:handshake",
      title: "Build High-Authority Backlinks",
      description:
        "We acquire high-quality backlinks from trusted sources that move the needle, carefully monitoring to ensure only high-value links contribute to your domain’s authority.",
    },
    {
      icon: "mdi:chart-line-variant",
      title: "Stay Informed with Transparent Reporting",
      description:
        "Detailed reports keep you updated on new backlinks, rankings, and performance. You always see exactly how your link-building campaign is driving SEO growth.",
    },
  ];

  // These values control the SVG path flow height
  const cardHeight = 240;
  const cardSpacing = 110;
  const totalHeight =
    processSteps.length * (cardHeight + cardSpacing) - cardSpacing;

  return (
    <ProcessWrapper>
      {/* Floating Background Elements (kept, but limited to 2 for perf) */}
      <FloatingElement delay={0} size={110} sx={{ top: "12%", left: "6%" }} />
      <FloatingElement
        delay={4}
        size={90}
        sx={{ bottom: "14%", right: "8%" }}
      />

      <ContentWrapper>
        {/* Header */}
        <AnimatedHeader>
          <OverlineText>OUR PROCESS</OverlineText>
          <MainTitle>
            How We Build <span className="highlight">Quality Links</span>
          </MainTitle>
          <SubTitle>
            Our proven process acquires high-relevance links to key target pages
            on your domain – the single strongest lever for compounding organic
            growth in competitive niches.
          </SubTitle>
        </AnimatedHeader>

        {/* Mobile Flow (stacked cards + arrows) */}
        <MobileProcessFlow>
          {processSteps.map((step, index) => (
            <Box key={step.title}>
              <ProcessCard>
                <StepNumber>{index + 1}</StepNumber>
                <IconCircle>
                  <Icon icon={step.icon} width={34} height={34} />
                </IconCircle>
                <ProcessTitle>{step.title}</ProcessTitle>
                <ProcessDescription>{step.description}</ProcessDescription>
              </ProcessCard>

              {index < processSteps.length - 1 && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    py: 2,
                  }}
                >
                  <Icon
                    icon="mdi:arrow-down"
                    width={26}
                    height={26}
                    color="rgba(255, 136, 0, 0.8)"
                    style={{
                      animation: `${pulse} 1.8s ease-in-out infinite`,
                    }}
                  />
                </Box>
              )}
            </Box>
          ))}
        </MobileProcessFlow>

        {/* Desktop Flow with SVG paths & animated dots */}
        <DesktopProcessFlow sx={{ height: totalHeight }}>
          {/* SVG connecting paths */}
          <svg
            style={{
              position: "absolute",
              width: "100%",
              height: totalHeight,
              left: 0,
              top: 0,
              pointerEvents: "none",
              overflow: "visible",
            }}
            preserveAspectRatio="none"
          >
            {[0, 1, 2].map((index) => {
              const isLeft = index % 2 === 0;
              const startX = isLeft ? 300 : 900;
              const endX = isLeft ? 900 : 300;
              const startY = index * (cardHeight + cardSpacing) + cardHeight;
              const endY = startY + cardSpacing;
              const middleY = (startY + endY) / 2;
              const curveOffset = 60;

              const pathD = `
                M ${startX} ${startY}
                L ${startX} ${middleY - curveOffset}
                Q ${startX} ${middleY}, ${
                startX + (isLeft ? curveOffset : -curveOffset)
              } ${middleY}
                L ${endX - (isLeft ? curveOffset : -curveOffset)} ${middleY}
                Q ${endX} ${middleY}, ${endX} ${middleY + curveOffset}
                L ${endX} ${endY}
              `;

              return (
                <g key={index}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke="rgba(255, 136, 0, 0.8)"
                    strokeWidth="3"
                    strokeDasharray="10,10"
                    strokeLinecap="round"
                    style={{
                      animation: `${pathAnimation} 4s linear infinite`,
                    }}
                  />
                  <circle
                    r="6"
                    fill="#F80"
                    style={{
                      filter: "drop-shadow(0 0 6px rgba(255, 136, 0, 0.8))",
                    }}
                  >
                    <animateMotion
                      dur="4s"
                      repeatCount="indefinite"
                      path={pathD}
                    />
                  </circle>
                </g>
              );
            })}
          </svg>

          {/* Cards positioned along the flow */}
          {processSteps.map((step, index) => {
            const isLeft = index % 2 === 0;

            return (
              <Box
                key={step.title}
                sx={{
                  position: "absolute",
                  width: "42%",
                  left: isLeft ? "6%" : "52%",
                  top: index * (cardHeight + cardSpacing),
                }}
              >
                <ProcessCard
                  sx={{
                    animationDelay: `${index * 0.15}s`,
                  }}
                >
                  <StepNumber>{index + 1}</StepNumber>
                  <IconCircle>
                    <Icon icon={step.icon} width={36} height={36} />
                  </IconCircle>
                  <ProcessTitle>{step.title}</ProcessTitle>
                  <ProcessDescription>{step.description}</ProcessDescription>
                </ProcessCard>
              </Box>
            );
          })}
        </DesktopProcessFlow>

        {/* Bottom CTA */}
        <CTASection>
          <Typography
            sx={{
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 700,
              fontSize: { xs: "1.6rem", md: "2.2rem" },
              color: "#fff",
              mb: 1.5,
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.35)",
            }}
          >
            Ready to Start Your{" "}
            <span style={{ color: "#F80" }}>Link Building Journey?</span>
          </Typography>
          <Typography
            sx={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: { xs: "0.95rem", md: "1rem" },
              color: "rgba(230, 230, 230, 0.9)",
              maxWidth: 620,
              margin: "0 auto 24px",
              lineHeight: 1.6,
            }}
          >
            Let our proven 4-step process transform your SEO strategy and drive
            sustainable organic growth for your business.
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <StyledButton
              variant="primary"
              onClick={() => setLeadFormOpen(true)}
            >
              Get In Touch
            </StyledButton>
          </Box>
        </CTASection>
      </ContentWrapper>

      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
    </ProcessWrapper>
  );
};

export default StunningProcessSection;
