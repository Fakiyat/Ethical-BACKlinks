import React from "react";
import { GetStaticProps } from "next";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Link as MuiLink,
  Divider,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import Link from "next/link";
import Header from "../components/common/Header/Header";
import Footer from "../components/common/Footer/Footer";
import SEO from "../components/common/SEO";
import { getAllPosts } from "../lib/api";

const StyledCard = styled(Card)(({ theme }) => ({
  height: "100%",
  background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
  border: "1px solid rgba(5, 74, 218, 0.1)",
  borderRadius: "16px",
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: "0 20px 40px rgba(5, 74, 218, 0.15)",
    borderColor: "rgba(5, 74, 218, 0.3)",
  },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: "1.75rem",
  fontWeight: 700,
  color: "#054ADA",
  marginBottom: theme.spacing(3),
  position: "relative",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-8px",
    left: 0,
    width: "60px",
    height: "3px",
    background: "linear-gradient(45deg, #054ADA, #003FC1)",
    borderRadius: "2px",
  },
}));

const HtmlSitemap = ({ posts }) => {
  const staticPages = [
    {
      title: "Home",
      url: "/",
      description: "Professional ethical link building services",
    },
    {
      title: "Services",
      url: "/services",
      description: "Our link building and SEO services",
    },
    {
      title: "About Us",
      url: "/about",
      description: "Learn about Ethical Backlinks team",
    },
    {
      title: "Contact",
      url: "/contact",
      description: "Get in touch with our team",
    },
    {
      title: "Blog",
      url: "/blog",
      description: "Latest SEO and link building insights",
    },
    {
      title: "Privacy Policy",
      url: "/privacy-policy",
      description: "Our privacy policy and data handling",
    },
    {
      title: "Terms of Service",
      url: "/terms-of-service",
      description: "Terms and conditions",
    },
  ];

  return (
    <>
      <title>
        Ethical Backlinks | SEO & Link Building for Expanding Brands
      </title>
      <meta
        name="description"
        content="Professional ethical link building services that drive real results. Get high-quality backlinks from authoritative websites to boost your search rankings and organic traffic."
      />

      <link rel="canonical" href="https://ethicalbacklinks.com/" />

      <Header />

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="h1"
            component="h1"
            sx={{
              fontSize: { xs: "2rem", md: "2.75rem" },
              fontWeight: 700,
              color: "#1a1a1a",
              mb: 2,
            }}
          >
            HTML Sitemap
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "1.1rem", md: "1.25rem" },
              color: "#666",
              fontWeight: 400,
              lineHeight: 1.6,
            }}
          >
            Complete directory of all pages and blog posts on Ethical Backlinks
          </Typography>
        </Box>

        {/* Static Pages Section */}
        <Box sx={{ mb: 8 }}>
          <SectionTitle variant="h2">Main Pages</SectionTitle>
          <Grid container spacing={3}>
            {staticPages.map((page, index) => (
              <Grid item xs={12} md={6} lg={4} key={index}>
                <StyledCard>
                  <CardContent sx={{ p: 3 }}>
                    <Link href={page.url} passHref legacyBehavior>
                      <MuiLink
                        sx={{
                          textDecoration: "none",
                          "&:hover": { textDecoration: "none" },
                        }}
                      >
                        <Typography
                          variant="h3"
                          sx={{
                            fontSize: "1.25rem",
                            fontWeight: 600,
                            color: "#054ADA",
                            mb: 1,
                            "&:hover": { color: "#003FC1" },
                          }}
                        >
                          {page.title}
                        </Typography>
                      </MuiLink>
                    </Link>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#666",
                        lineHeight: 1.5,
                        fontSize: "0.95rem",
                      }}
                    >
                      {page.description}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#888",
                        mt: 2,
                        display: "block",
                        fontSize: "0.85rem",
                      }}
                    >
                      ethicalbacklinks.com{page.url}
                    </Typography>
                  </CardContent>
                </StyledCard>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Divider sx={{ my: 6, borderColor: "rgba(5, 74, 218, 0.1)" }} />

        {/* Blog Posts Section */}
        <Box>
          <SectionTitle variant="h2">
            Blog Posts ({posts?.length || 0})
          </SectionTitle>
          {posts && posts.length > 0 ? (
            <Grid container spacing={3}>
              {posts.map((post, index) => (
                <Grid item xs={12} md={6} lg={4} key={post.id || index}>
                  <StyledCard>
                    <CardContent sx={{ p: 3 }}>
                      <Link href={`/blog/${post.slug}`} passHref legacyBehavior>
                        <MuiLink
                          sx={{
                            textDecoration: "none",
                            "&:hover": { textDecoration: "none" },
                          }}
                        >
                          <Typography
                            variant="h3"
                            sx={{
                              fontSize: "1.1rem",
                              fontWeight: 600,
                              color: "#054ADA",
                              mb: 1,
                              lineHeight: 1.4,
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                              "&:hover": { color: "#003FC1" },
                            }}
                          >
                            {post.title?.rendered || post.title}
                          </Typography>
                        </MuiLink>
                      </Link>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#666",
                          lineHeight: 1.5,
                          mb: 2,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          fontSize: "0.9rem",
                        }}
                        dangerouslySetInnerHTML={{
                          __html:
                            post.excerpt?.rendered?.replace(/<[^>]*>/g, "") ||
                            post.excerpt?.replace(/<[^>]*>/g, "") ||
                            "SEO and link building insights",
                        }}
                      />
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Typography
                          variant="caption"
                          sx={{
                            color: "#888",
                            fontSize: "0.85rem",
                          }}
                        >
                          {post.date
                            ? new Date(post.date).toLocaleDateString()
                            : ""}
                        </Typography>
                        {post.categories && post.categories.length > 0 && (
                          <Typography
                            variant="caption"
                            sx={{
                              color: "#054ADA",
                              fontSize: "0.8rem",
                              fontWeight: 500,
                            }}
                          >
                            {post.categories[0]?.name || ""}
                          </Typography>
                        )}
                      </Box>
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#888",
                          mt: 1,
                          display: "block",
                          fontSize: "0.8rem",
                        }}
                      >
                        ethicalbacklinks.com/blog/{post.slug}
                      </Typography>
                    </CardContent>
                  </StyledCard>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box sx={{ textAlign: "center", py: 4 }}>
              <Typography variant="body1" sx={{ color: "#666" }}>
                No blog posts found. Check back later for SEO and link building
                insights.
              </Typography>
            </Box>
          )}
        </Box>

        <Box
          sx={{
            mt: 8,
            p: 4,
            background: "linear-gradient(135deg, #f8f9fa, #e9ecef)",
            borderRadius: "16px",
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontSize: "1.25rem",
              fontWeight: 600,
              color: "#1a1a1a",
              mb: 2,
            }}
          >
            Additional Resources
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Link href="/sitemap.xml" passHref legacyBehavior>
                <MuiLink
                  sx={{
                    color: "#054ADA",
                    textDecoration: "none",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  XML Sitemap →
                </MuiLink>
              </Link>
              <Typography
                variant="caption"
                sx={{ display: "block", color: "#666", mt: 0.5 }}
              >
                Machine-readable sitemap for search engines
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Link href="/robots.txt" passHref legacyBehavior>
                <MuiLink
                  sx={{
                    color: "#054ADA",
                    textDecoration: "none",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  Robots.txt →
                </MuiLink>
              </Link>
              <Typography
                variant="caption"
                sx={{ display: "block", color: "#666", mt: 0.5 }}
              >
                Crawling instructions for search engine bots
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Container>

      <Footer />
    </>
  );
};

export const getStaticProps = async () => {
  try {
    const postsData = await getAllPosts(1, 100); // Get first 100 posts
    const posts = postsData?.posts || [];

    return {
      props: {
        posts,
      },
      revalidate: 3600, // Revalidate every hour
    };
  } catch (error) {
    console.error("Error fetching posts for HTML sitemap:", error);
    return {
      props: {
        posts: [],
      },
      revalidate: 3600,
    };
  }
};

export default HtmlSitemap;
