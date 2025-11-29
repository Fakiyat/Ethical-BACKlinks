import Head from "next/head";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

const PageTitle = styled(Typography)(({ theme }) => ({
  fontSize: "2.5rem",
  fontWeight: 700,
  color: "#006943",
  marginBottom: theme.spacing(2),
  textAlign: "center",
  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.75rem",
  },
}));

const SEO = ({
  title = "Ethical Backlinks - SEO Services & Digital Marketing",
  description,
  showTitle = true,
  canonical,
  ogImage,
  ogType = "website",
  ogUrl,
  ogLocale,
  ogSiteName,
  twitterCard,
  twitterTitle,
  twitterDescription,
  twitterImage,
  keywords,
  additionalMeta = {},
  article = null,
  pagination = null,
  alternateLanguages = [],
  noIndex = false,
  robots = null,
}) => {
  const baseUrl = "https://www.ethicalbacklinks.com";
  const fullCanonical = canonical
    ? canonical.startsWith("http")
      ? canonical
      : `${baseUrl}${canonical}`
    : baseUrl;
  const defaultOgImage = `${baseUrl}/social.png`;
  const gscVerification = "V_c-5xA3O0pSWLvBleQCHjkkrDFN_arHRqKsLsc8idE";

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={fullCanonical} />

        {/* Keywords for SEO */}
        {keywords && <meta name="keywords" content={keywords} />}

        {/* Google Search Console Verification */}
        <meta name="google-site-verification" content={gscVerification} />

        {/* Robots Meta Tags */}
        {robots ? (
          <meta
            name="robots"
            content={`${robots.index}, ${robots.follow}, ${robots.maxSnippet}, ${robots.maxImagePreview}, ${robots.maxVideoPreview}`}
          />
        ) : (
          <meta
            name="robots"
            content={
              noIndex
                ? "noindex, nofollow"
                : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
            }
          />
        )}
        <meta
          name="googlebot"
          content={noIndex ? "noindex, nofollow" : "index, follow"}
        />
        <meta
          name="bingbot"
          content={noIndex ? "noindex, nofollow" : "index, follow"}
        />

        {/* Additional Meta Tags */}
        <meta name="revisit-after" content="1 day" />
        <meta name="rating" content="general" />
        <meta name="distribution" content="global" />
        <meta name="author" content="Ethical Backlinks" />
        <meta name="publisher" content="Ethical Backlinks" />
        <meta name="theme-color" content="#054ADA" />
        <meta name="msapplication-TileColor" content="#054ADA" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />

        {/* Language and Locale */}
        <meta name="language" content="en-US" />
        <meta property="og:locale" content={ogLocale || "en_US"} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content={ogType} />
        <meta property="og:url" content={ogUrl || fullCanonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage || defaultOgImage} />
        <meta
          property="og:image:secure_url"
          content={ogImage || defaultOgImage}
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={title} />
        <meta property="og:image:type" content="image/png" />
        <meta
          property="og:site_name"
          content={ogSiteName || "Ethical Backlinks"}
        />

        {/* Article-specific Open Graph */}
        {article && (
          <>
            <meta
              property="article:published_time"
              content={article.publishedTime}
            />
            <meta
              property="article:modified_time"
              content={article.modifiedTime}
            />
            <meta property="article:author" content={article.author} />
            <meta property="article:section" content={article.section} />
            {article.tags &&
              article.tags.map((tag, index) => (
                <meta key={index} property="article:tag" content={tag} />
              ))}
            <meta
              property="article:publisher"
              content="https://www.facebook.com/ethicalbacklinks"
            />
          </>
        )}

        {/* Twitter Cards */}
        <meta
          name="twitter:card"
          content={twitterCard || "summary_large_image"}
        />
        <meta name="twitter:site" content="@ethicalbacklinks" />
        <meta name="twitter:creator" content="@ethicalbacklinks" />
        <meta name="twitter:title" content={twitterTitle || title} />
        <meta
          name="twitter:description"
          content={twitterDescription || description}
        />
        <meta
          name="twitter:image"
          content={twitterImage || ogImage || defaultOgImage}
        />
        <meta name="twitter:image:alt" content={twitterTitle || title} />

        {/* Additional meta tags */}
        {Object.entries(additionalMeta).map(([key, value]) => (
          <meta key={key} name={key} content={value} />
        ))}

        {/* Pagination meta tags */}
        {pagination && (
          <>
            {pagination.prev && (
              <link rel="prev" href={`${baseUrl}${pagination.prev}`} />
            )}
            {pagination.next && (
              <link rel="next" href={`${baseUrl}${pagination.next}`} />
            )}
          </>
        )}

        {/* Alternate language versions */}
        {alternateLanguages.map((lang, index) => (
          <link
            key={index}
            rel="alternate"
            hrefLang={lang.hrefLang}
            href={`${baseUrl}${lang.href}`}
          />
        ))}

        {/* RSS Feed */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Ethical Backlinks RSS Feed"
          href={`${baseUrl}/feed.xml`}
        />

        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Favicon and Icons */}
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />

        {/* DNS Prefetch for performance */}
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
      </Head>

      {showTitle && (
        <Box sx={{ textAlign: "center", py: { xs: 4, md: 6 } }}>
          <PageTitle component="h1" variant="h1">
            {title.replace(" | Ethical Backlinks", "").replace(" | ", " - ")}
          </PageTitle>
        </Box>
      )}
    </>
  );
};

export default SEO;
