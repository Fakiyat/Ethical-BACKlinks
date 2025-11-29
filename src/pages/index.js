import HeroSection from "@/components/home/hero/hero";
import ServicesSection from "@/components/home/services/ServicesSection";
import InteractiveSection from "@/components/home/cta/cta";
import ProcessSection from "@/components/home/ourProcess/process";
import ComparisonSection from "@/components/home/comparison/ComparisonSection";
import SearchTrafficSection from "@/components/home/search-traffic/SearchTrafficSection";
import TrustLogosSection from "@/components/home/hero/TrustLogosSection";
import SEO from "@/components/common/SEO";
import StructuredData from "@/components/common/StructuredData";

export default function Home() {
  return (
    <div>
      {/* SEO Component - handles meta tags ONLY, no structured data */}
      <SEO
        title="Ethical Backlinks | SEO & Link Building for Expanding Brands"
        description="Professional ethical link building services that drive real results. Get high-quality backlinks from authoritative websites to boost your search rankings and organic traffic."
        canonical="/"
        showTitle={false}
      />

      {/* StructuredData Component - handles ALL JSON-LD schemas */}
      <StructuredData
        type="homepage"
        title="Ethical Backlinks - Premium SEO Link Building Services"
        description="Professional ethical link building services that drive real results. Get high-quality backlinks from authoritative websites to boost your search rankings and organic traffic."
        url="https://ethicalbacklinks.com"
        images={[
          {
            url: "https://ethicalbacklinks.com/og-image.jpg",
            width: 1200,
            height: 630,
            alt: "Ethical Backlinks SEO Services",
          },
        ]}
      />

      <HeroSection />
      <TrustLogosSection />
      <ServicesSection />
      <ProcessSection />
      <InteractiveSection />
      <ComparisonSection />
      <SearchTrafficSection />
    </div>
  );
}
