import React from "react";
import { Box } from "@mui/material";
import SEO from "@/components/common/SEO";
import PricingHero from "@/components/pricing/PricingHero";
import PricingSection from "@/components/pricing/pricingSection";
import FAQSection from "@/components/pricing/FAQsection";
import CTASection from "@/components/pricing/CTASection";

const PricingPage = () => {
  return (
    <Box>
      <SEO
        title="Pricing & Packages | Ethical Backlinks"
        description="Compare our link building packages to find the best fit for your business. Get transparent pricing and start building your brand's authority with us."
        canonical="/pricing"
        showTitle={false}
      />
      <PricingHero />
      <PricingSection />
      <FAQSection />
      <CTASection />
    </Box>
  );
};

export default PricingPage;
