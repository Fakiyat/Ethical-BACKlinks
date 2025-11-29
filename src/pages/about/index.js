import React from 'react';
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import SEO from '@/components/common/SEO';
import AboutHero from '@/components/about/hero';
import StatsSection from '@/components/about/statsSection';
import FounderMessage from '@/components/about/founderMessage';
import ValuesSection from '@/components/about/ValuesSection';
import MissionSection from '@/components/about/missionSection';
import AboutCTA from '@/components/about/aboutCta';

const AboutPage = () => {
  const theme = useTheme();
  
  return (
    <Box>
      <SEO 
        title="About Ethical Backlinks | Trusted Link Building Experts"
        description="We believe link building should be different. We built our agency to provide an ethical, transparent, and results-driven service that delivers real, sustainable growth."
        canonical="/about"
        showTitle={false}
      />
      <AboutHero />
      <StatsSection />
      <FounderMessage />
      <ValuesSection />
      <MissionSection />
      <AboutCTA />
    </Box>
  );
};

export default AboutPage;