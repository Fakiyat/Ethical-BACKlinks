import React, { useState, useRef } from "react";
import {
  Box,
  Container,
  Typography,
  Avatar,
  IconButton,
  useTheme,
} from "@mui/material";
import { Icon } from "@iconify/react";
import { styled, keyframes } from "@mui/material/styles";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { LeadForm } from "../../common/LeadForm";
import StyledButton from "@/components/ui/CustomButton/CustomButton";

// Clean Animations
const gentleFloat = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
`;

const slideIn = keyframes`
  from { transform: translateX(30px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`;

const glowPulse = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(255, 136, 0, 0.2); }
  50% { box-shadow: 0 0 40px rgba(255, 136, 0, 0.4); }
`;

// Styled Components
const TestimonialSection = styled(Box)(({ theme }) => ({
  background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      radial-gradient(circle at 25% 25%, rgba(5, 74, 218, 0.03) 0%, transparent 50%),
      radial-gradient(circle at 75% 75%, rgba(255, 136, 0, 0.03) 0%, transparent 50%)
    `,
    zIndex: 1,
  },
}));

const SliderContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  padding: "20px 0",
  "& .slick-track": {
    display: "flex",
    alignItems: "stretch",
  },
  "& .slick-slide": {
    padding: "0 20px",
    "& > div": {
      height: "100%",
    },
  },
  "& .slick-dots": {
    bottom: "-80px",
    "& li": {
      margin: "0 8px",
      "& button": {
        width: "12px",
        height: "12px",
        borderRadius: "50%",
        "&:before": {
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          backgroundColor: "rgba(0, 0, 0, 0.2)",
          fontSize: "0",
          transition: "all 0.3s ease",
        },
      },
      "&.slick-active button:before": {
        backgroundColor: "#F80",
        transform: "scale(1.2)",
      },
    },
  },
}));

const TestimonialCard = styled(Box)(({ theme }) => ({
  background: "rgba(255, 255, 255, 0.9)",
  backdropFilter: "blur(20px)",
  borderRadius: "32px",
  padding: "48px 32px",
  minHeight: "auto",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  position: "relative",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  animation: `${gentleFloat} 6s ease-in-out infinite`,
  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)",
  margin: "20px 0",
  "&:hover": {
    transform: "translateY(-15px)",
    boxShadow: "0 30px 60px rgba(0, 0, 0, 0.15)",
    background: "rgba(255, 255, 255, 0.95)",
    "& .testimonial-avatar": {
      transform: "scale(1.1)",
      boxShadow: "0 15px 40px rgba(255, 136, 0, 0.3)",
    },
    "& .quote-mark": {
      color: "#F80",
      transform: "scale(1.2)",
    },
  },

  [theme.breakpoints.down("md")]: {
    padding: "36px 24px",
    minHeight: "auto",
  },
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  width: "90px",
  height: "90px",
  marginBottom: "24px",
  border: "4px solid rgba(255, 136, 0, 0.2)",
  background: "linear-gradient(135deg, #054ADA, #003FC1)",
  color: "#fff",
  fontSize: "2rem",
  fontWeight: 700,
  transition: "all 0.3s ease",
  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: "-6px",
    left: "-6px",
    right: "-6px",
    bottom: "-6px",
    background: "linear-gradient(45deg, #F80, #FFB84D, #F80)",
    borderRadius: "50%",
    zIndex: -1,
    opacity: 0,
    transition: "opacity 0.3s ease",
  },
  "&:hover::before": {
    opacity: 0.3,
  },
}));

const NavigationButton = styled(IconButton)(({ theme, direction }) => ({
  position: "absolute",
  top: "50%",
  [direction]: "-100px",
  transform: "translateY(-50%)",
  zIndex: 3,
  width: "60px",
  height: "60px",
  background: "linear-gradient(135deg, #F80, #FFB84D)",
  color: "#fff",
  boxShadow: "0 10px 30px rgba(255, 136, 0, 0.3)",
  backdropFilter: "blur(10px)",
  border: "2px solid rgba(255, 255, 255, 0.2)",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #FFB84D, #F80)",
    transform: "translateY(-50%) scale(1.1)",
    boxShadow: "0 15px 40px rgba(255, 136, 0, 0.4)",
  },
  [theme.breakpoints.down("lg")]: {
    display: "none",
  },
}));

const testimonials = [
  {
    id: 1,
    name: "Sarah Williams",
    company: "Encharge",
    role: "VP of Marketing",
    review:
      "The team delivered outstanding results that completely transformed our SEO strategy. Our organic traffic increased by 2,785% and the quality of backlinks was exceptional. Professional, transparent, and highly effective.",
    avatar: "",
    metric: "+2,785%",
    duration: "37 months",
  },
  {
    id: 2,
    name: "James Mitchell",
    company: "Modash",
    role: "Growth Director",
    review:
      "Incredible results that exceeded all expectations. We saw an 806% increase in organic traffic with high-quality, relevant backlinks. The team's strategic approach and communication was outstanding throughout.",
    avatar: "",
    metric: "+806%",
    duration: "32 months",
  },
  {
    id: 3,
    name: "Priya Patel",
    company: "Social Status",
    role: "SEO Manager",
    review:
      "Finally, an agency that delivers on their promises. Our traffic grew by 733% and our domain authority improved significantly. The manual outreach approach and quality focus made all the difference.",
    avatar: "",
    metric: "+733%",
    duration: "34 months",
  },
  {
    id: 4,
    name: "Michael Chen",
    company: "MOSTLY.AI",
    role: "Marketing Lead",
    review:
      "Professional, ethical, and results-driven team. We achieved a 340% increase in organic traffic with genuine, high-authority backlinks. The reporting was transparent and the process was seamless.",
    avatar: "",
    metric: "+340%",
    duration: "11 months",
  },
  {
    id: 5,
    name: "Anna Rodriguez",
    company: "TechFlow",
    role: "Digital Marketing Director",
    review:
      "The best link building experience we've had. Fast turnaround, ethical practices, and measurable results that directly impacted our business growth. Highly recommend their services.",
    avatar: "",
    metric: "+524%",
    duration: "28 months",
  },
  {
    id: 6,
    name: "David Park",
    company: "NextGen Solutions",
    role: "Head of Marketing",
    review:
      "Outstanding execution and incredible results. Our organic visibility improved dramatically with their white-hat approach. The team became true partners in our growth journey.",
    avatar: "",
    metric: "+689%",
    duration: "42 months",
  },
];

const TestimonialsSection = () => {
  const theme = useTheme();
  const sliderRef = useRef(null);
  const [leadFormOpen, setLeadFormOpen] = useState(false);

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: "40px",
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0px",
        },
      },
    ],
  };

  const nextSlide = () => sliderRef.current?.slickNext();
  const prevSlide = () => sliderRef.current?.slickPrev();

  return (
    <TestimonialSection sx={{ py: { xs: 10, md: 16 } }}>
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 10 } }}>
          <Typography
            variant="h2"
            sx={{
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 800,
              fontSize: { xs: "2.5rem", md: "4rem", lg: "4.5rem" },
              background: "linear-gradient(45deg, #000, #054ADA, #000)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 3,
              lineHeight: 1.1,
              animation: `${slideIn} 0.8s ease-out`,
            }}
          >
            What Our Clients Say
          </Typography>

          <Typography
            variant="h5"
            sx={{
              color: "rgba(0, 0, 0, 0.7)",
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 400,
              fontSize: { xs: "1.1rem", md: "1.3rem" },
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: 1.6,
              animation: `${slideIn} 0.8s ease-out 0.2s both`,
            }}
          >
            Real results from real businesses who trusted us with their growth
          </Typography>
        </Box>

        {/* Testimonials Slider */}
        <Box
          sx={{
            position: "relative",
            mx: { xs: 2, lg: 10 },
            mb: { xs: 8, md: 10 },
          }}
        >
          {/* Navigation Arrows */}
          <NavigationButton direction="left" onClick={prevSlide}>
            <Icon icon="mdi:chevron-left" width={28} height={28} />
          </NavigationButton>
          <NavigationButton direction="right" onClick={nextSlide}>
            <Icon icon="mdi:chevron-right" width={28} height={28} />
          </NavigationButton>

          <SliderContainer>
            <Slider {...settings} ref={sliderRef}>
              {testimonials.map((testimonial, index) => (
                <Box key={testimonial.id}>
                  <TestimonialCard>
                    {/* Quote Mark */}
                    <Icon
                      icon="mdi:format-quote-open"
                      width={40}
                      height={40}
                      className="quote-mark"
                      style={{
                        color: "rgba(5, 74, 218, 0.2)",
                        position: "absolute",
                        top: "24px",
                        right: "32px",
                        transition: "all 0.3s ease",
                      }}
                    />

                    {/* Avatar */}
                    <StyledAvatar
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="testimonial-avatar"
                    >
                      {!testimonial.avatar && testimonial.name[0]}
                    </StyledAvatar>

                    {/* Metric Badge */}
                    <Box
                      sx={{
                        background: "linear-gradient(45deg, #F80, #FFB84D)",
                        color: "#fff",
                        padding: "8px 20px",
                        borderRadius: "20px",
                        fontSize: "0.9rem",
                        fontWeight: 700,
                        mb: 3,
                        animation: `${glowPulse} 3s ease-in-out infinite`,
                        animationDelay: `${index * 0.5}s`,
                      }}
                    >
                      {testimonial.metric} Growth
                    </Box>

                    {/* Review */}
                    <Typography
                      variant="body1"
                      sx={{
                        color: "rgba(0, 0, 0, 0.8)",
                        fontSize: { xs: "1rem", md: "1.1rem" },
                        lineHeight: 1.6,
                        fontStyle: "italic",
                        mb: "auto",
                        px: 1,
                        "&::before": {
                          content: '"\\201C"',
                          fontSize: "1.2em",
                          opacity: 0.5,
                        },
                        "&::after": {
                          content: '"\\201D"',
                          fontSize: "1.2em",
                          opacity: 0.5,
                        },
                      }}
                    >
                      {testimonial.review}
                    </Typography>

                    {/* Author Info */}
                    <Box sx={{ mt: 4 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontFamily:
                            "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
                          fontWeight: 700,
                          color: "#000",
                          fontSize: "1.1rem",
                          mb: 0.5,
                        }}
                      >
                        {testimonial.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#054ADA",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                          mb: 0.5,
                        }}
                      >
                        {testimonial.role}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "rgba(0, 0, 0, 0.6)",
                          fontSize: "0.85rem",
                        }}
                      >
                        {testimonial.company} • {testimonial.duration}
                      </Typography>
                    </Box>

                    {/* Star Rating */}
                    <Box sx={{ display: "flex", gap: 0.5, mt: 2 }}>
                      {[...Array(5)].map((_, i) => (
                        <Icon
                          key={i}
                          icon="mdi:star"
                          width={16}
                          height={16}
                          color="#F80"
                        />
                      ))}
                    </Box>
                  </TestimonialCard>
                </Box>
              ))}
            </Slider>
          </SliderContainer>
        </Box>

        {/* Bottom CTA */}
        <Box sx={{ textAlign: "center", mt: { xs: 6, md: 8 } }}>
          <Typography
            variant="h4"
            sx={{
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              fontWeight: 600,
              color: "#000",
              mb: 4,
              fontSize: { xs: "1.5rem", md: "2rem" },
            }}
          >
            Ready to join our success stories?
          </Typography>

          <StyledButton
            variant="primary"
            onClick={() => setLeadFormOpen(true)}
            sx={{ p: "30px, 20px" }}
          >
            Get In Touch
          </StyledButton>
        </Box>
      </Container>

      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
    </TestimonialSection>
  );
};

export default TestimonialsSection;
