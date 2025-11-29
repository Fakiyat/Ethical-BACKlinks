import Head from 'next/head';

const SEO = ({
  title = 'Ethical Backlinks - Premium Link Building Services',
  description = 'Professional SEO link building services that drive organic traffic. Get high-quality backlinks from authoritative websites to boost your search rankings.',
  canonical,
  openGraph = {},
  twitter = {},
  structuredData,
  noIndex = false,
  additionalMeta = [],
  keywords,
  ogImage,
  ogType = 'website',
  showTitle = true
}) => {
  const siteUrl = 'https://www.ethicalbacklinks.com';
  const fullTitle = title.includes('Ethical Backlinks') ? title : `${title} | Ethical Backlinks`;
  const fullCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl;

  // Default OpenGraph data
  const defaultOG = {
    title: fullTitle,
    description,
    url: fullCanonical,
    type: ogType,
    siteName: 'Ethical Backlinks',
    image: ogImage || `${siteUrl}/logo/social.png`,
    imageAlt: 'Ethical Backlinks - Premium Link Building Services'
  };

  const ogData = { ...defaultOG, ...openGraph };

  // Default Twitter Card data
  const defaultTwitter = {
    card: 'summary_large_image',
    title: fullTitle,
    description,
    image: ogData.image,
    site: '@ethicalbacklinks'
  };

  const twitterData = { ...defaultTwitter, ...twitter };

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={fullCanonical} />

      {/* Robots */}
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
      <meta name="googlebot" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />

      {/* OpenGraph Meta Tags */}
      <meta property="og:title" content={ogData.title} />
      <meta property="og:description" content={ogData.description} />
      <meta property="og:url" content={ogData.url} />
      <meta property="og:type" content={ogData.type} />
      <meta property="og:site_name" content={ogData.siteName} />
      <meta property="og:image" content={ogData.image} />
      <meta property="og:image:alt" content={ogData.imageAlt} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content={twitterData.card} />
      <meta name="twitter:title" content={twitterData.title} />
      <meta name="twitter:description" content={twitterData.description} />
      <meta name="twitter:image" content={twitterData.image} />
      {twitterData.site && <meta name="twitter:site" content={twitterData.site} />}
      {twitterData.creator && <meta name="twitter:creator" content={twitterData.creator} />}

      {/* Additional SEO Meta Tags */}
      <meta name="author" content="Ethical Backlinks" />
      <meta name="publisher" content="Ethical Backlinks" />
      <meta name="theme-color" content="#1976d2" />
      {keywords && <meta name="keywords" content={keywords} />}

      {/* Language and Locale */}
      <meta property="og:locale" content="en_US" />
      <meta httpEquiv="content-language" content="en-US" />

      {/* Article specific meta tags */}
      {ogType === 'article' && (
        <>
          <meta property="article:publisher" content="https://www.ethicalbacklinks.com" />
          <meta property="article:section" content="Link Building" />
        </>
      )}

      {/* Additional Meta Tags */}
      {additionalMeta.map((meta, index) => (
        <meta key={index} {...meta} />
      ))}

      {/* Structured Data */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

      {/* Default Website Structured Data */}
      {!structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Ethical Backlinks",
              "url": "https://www.ethicalbacklinks.com",
              "logo": "https://www.ethicalbacklinks.com/logo/logo.png",
              "description": "Professional SEO link building services that drive organic traffic. Get high-quality backlinks from authoritative websites to boost your search rankings.",
            })
          }}
        />
      )}

      {/* Favicon and App Icons */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/logo/logo.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/logo/logo.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/logo/logo.png" />
    </Head>
  );
};

export default SEO;