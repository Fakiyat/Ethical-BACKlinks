import React, { useState, useEffect, useRef } from "react";
import { styled, keyframes } from "@mui/material/styles";
import {
  Box,
  Container,
  Typography,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { LeadForm } from "../../common/LeadForm";
import { HeroSkeleton } from "../../common/SkeletonLoader";
import StyledButton from "@/components/ui/CustomButton/CustomButton";

// Animations matching your design pattern
const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-20px) rotate(2deg); }
  66% { transform: translateY(-10px) rotate(-1deg); }
`;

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

const fadeInLeft = keyframes`
  from { 
    opacity: 0; 
    transform: translateX(-40px); 
  }
  to { 
    opacity: 1; 
    transform: translateX(0); 
  }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

// Updated styled components for mobile responsiveness
const OuterHeroBg = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  width: "100%",
  paddingTop: "120px",
  paddingBottom: "60px",
  background: `linear-gradient(-45deg, #054ADA, #003FC1, #000, #054ADA, #003FC1)`,
  backgroundSize: "400% 400%",
  animation: `${gradientShift} 20s ease infinite`,
  position: "relative",
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  [theme.breakpoints.down("xl")]: {
    paddingTop: "110px",
    paddingBottom: "50px",
  },
  [theme.breakpoints.down("lg")]: {
    paddingTop: "100px",
    paddingBottom: "40px",
    minHeight: "90vh",
  },
  [theme.breakpoints.down("md")]: {
    paddingTop: "90px",
    paddingBottom: "40px",
    minHeight: "auto",
    alignItems: "center",
  },
  [theme.breakpoints.down("sm")]: {
    paddingTop: "80px",
    paddingBottom: "30px",
    minHeight: "auto",
  },
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(circle at 20% 20%, rgba(255, 136, 0, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255, 136, 0, 0.06) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.03) 0%, transparent 50%)
    `,
    zIndex: 1,
  },
}));
const FloatingElement = styled(Box)(({ delay = 0, size = 100 }) => ({
  position: "absolute",
  width: `${size}px`,
  height: `${size}px`,
  borderRadius: "50%",
  background:
    "linear-gradient(45deg, rgba(255, 136, 0, 0.1), rgba(255, 255, 255, 0.05))",
  animation: `${float} 8s ease-in-out infinite`,
  animationDelay: `${delay}s`,
  zIndex: 1,
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
  position: "relative",
  zIndex: 2,
  width: "100%",
  maxWidth: "1200px !important",
  margin: "0 auto",
  padding: "0 24px",
  [theme.breakpoints.down("md")]: {
    padding: "0 20px",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "0 16px",
  },
}));

const MainTitle = styled(Typography)(({ theme }) => ({
  fontFamily: "'Inter', sans-serif",
  fontWeight: 900,
  textAlign: "center",
  letterSpacing: "-0.025em",
  color: "white",
  // Fixed: min < preferred < max (more premium, less noisy)
  fontSize: "clamp(2.8rem, 6vw, 4.6rem)",
  lineHeight: 1.05,
  marginBottom: "20px",

  // Premium glow finish
  textShadow: "0 6px 20px rgba(0, 0, 0, 0.3)",
  // background: "linear-gradient(90deg, #ff8800 0%, #ffb84d 50%, #ffc97a 100%)",
  // WebkitBackgroundClip: "text",
  // WebkitTextFillColor: "transparent",
  // Smooth entrance animation
  animation: `${fadeInUp} 0.85s ease-out both`,

  "& .highlight": {
    background: "linear-gradient(90deg, #ff8800 0%, #ffb84d 50%, #ffc97a 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    filter: "drop-shadow(0px 4px 10px rgba(255,150,50,0.35))",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(1.9rem, 6vw, 2.7rem)",
    lineHeight: 1.15,
  },
}));

const SubHeading = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  textAlign: "center",
  fontFamily: "' Helvetica, Arial, sans-serif',",
  fontSize: "clamp(1rem, 1.45vw, 1rem)",
  lineHeight: 2,
  maxWidth: "700px",

  margin: "0 auto 34px auto",
  color: "rgba(255, 255, 255, 0.85)",
  // Luxury soft glow
  textShadow: "0 3px 12px rgba(0, 0, 0, 0.22)",

  animation: `${fadeInUp} 0.9s ease-out 0.15s both`,
  textRendering: "optimizeLegibility",

  [theme.breakpoints.down("md")]: {
    fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
    marginBottom: "28px",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(0.9rem, 3vw, 1rem)",
    marginBottom: "22px",
    lineHeight: 1.55,
  },
}));

// const StyledButton = styled(Button)(({ theme }) => ({
//   background: "linear-gradient(45deg, #F80, #ffcb7eff)",
//   color: "#fff",
//   gap: "9px",
//   padding: "7px 19px",
//   borderRadius: "40px",
//   fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
//   fontWeight: 600,
//   fontSize: "0.95rem",
//   textTransform: "none",
//   boxShadow: "0 10px 30px rgba(255,136,0,0.18)",
//   border: "1px solid rgba(255,255,255,0.06)",
//   transition: "transform 0.22s ease, box-shadow 0.22s ease",
//   "&:hover": {
//     transform: "translateY(-3px)",
//     boxShadow: "0 14px 40px rgba(255,136,0,0.22)",
//   },
// }));

const WordCarouselBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== "currentWidth",
})(({ theme, currentWidth }) => ({
  display: "inline-block",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  animation: `${fadeInUp} 1s ease-out 0.5s both`,
  overflow: "hidden",
  whiteSpace: "nowrap",
  fontSize: "clamp(2rem, 4.2vw, 3rem)",
  fontWeight: 800,
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  letterSpacing: "-0.02em",
  height: "1em",
  position: "relative",
  width: currentWidth || "auto",
  minWidth: "auto",
  background: "linear-gradient(45deg, #F80, #FFB84D)",
  borderRadius: "8px",
  padding: "2px 10px",
  margin: "8px 4px",
  boxShadow: "0 4px 16px rgba(255, 136, 0, 0.3)",
  border: "2px solid rgba(255, 255, 255, 0.2)",
  backdropFilter: "blur(10px)",
  transition: "width 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  [theme.breakpoints.down("md")]: {
    padding: "2px 8px",
    margin: "6px auto",
    borderRadius: "6px",
    display: "block",
    width: currentWidth || "auto",
    minWidth: "auto",
    maxWidth: "280px",
    fontSize: "clamp(1.2rem, 3.5vw, 1.6rem)",
    transition: "width 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "1px 6px",
    margin: "4px auto",
    borderRadius: "5px",
    width: currentWidth || "auto",
    minWidth: "auto",
    maxWidth: "250px",
    fontSize: "clamp(1rem, 4vw, 1.3rem)",
    transition: "width 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  },
}));

const GlowingOrb = styled(Box)(({ theme }) => ({
  position: "absolute",
  width: "400px",
  height: "400px",
  borderRadius: "50%",
  background:
    "radial-gradient(circle, rgba(255, 136, 0, 0.1) 0%, transparent 70%)",
  top: "20%",
  right: "10%",
  animation: `${pulse} 4s ease-in-out infinite`,
  zIndex: 1,
  filter: "blur(40px)",
  [theme.breakpoints.down("lg")]: {
    width: "300px",
    height: "300px",
    filter: "blur(30px",
  },
  [theme.breakpoints.down("md")]: {
    width: "250px",
    height: "250px",
    filter: "blur(25px)",
    top: "10%",
    right: "5%",
  },
  [theme.breakpoints.down("sm")]: {
    width: "200px",
    height: "200px",
    filter: "blur(20px)",
  },
}));

const FeatureBox = styled(Box)(({ theme, delay = 0 }) => ({
  background: "rgba(255, 255, 255, 0.1)",
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  borderRadius: "16px",
  padding: "24px 20px",
  textAlign: "center",
  animation: `${fadeInUp} 1s ease-out ${0.6 + delay}s both`,
  transition: "all 0.3s ease",
  [theme.breakpoints.down("md")]: {
    padding: "20px 16px",
    borderRadius: "14px",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "16px 12px",
    borderRadius: "12px",
  },
  "&:hover": {
    transform: "translateY(-4px)",
    background: "rgba(255, 255, 255, 0.15)",
    boxShadow: "0 12px 32px rgba(255, 136, 0, 0.2)",
    [theme.breakpoints.down("sm")]: {
      transform: "translateY(-2px)",
    },
  },
}));

const HiddenSpan = styled("span")(({ theme }) => ({
  position: "absolute",
  visibility: "hidden",
  whiteSpace: "nowrap",
  fontSize: "clamp(2rem, 4.2vw, 3rem)",
  fontWeight: 900,
  fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
  letterSpacing: "-0.02em",

  padding: "1px 10px",
  [theme.breakpoints.down("md")]: {
    padding: "2px 8px",
    fontSize: "clamp(1.2rem, 3.5vw, 1.6rem)",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "1px 6px",
    fontSize: "clamp(1rem, 4vw, 1.3rem)",
  },
}));

const dynamicWords = [
  "More Traffic",
  "More Sales",
  "More Leads",
  "More Revenue",
  "High Rankings",
  "Top Positions",
  "Fast SEO Results",
];

const HeroSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [wordHeight, setWordHeight] = useState(0);
  const [currentWidth, setCurrentWidth] = useState("180px");
  const [isLoaded, setIsLoaded] = useState(false);
  const [leadFormOpen, setLeadFormOpen] = useState(false);
  const [isComponentReady, setIsComponentReady] = useState(false);
  const wordRef = useRef(null);
  const hiddenRef = useRef(null);

  // Duplicate first word at the end for seamless loop
  const wordsForLoop = [...dynamicWords, dynamicWords[0]];

  // Initial setup effect
  useEffect(() => {
    // Add a small delay to show skeleton briefly and prevent flash
    const timer = setTimeout(() => {
      setIsComponentReady(true);
    }, 300); // 300ms delay to show skeleton

    return () => clearTimeout(timer);
  }, []);

  // Separate effect to initialize word carousel when component is ready
  useEffect(() => {
    if (isComponentReady && wordRef.current && hiddenRef.current) {
      // Set initial height
      const height = wordRef.current.offsetHeight;
      setWordHeight(height);

      // Calculate initial width for first word (HiddenSpan already includes padding)
      hiddenRef.current.textContent = dynamicWords[0];
      // Force reflow for accurate measurement
      hiddenRef.current.offsetHeight;
      const initialWidth = hiddenRef.current.offsetWidth;
      setCurrentWidth(`${initialWidth}px`);

      // Mark as loaded
      setIsLoaded(true);
    }
  }, [isComponentReady, isMobile]);

  useEffect(() => {
    // Calculate width for all screen sizes dynamically
    if (!isLoaded || !hiddenRef.current) return;

    let targetWord;
    if (currentWordIndex === dynamicWords.length) {
      targetWord = dynamicWords[0];
    } else {
      targetWord = dynamicWords[currentWordIndex];
    }

    // Pre-calculate width slightly before the transition starts for smoother animation
    const calculateAndSetWidth = () => {
      // Update hidden element text and measure (padding already included in HiddenSpan)
      hiddenRef.current.textContent = targetWord;

      // Force a reflow to get accurate measurements
      hiddenRef.current.offsetHeight;

      const calculatedWidth = hiddenRef.current.offsetWidth;

      setCurrentWidth(`${calculatedWidth}px`);
    };

    // Small delay to ensure smooth coordination with text transition
    const timeoutId = setTimeout(calculateAndSetWidth, 50);

    return () => clearTimeout(timeoutId);
  }, [currentWordIndex, isLoaded, isMobile]);

  useEffect(() => {
    // Only start animation after component is loaded
    if (!isLoaded) return;

    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => {
        if (prev === dynamicWords.length) {
          setTimeout(() => {
            setCurrentWordIndex(1);
          }, 100);
          return prev;
        }
        return prev + 1;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [isLoaded]);

  // Handle window resize for responsive width recalculation
  useEffect(() => {
    if (!isLoaded) return;

    const handleResize = () => {
      // Recalculate width on resize with current word
      if (hiddenRef.current) {
        const currentWord =
          currentWordIndex === dynamicWords.length
            ? dynamicWords[0]
            : dynamicWords[currentWordIndex];

        hiddenRef.current.textContent = currentWord;
        hiddenRef.current.offsetHeight; // Force reflow

        const calculatedWidth = hiddenRef.current.offsetWidth;

        setCurrentWidth(`${calculatedWidth}px`);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isLoaded, currentWordIndex, isMobile]);

  // Reset transition for seamless loop
  const handleTransitionEnd = () => {
    if (currentWordIndex === dynamicWords.length) {
      setTimeout(() => {
        setCurrentWordIndex(0);
      }, 50);
    }
  };

  return (
    <OuterHeroBg>
      {/* Floating Background Elements */}
      <FloatingElement
        delay={0}
        size={isMobile ? 80 : 120}
        sx={{ top: "15%", left: "10%" }}
      />
      <FloatingElement
        delay={2}
        size={isMobile ? 60 : 80}
        sx={{ top: "25%", right: "15%" }}
      />
      <FloatingElement
        delay={4}
        size={isMobile ? 70 : 100}
        sx={{ bottom: "20%", left: "20%" }}
      />
      <FloatingElement
        delay={6}
        size={isMobile ? 50 : 60}
        sx={{ bottom: "30%", right: "25%" }}
      />

      {/* Glowing Orb */}
      {/* <GlowingOrb /> */}

      {/* Hidden element for width calculation */}
      <HiddenSpan ref={hiddenRef} aria-hidden="true" />

      <ContentWrapper>
        {!isComponentReady ? (
          <HeroSkeleton />
        ) : (
          <Box>
            <MainTitle
              variant="h2"
              component="h2"
              sx={{ mb: isSmallMobile ? 2 : 3 }}
            >
              <span>Building </span>
              <span className="highlight">Ethical Backlinks</span>
              <br />
              are the Key to Getting
              <br />
              <WordCarouselBox
                currentWidth={currentWidth}
                sx={{
                  height: wordHeight || "auto",
                }}
              >
                <Box
                  className="word-carousel-inner"
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    transition:
                      currentWordIndex === 0
                        ? "none"
                        : "transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                    transform: `translateY(-${
                      currentWordIndex * wordHeight
                    }px)`,
                  }}
                  onTransitionEnd={handleTransitionEnd}
                >
                  {wordsForLoop.map((word, idx) => (
                    <span
                      key={idx}
                      ref={idx === 0 ? wordRef : null}
                      style={{
                        display: "flex",
                        height: wordHeight || "auto",
                        lineHeight: 1.3,
                        color: "#fff",
                        whiteSpace: "nowrap",
                        fontWeight: 900,
                        textShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
                        fontSize: "inherit",
                        textAlign: "center",

                        paddingBottom: "8px",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {word}
                    </span>
                  ))}
                </Box>
              </WordCarouselBox>
            </MainTitle>

            <SubHeading variant="h5">
              Comprehensive link building solutions designed to accelerate your
              SEO growth. From managed campaigns to specialized outreach, we
              have the expertise to deliver results.
            </SubHeading>

            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <StyledButton
                variant="primary"
                onClick={() => setLeadFormOpen(true)}
              >
                <Icon icon="mdi:email" width={20} height={20} />
                Get In Touch
              </StyledButton>
            </Box>

            {/* Feature Highlights */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                },
                gap: { xs: 2, sm: 2.5, md: 3 },
                mt: { xs: 5, md: 8 },
                maxWidth: { xs: "100%", md: "900px" },
                margin: { xs: "40px auto 0", md: "64px auto 0" },
              }}
            >
              <FeatureBox delay={0}>
                <Icon
                  icon="mdi:shield-check"
                  width={isMobile ? 24 : 28}
                  height={isMobile ? 24 : 28}
                  color="#F80"
                  style={{ marginBottom: "12px" }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    color: "#fff",
                    fontWeight: 600,
                    mb: 1,
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    fontFamily:
                      "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                  }}
                >
                  100% White Hat
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "rgba(255, 255, 255, 0.8)",
                    fontSize: { xs: "0.8rem", md: "0.9rem" },
                    lineHeight: 1.5,
                  }}
                >
                  Ethical link building that follows Google guidelines
                </Typography>
              </FeatureBox>

              <FeatureBox delay={0.1}>
                <Icon
                  icon="mdi:trending-up"
                  width={isMobile ? 24 : 28}
                  height={isMobile ? 24 : 28}
                  color="#F80"
                  style={{ marginBottom: "12px" }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    color: "#fff",
                    fontWeight: 600,
                    mb: 1,
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    fontFamily:
                      "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                  }}
                >
                  Proven Results
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "rgba(255, 255, 255, 0.8)",
                    fontSize: { xs: "0.8rem", md: "0.9rem" },
                    lineHeight: 1.5,
                  }}
                >
                  Avg. 340% increase in organic traffic
                </Typography>
              </FeatureBox>

              <FeatureBox
                delay={0.2}
                sx={{
                  gridColumn: { xs: "1", sm: "1 / -1", md: "auto" },
                  maxWidth: { sm: "400px", md: "none" },
                  margin: { sm: "0 auto", md: "0" },
                }}
              >
                <Icon
                  icon="mdi:handshake"
                  width={isMobile ? 24 : 28}
                  height={isMobile ? 24 : 28}
                  color="#F80"
                  style={{ marginBottom: "12px" }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    color: "#fff",
                    fontWeight: 600,
                    mb: 1,
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    fontFamily:
                      "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                  }}
                >
                  Real Relationships
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "rgba(255, 255, 255, 0.8)",
                    fontSize: { xs: "0.8rem", md: "0.9rem" },
                    lineHeight: 1.5,
                  }}
                >
                  Genuine outreach, not automated spam
                </Typography>
              </FeatureBox>
            </Box>

            {/* Trust Indicators */}
            <Box sx={{ mt: { xs: 5, md: 8 }, textAlign: "center" }}>
              <Typography
                variant="overline"
                sx={{
                  color: "rgba(255, 255, 255, 0.6)",
                  fontSize: { xs: "0.7rem", md: "0.8rem" },
                  fontWeight: 500,
                  mb: 2,
                  display: "block",
                  letterSpacing: "1px",
                }}
              >
                Trusted by 500+ Growing Businesses
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  flexWrap: "wrap",
                  gap: { xs: 1, md: 2 },
                  px: { xs: 2, md: 0 },
                }}
              >
                {[
                  "⭐ 4.9/5 Client Rating",
                  "🚀 2.5M+ Links Built",
                  "📈 340% Avg Growth",
                ].map((stat, index) => (
                  <Box
                    key={index}
                    sx={{
                      background: "rgba(255, 255, 255, 0.1)",
                      borderRadius: { xs: "16px", md: "20px" },
                      padding: { xs: "6px 12px", md: "8px 16px" },
                      border: "1px solid rgba(255, 255, 255, 0.15)",
                      backdropFilter: "blur(10px)",
                      animation: `${fadeInUp} 1s ease-out ${
                        1.2 + index * 0.1
                      }s both`,
                      flexShrink: 0,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        color: "rgba(255, 255, 255, 0.9)",
                        fontWeight: 500,
                        fontSize: { xs: "0.7rem", md: "0.8rem" },
                        whiteSpace: "nowrap",
                      }}
                    >
                      {stat}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        )}
      </ContentWrapper>

      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
    </OuterHeroBg>
  );
};

export default HeroSection;
