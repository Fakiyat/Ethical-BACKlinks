import React from "react";

const StructuredData = ({
  type = "website",
  title,
  description,
  url,
  images = [],
  datePublished,
  dateModified,
  author,
  organizationName = "Ethical Backlinks",
  organizationUrl = "https://ethicalbacklinks.com",
  organizationLogo = "https://ethicalbacklinks.com/logo/logo.png",
}) => {
  // Build all schemas
  const schemas = [];

  // 1. Organization Schema (always include)
  schemas.push({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: organizationName,
    url: organizationUrl,
    logo: organizationLogo,
    description:
      "Professional ethical link building services that drive real results. Get high-quality backlinks from authoritative websites to boost your search rankings and organic traffic.",
    sameAs: [
      "https://www.facebook.com/ethicalbacklinks",
      "https://www.twitter.com/ethicalbacklinks",
      "https://www.linkedin.com/company/ethicalbacklinks",
    ],
  });

  // 2. Website Schema (always include)
  schemas.push({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: organizationName,
    url: organizationUrl,
    description:
      "Premium ethical link building and SEO services for growing businesses",
    publisher: {
      "@type": "Organization",
      name: organizationName,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${organizationUrl}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  });

  // 3. Service Schema (always include)
  schemas.push({
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Link Building Services",
    description: "Professional ethical link building and SEO services",
    provider: {
      "@type": "Organization",
      name: organizationName,
      url: organizationUrl,
    },
    serviceType: "SEO and Link Building",
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Link Building Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Manual Link Building",
            description: "High-quality manual link building services",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Guest Posting",
            description:
              "Professional guest posting on high-authority websites",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Link Audit",
            description: "Comprehensive backlink profile analysis and audit",
          },
        },
      ],
    },
  });

  // 4. FAQ Schema (homepage only)
  if (type === "homepage") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What are ethical backlinks?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ethical backlinks are high-quality links acquired through legitimate means such as creating valuable content, building relationships, and providing genuine value to other websites and their audiences.",
          },
        },
        {
          "@type": "Question",
          name: "How long does it take to see results from link building?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Link building results typically become visible within 2-6 months, depending on your website's current authority, competition, and the quality of links acquired.",
          },
        },
        {
          "@type": "Question",
          name: "What makes your link building service different?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We focus on ethical, white-hat link building techniques that provide long-term value. Our approach includes manual outreach, relationship building, and creating high-quality content that naturally attracts backlinks.",
          },
        },
      ],
    });
  }

  // 5. Blog Schema (blog pages only)
  if (type === "blog") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Blog",
      name: `${organizationName} Blog`,
      description:
        "Expert insights on link building, SEO, and digital marketing",
      url: `${organizationUrl}/blog`,
      publisher: {
        "@type": "Organization",
        name: organizationName,
        logo: {
          "@type": "ImageObject",
          url: organizationLogo,
        },
      },
      inLanguage: "en-US",
    });
  }

  // 6. Article Schema (article pages only)
  if (type === "article" && title && datePublished) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: title,
      description: description,
      image: images,
      datePublished: datePublished,
      dateModified: dateModified || datePublished,
      author: {
        "@type": "Person",
        name: author || "Ethical Backlinks Team",
        url: `${organizationUrl}/about`,
      },
      publisher: {
        "@type": "Organization",
        name: organizationName,
        logo: {
          "@type": "ImageObject",
          url: organizationLogo,
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
    });
  }

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
          suppressHydrationWarning
        />
      ))}
    </>
  );
};

export default StructuredData;
