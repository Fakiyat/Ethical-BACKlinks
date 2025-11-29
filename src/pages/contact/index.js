import React from 'react';
import { Box } from '@mui/material';
import SEO from '@/components/common/SEO';
import ContactHero from '@/components/contact/hero';
import ContactFormSection from '@/components/contact/formSection';
import OfficeLocationsSection from '@/components/contact/officeLocation';
import ContactFAQSection from '@/components/contact/faqSection';

const ContactPage = () => {
  return (
    <Box>
      <SEO 
        title="Contact Ethical Backlinks | Reach Out for Link Building Help"
        description="Get in touch with our link building experts. Contact us via email, live chat, or book a free consultation to discuss your SEO goals."
        canonical="/contact"
        showTitle={false}
      />
      <ContactHero />
      <ContactFormSection />
      <OfficeLocationsSection />
      <ContactFAQSection />
    </Box>
  );
};

export default ContactPage;