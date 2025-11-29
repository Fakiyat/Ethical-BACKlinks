import React from "react";
import { styled } from "@mui/material/styles";
import { Box, Container, Typography, Grid, Card } from "@mui/material";
import { Icon } from "@iconify/react";
import SEO from "@/components/common/SEO";
import ServicesHero from "../../components/services/hero/hero";
import ServicesSection from "@/components/home/services/ServicesSection";
import TrustLogosSection from "@/components/home/hero/TrustLogosSection";
import StunningFeatures from "@/components/services/servicesSection/servicesSection";
import CaseStudies from "@/components/services/caseStudies/CaseStudies";
import TestimonialsSection from "@/components/services/TestimonialsSection/TestimonialsSection";
import PricingSection from "@/components/services/PricingSection/PricingSection";
import FAQSection from "@/components/services/FAQSection/FAQSection";
import BottomBanner from "@/components/services/BottomBanner/BottomBanner";
import WhyChooseUsSection from "@/components/services/whyChooseUs/WhyChooseUsSection";
import { LeadFormTrigger } from "../../components/common/LeadForm";

// Global responsive wrapper for the services page
// const ResponsiveWrapper = styled(Box)(({ theme }) => ({
//   width: "100%",
//   overflow: "hidden",
//   "& .MuiContainer-root": {
//     paddingLeft: theme.spacing(3),
//     paddingRight: theme.spacing(3),
//     [theme.breakpoints.down("md")]: {
//       paddingLeft: theme.spacing(2),
//       paddingRight: theme.spacing(2),
//     },
//     [theme.breakpoints.down("sm")]: {
//       paddingLeft: theme.spacing(1.5),
//       paddingRight: theme.spacing(1.5),
//     },
//   },
//   // Ensure all sections have proper responsive margins
//   "& section, & > div": {
//     "&:not(:last-child)": {
//       marginBottom: theme.spacing(5),
//       [theme.breakpoints.down("lg")]: {
//         marginBottom: theme.spacing(8),
//       },
//       [theme.breakpoints.down("md")]: {
//         marginBottom: theme.spacing(6),
//       },
//       [theme.breakpoints.down("sm")]: {
//         marginBottom: theme.spacing(4),
//       },
//     },
//   },
// }));

const ServiceSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(12, 0),
  background: "#fff",
  [theme.breakpoints.down("lg")]: {
    padding: theme.spacing(10, 0),
  },
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(8, 0),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(6, 0),
  },
}));

const DetailCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(4),
  height: "100%",
  borderRadius: 24,
  border: "1px solid rgba(0, 105, 67, 0.1)",
  background: "#fff",
  transition: "all 0.3s ease",
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(3),
    borderRadius: 20,
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(2.5),
    borderRadius: 16,
  },
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: "0 20px 40px rgba(0, 105, 67, 0.1)",
    [theme.breakpoints.down("sm")]: {
      transform: "translateY(-4px)",
    },
  },
}));

const Services = () => {
  // const serviceDetails = [
  //   {
  //     icon: "mdi:link-variant",
  //     title: "Guest Post Outreach",
  //     description:
  //       "Build relationships with authoritative sites and secure high-quality guest posting opportunities.",
  //   },
  //   {
  //     icon: "mdi:chart-line",
  //     title: "Competitor Analysis",
  //     description:
  //       "Comprehensive analysis of competitor backlink profiles to identify opportunities.",
  //   },
  //   {
  //     icon: "mdi:file-document",
  //     title: "Content Creation",
  //     description:
  //       "High-quality, SEO-optimized content that attracts natural backlinks.",
  //   },
  //   {
  //     icon: "mdi:magnify",
  //     title: "Technical SEO",
  //     description:
  //       "In-depth technical audits and optimization for better search visibility.",
  //   },
  //   {
  //     icon: "mdi:bullseye-arrow",
  //     title: "Targeted Link Building",
  //     description:
  //       "Strategic outreach to industry-relevant websites and influencers.",
  //   },
  //   {
  //     icon: "mdi:chart-box",
  //     title: "Performance Tracking",
  //     description:
  //       "Regular reporting and analytics to measure campaign success.",
  //   },
  // ];

  return (
    <>
      {/* <ResponsiveWrapper> */}
      <SEO
        title="Ethical Link Building Services | Our Solutions"
        description="Discover our full suite of ethical link building services. We offer manual outreach, guest posting, saas link building, and more to get your site the backlinks it deserves."
        canonical="/services"
        showTitle={false}
      />
      <ServicesHero />

      {/* Main Content Sections with responsive spacing */}
      <StunningFeatures />
      <TrustLogosSection />
      <WhyChooseUsSection />
      <CaseStudies />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <BottomBanner />

      {/* <ServiceSection>
       <Container maxWidth="lg">
         <Grid container spacing={4}>
           {serviceDetails.map((service, index) => (
             <Grid item xs={12} md={6} lg={4} key={index}>
               <DetailCard>
                 <Icon 
                   icon={service.icon} 
                   width={40} 
                   height={40} 
                   color="#006943" 
                   style={{ marginBottom: '20px' }}
                 />
                 <Typography 
                   variant="h5" 
                   sx={{ 
                     color: '#006943', 
                     fontWeight: 600,
                     mb: 2 
                   }}
                 >
                   {service.title}
                 </Typography>
                 <Typography 
                   variant="body1" 
                   sx={{ 
                     color: 'rgba(0, 105, 67, 0.8)',
                     lineHeight: 1.6
                   }}
                 >
                   {service.description}
                 </Typography>
               </DetailCard>
             </Grid>
           ))}
         </Grid>
       </Container>
     </ServiceSection> */}

      <LeadFormTrigger />
      {/* </ResponsiveWrapper> */}
    </>
  );
};

export default Services;
