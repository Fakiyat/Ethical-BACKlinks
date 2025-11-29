import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Alert,
  Chip,
  Button,
  Card,
  CardContent,
  CardMedia,
  CircularProgress,
  Skeleton,
} from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import { Icon } from "@iconify/react";
import { useRouter } from "next/router";
import SEO from "@/components/common/SEO";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import SubscriptionModal from "@/components/common/SubscriptionModal";
import StyledButton from "@/components/ui/CustomButton/CustomButton";
import Image from "next/image";

/* -------------------- ANIMATIONS -------------------- */

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const floatY = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-18px); }
`;

const waveFlow = keyframes`
  0% { background-position: 0% 0%; }
  50% { background-position: -200% 0%; }
  100% { background-position: 0% 0%; }
`;

const fadeSlideUp = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: translateY(0); }
`;
const shineFlow = keyframes`
  0% { background-position: -100% 0; }
  60% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
`;
/* -------------------- STYLED COMPONENTS -------------------- */

const CurveLayer = styled("div")(({ theme }) => ({
  position: "absolute",
  width: "160%",
  height: "180px",
  left: "-30%",
  bottom: "-60px",
  background:
    "radial-gradient(60% 120% at 50% 100%, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 100%)",
  zIndex: 0,
  filter: "blur(20px)",
  opacity: 0.4,
}));

const CurveLayer2 = styled(CurveLayer)({
  bottom: "-95px",
  opacity: 0.25,
  filter: "blur(35px)",
});

const CurveLayer3 = styled(CurveLayer)({
  bottom: "-130px",
  opacity: 0.18,
  filter: "blur(45px)",
});

/** Hero wrapper */
const HeroSection = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  /* Smooth curve bottom */
  borderBottomLeftRadius: "90px",
  borderBottomRightRadius: "90px",

  /* Background (keep your theme) */
  background: "#020617",

  /* Default Desktop Height */
  paddingTop: "140px",
  paddingBottom: "160px",
  minHeight: "780px",

  /* Soft shadow */
  boxShadow: "0 25px 60px rgba(0,0,0,0.55)",

  /* Grain + Vignette */
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "url('/textures/grain.png'), radial-gradient(circle at 50% 0%, rgba(255,255,255,0.06), transparent 55%)",
    opacity: 0.25,
    pointerEvents: "none",
    zIndex: 1,
    mixBlendMode: "overlay",
  },

  "&::after": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(circle at center, transparent 58%, rgba(0,0,0,0.42) 100%)",
    pointerEvents: "none",
    zIndex: 1,
  },

  /* ==========================
     RESPONSIVENESS
     ========================== */

  /* Large Laptop 1200px–1500px */
  [theme.breakpoints.down("lg")]: {
    paddingTop: "130px",
    paddingBottom: "150px",
    minHeight: "720px",
    borderBottomLeftRadius: "80px",
    borderBottomRightRadius: "80px",
  },

  /* Tablet (md → below 900px) */
  [theme.breakpoints.down("md")]: {
    paddingTop: "110px",
    paddingBottom: "120px",
    minHeight: "640px",
    borderBottomLeftRadius: "60px",
    borderBottomRightRadius: "60px",
  },

  /* Mobile Landscape 600–900px */
  [theme.breakpoints.down("sm")]: {
    paddingTop: "95px",
    paddingBottom: "100px",
    minHeight: "520px",
    borderBottomLeftRadius: "40px",
    borderBottomRightRadius: "40px",
  },

  /* Small Mobile (iPhone SE) */
  "@media (max-width: 420px)": {
    paddingTop: "80px",
    paddingBottom: "90px",
    minHeight: "480px",
    borderBottomLeftRadius: "28px",
    borderBottomRightRadius: "28px",
  },

  /* Ultra-wide screens */
  "@media (min-width: 1800px)": {
    minHeight: "900px",
    paddingTop: "180px",
    paddingBottom: "200px",
    borderBottomLeftRadius: "110px",
    borderBottomRightRadius: "110px",
  },
}));

const TitleShine = styled("div")({
  position: "absolute",
  inset: 0,
  background:
    "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.14) 50%, transparent 100%)",
  backgroundSize: "200% 200%",
  animation: "shineFlow 4s ease-in-out infinite",
  pointerEvents: "none",
  zIndex: 3,
  mixBlendMode: "overlay",
});

/** Gradient blobs */
const Blob = styled(Box)(({ theme }) => ({
  position: "absolute",
  width: 420,
  height: 420,
  borderRadius: "50%",
  filter: "blur(120px)",
  opacity: 0.45,
  animation: `${floatY} 9s ease-in-out infinite alternate`,

  "&.blob-1": {
    background: "#3b82f6",
    top: -120,
    left: -160,
  },
  "&.blob-2": {
    background: "#f97316",
    bottom: -140,
    right: -160,
    animationDelay: "2s",
  },
}));

/** Vector lines (optional asset, safe if missing) */
// const VectorLines = styled("img")({
//   position: "absolute",
//   width: "200%",
//   opacity: 0.12,
//   top: -80,
//   left: "-30%",
//   pointerEvents: "none",
// });

/** Rotating globe */
// const Globe = styled("img")({
//   width: 320,
//   maxWidth: "70vw",
//   opacity: 0.22,
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   animation: "rotate-globe 26s linear infinite",
//   zIndex: 1,
// });

/** Glow ring accents */
// const GlowRing = styled(Box)(
//   ({ size = 380, top, left, right, bottom, delay = 0 }) => ({
//     position: "absolute",
//     width: size,
//     height: size,
//     borderRadius: "50%",
//     background:
//       "radial-gradient(circle, rgba(248, 250, 252,0.18) 0%, rgba(15,23,42,0) 70%)",
//     filter: "blur(90px)",
//     animation: `${floatY} 14s ease-in-out ${delay}s infinite`,
//     top,
//     left,
//     right,
//     bottom,
//     pointerEvents: "none",
//   })
// );

/** Animated wave lines */
const WaveLine = styled(Box)(({ top, opacity = 0.25, delay = 0 }) => ({
  position: "absolute",
  left: 0,
  right: 0,
  top,
  height: 140,
  background:
    'url(\'data:image/svg+xml,%3Csvg width="100%25" height="100%25" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0,80 C250,140 450,20 800,90 C1200,190 1500,0 1800,80" stroke="rgba(148,163,184,0.35)" stroke-width="2" fill="transparent"/%3E%3C/svg%3E\')',
  backgroundSize: "200% 200%",
  opacity,
  animation: `${waveFlow} 11s ease-in-out ${delay}s infinite`,
  pointerEvents: "none",
}));

/** Hero title */
const HeroTitle = styled(Typography)(({ theme }) => ({
  fontSize: "clamp(2.6rem, 6vw, 4.4rem)",
  fontWeight: 900,
  color: "#f9fafb",
  textAlign: "center",
  lineHeight: 1.05,
  letterSpacing: "-0.03em",
  marginTop: theme.spacing(1),
  animation: `${fadeSlideUp} 0.9s ease-out`,
}));

/** Highlighted span */
const Highlight = styled("span")({
  background: "linear-gradient(90deg, #f97316, #fde047)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: 900,
});

/** Blog cards */
const BlogCard = styled(Card)(({ theme }) => ({
  height: "100%",
  borderRadius: 40,
  overflow: "hidden",
  background: "rgba(19, 44, 102, 0.52)",

  boxShadow: "0 18px 45px rgba(15,23,42,0.55)",
  transition:
    "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
  position: "relative",
  cursor: "pointer",

  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-100%",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(102, 82, 253, 0.16), transparent)",
    transition: "left 0.6s ease",
    zIndex: 1,
  },

  "&:hover": {
    transform: "translateY(-10px) scale(1.01)",
    boxShadow: "0 24px 70px rgba(15,23,42,0.8)",
    borderColor: "rgba(248,250,252,0.3)",

    "&::before": {
      left: "100%",
    },
  },
}));

const CategoryChip = styled(Chip)(({ theme }) => ({
  background: "linear-gradient(135deg, #f97316, #facc15)",
  color: "#000000ff",
  fontWeight: 600,
  fontSize: "0.75rem",
  height: 26,
  borderRadius: 999,
  "& .MuiChip-label": {
    padding: "0 10px",
  },
}));

const ReadTimeChip = styled(Chip)(({ theme }) => ({
  color: "#e5e7eb",
  fontWeight: 500,
  fontSize: "0.75rem",
  height: 26,
  borderRadius: 999,
  border: "2px solid rgba(174, 173, 173, 0.25)",
}));

/** Skeleton card */
const LoadingCard = () => (
  <Card sx={{ borderRadius: 2.5, overflow: "hidden", height: "100%" }}>
    <Skeleton variant="rectangular" height={220} />
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
        <Skeleton variant="rounded" width={80} height={26} />
        <Skeleton variant="rounded" width={80} height={26} />
      </Box>
      <Skeleton variant="text" sx={{ fontSize: "1.1rem", mb: 1 }} />
      <Skeleton variant="text" sx={{ fontSize: "1.1rem", mb: 2 }} />
      <Skeleton variant="text" sx={{ fontSize: "0.9rem", mb: 1 }} />
      <Skeleton variant="text" sx={{ fontSize: "0.9rem", mb: 3 }} />
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Skeleton variant="circular" width={30} height={30} />
        <Box sx={{ flex: 1 }}>
          <Skeleton variant="text" width={100} sx={{ fontSize: "0.8rem" }} />
          <Skeleton variant="text" width={80} sx={{ fontSize: "0.8rem" }} />
        </Box>
      </Box>
    </CardContent>
  </Card>
);

/* -------------------- HELPERS -------------------- */

const stripHtml = (html) => {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, "").substring(0, 150) + "...";
};

const calculateReadTime = (content) => {
  if (!content) return "3 min read";
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  const readTime = Math.ceil(wordCount / wordsPerMinute);
  return `${readTime} min read`;
};

const formatDate = (dateString) => {
  if (!dateString) return "Recent";
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const formatPost = (post) => {
  try {
    if (!post || !post.slug) {
      console.warn("Invalid post data:", post);
      return null;
    }

    const featuredImage =
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop";

    const category =
      post._embedded?.["wp:term"]?.[0]?.[0]?.name || "Link Building";

    // Filter out uncategorized posts
    if (category && typeof category === "string") {
      const lowerCategory = category.toLowerCase();
      if (
        lowerCategory === "uncategorized" ||
        lowerCategory === "uncategorised"
      )
        return null;
    }

    const author = post._embedded?.author?.[0];
    const authorName = author?.name || "LinkBuilder Team";

    return {
      id: post.id,
      title: post.title?.rendered || "Untitled Post",
      slug: post.slug,
      excerpt: stripHtml(post.excerpt?.rendered),
      content: post.content?.rendered || "",
      image: featuredImage,
      date: formatDate(post.date),
      category,
      categoryId: post._embedded?.["wp:term"]?.[0]?.[0]?.id || null,
      readTime: calculateReadTime(post.content?.rendered),
      authorName,
      link: `/blog/${post.slug}`,
    };
  } catch (error) {
    console.error("Error formatting post:", error, post);
    return null;
  }
};

/* -------------------- CARD COMPONENT -------------------- */

const RegularPostCard = ({ post, index = 0, onClick }) => (
  <BlogCard
    onClick={() => onClick?.(post)}
    sx={{
      animation: `${fadeInUp} 0.5s ease-out ${index * 0.08}s both`,
    }}
  >
    <CardMedia
      component="img"
      height="220"
      image={post.image}
      alt={post.title}
      sx={{
        transition: "transform 0.4s ease",
        objectFit: "cover",
        "&:hover": {
          transform: "scale(1.04)",
        },
      }}
      onError={(e) => {
        e.target.src =
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop";
      }}
    />
    <CardContent sx={{ p: 3, position: "relative", zIndex: 2 }}>
      <Box sx={{ display: "flex", gap: 1, mb: 2, flexWrap: "wrap" }}>
        <CategoryChip label={post.category} size="small" />
        <ReadTimeChip label={post.readTime} size="small" />
      </Box>

      <Typography
        variant="h6"
        component="h3"
        sx={{
          fontWeight: 700,
          fontSize: "1.1rem",
          lineHeight: 1.35,
          mb: 1.5,
          color: "#e5e7eb",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          minHeight: "2.7em",
        }}
      >
        {post.title}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: "#9ca3af",
          fontSize: "0.9rem",
          mb: 2.5,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          minHeight: "2.5em",
        }}
      >
        {post.excerpt}
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mt: "auto",
        }}
      >
        <Typography
          variant="caption"
          sx={{ color: "#9ca3af", textTransform: "uppercase" }}
        >
          {post.date}
        </Typography>
        <Icon
          icon="mdi:arrow-right"
          width={20}
          height={20}
          style={{
            color: "#f97316",
            transition: "transform 0.3s ease",
          }}
        />
      </Box>
    </CardContent>
  </BlogCard>
);

/* -------------------- MAIN PAGE -------------------- */

const WordPressBlogPage = () => {
  const router = useRouter();
  const { page = 1, category } = router.query;
  const currentPage = parseInt(page);
  const initialCategory = category ? Number(category) : null;

  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [subscriptionModalOpen, setSubscriptionModalOpen] = useState(false);

  const loadMoreRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  /* -------- Initial fetch: posts page 1 + categories -------- */
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [postsResponse, categoriesResponse] = await Promise.all([
          fetch("/api/posts?page=1&per_page=6")
            .then((res) => {
              if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
              return res.json();
            })
            .catch((err) => {
              console.error("Error fetching posts:", err);
              return {
                posts: [],
                pagination: {
                  currentPage: 1,
                  totalPages: 0,
                  totalPosts: 0,
                  hasMore: false,
                },
              };
            }),
          fetch("/api/categories")
            .then((res) => {
              if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
              return res.json();
            })
            .catch(() => []),
        ]);

        const formattedPosts = (postsResponse?.posts || [])
          .map(formatPost)
          .filter(Boolean);

        setPosts(formattedPosts);

        setPagination(
          postsResponse?.pagination || {
            currentPage: 1,
            totalPages: 0,
            totalPosts: 0,
            hasMore: false,
          }
        );

        const filteredCategories = (
          Array.isArray(categoriesResponse) ? categoriesResponse : []
        )
          .filter((cat) => {
            if (!cat || !cat.name) return false;
            const lowerName = cat.name.toLowerCase();
            return (
              lowerName !== "uncategorized" && lowerName !== "uncategorised"
            );
          })
          .slice(0, 10);

        setCategories(filteredCategories);

        if (formattedPosts.length === 0) {
          setError(
            "No blog posts available at the moment. Please check back later."
          );
        }
      } catch (err) {
        console.error("Error fetching blog data:", err);
        setError("Failed to load blog posts. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);
  //Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        if (searchQuery) params.set("search", searchQuery);
        else params.delete("search");
        window.history.replaceState(
          {},
          "",
          `${window.location.pathname}?${params}`
        );
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  /* -------- Derive filteredPosts whenever posts or selectedCategory changes -------- */
  useEffect(() => {
    let result = [...posts];

    if (selectedCategory) {
      result = result.filter((post) => post.categoryId === selectedCategory);
    }
    // search filter (debounced)
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (post) =>
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.category.toLowerCase().includes(q)
      );
    }

    setFilteredPosts(result);
  }, [posts, selectedCategory, debouncedSearch]);

  /* -------- Load more posts (for infinite scroll) -------- */
  const loadMorePosts = useCallback(async () => {
    if (!pagination?.hasMore || loadingMore || selectedCategory) return;

    try {
      setLoadingMore(true);
      const nextPage = pagination.currentPage + 1;
      const response = await fetch(`/api/posts?page=${nextPage}&per_page=6`);
      const result = await response.json();

      const newPosts = (result.posts || []).map(formatPost).filter(Boolean);
      setPosts((prev) => [...prev, ...newPosts]);
      setPagination(result.pagination);
    } catch (err) {
      console.error("Error loading more posts:", err);
      setError("Failed to load more posts. Please try again.");
    } finally {
      setLoadingMore(false);
    }
  }, [pagination, loadingMore, selectedCategory]);

  /* -------- IntersectionObserver for infinite scroll -------- */
  useEffect(() => {
    if (!loadMoreRef.current) return;
    if (!pagination?.hasMore || selectedCategory) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          loadMorePosts();
        }
      },
      {
        root: null,
        rootMargin: "200px 0px",
        threshold: 0,
      }
    );

    observer.observe(loadMoreRef.current);

    return () => observer.disconnect();
  }, [pagination?.hasMore, selectedCategory, loadMorePosts]);

  useEffect(() => {
    if (router.query.search) {
      setSearchQuery(router.query.search);
      setDebouncedSearch(router.query.search);
    }
  }, [router.query.search]);

  /* -------- Handlers -------- */

  const handlePostClick = (post) => {
    if (typeof window !== "undefined") {
      window.location.href = post.link;
    }
  };

  const handleSubscribe = () => {
    setSubscriptionModalOpen(true);
  };

  const handleCategoryFilter = (categoryId) => {
    setSelectedCategory((prev) => (prev === categoryId ? null : categoryId));
  };

  const handleShowAll = () => {
    setSelectedCategory(null);
  };

  /* -------- Error state if nothing loaded -------- */
  if (error && posts.length === 0 && !loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Alert
          severity="error"
          sx={{
            borderRadius: 2,
            fontSize: "1rem",
          }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => window.location.reload()}
            >
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Container>
    );
  }

  /* -------- SEO helpers -------- */

  const generatePaginationMeta = () => {
    if (!pagination) return {};

    const paginationMeta = {};
    const basePath = selectedCategory
      ? `/blog?category=${selectedCategory}`
      : "/blog";

    if (currentPage > 1) {
      paginationMeta.prev =
        currentPage === 2
          ? basePath
          : `${basePath}${basePath.includes("?") ? "&" : "?"}page=${
              currentPage - 1
            }`;
    }

    if (pagination.hasMore) {
      paginationMeta.next = `${basePath}${
        basePath.includes("?") ? "&" : "?"
      }page=${currentPage + 1}`;
    }

    return paginationMeta;
  };

  const paginationMeta = generatePaginationMeta();

  const generateBlogListingSchema = () => ({
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Ethical Backlinks Blog",
    description:
      "Expert insights on link building, SEO strategies, and digital marketing best practices.",
    url: "https://www.ethicalbacklinks.com/blog",
    publisher: {
      "@type": "Organization",
      name: "Ethical Backlinks",
      logo: {
        "@type": "ImageObject",
        url: "https://www.ethicalbacklinks.com/logo/logo.png",
      },
    },
    blogPost: filteredPosts.slice(0, 10).map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `https://www.ethicalbacklinks.com${post.link}`,
      datePublished: post.date,
      author: {
        "@type": "Person",
        name: post.authorName,
      },
      image: post.image,
    })),
  });

  const selectedCategoryName = selectedCategory
    ? categories.find((cat) => cat.id === selectedCategory)?.name
    : null;

  /* -------------------- RENDER -------------------- */

  return (
    <Box sx={{ bgcolor: "#020617", minHeight: "100vh" }}>
      <SEO
        title={
          selectedCategoryName
            ? `${selectedCategoryName} Articles | Ethical Backlinks Blog`
            : "Ethical Backlinks Blog | Get Better at SEO & Link Building"
        }
        description={
          selectedCategoryName
            ? `Discover expert ${selectedCategoryName.toLowerCase()} strategies and insights. Professional tutorials and case studies from Ethical Backlinks.`
            : "Expand your SEO, link building and marketing knowledge with detailed tutorials and case studies."
        }
        canonical={
          selectedCategoryName
            ? `/blog?category=${selectedCategoryName}`
            : "/blog"
        }
        pagination={paginationMeta}
        structuredData={generateBlogListingSchema()}
        breadcrumbs={[{ name: "Blog", url: "/blog" }]}
        showTitle={false}
      />

      {/* -------------------- HERO -------------------- */}
      <HeroSection>
        <CurveLayer />
        <CurveLayer2 />
        <CurveLayer3 />
        {/* <GridPattern /> */}
        <Blob className="blob-1" />
        <Blob className="blob-2" />
        {/* <GlowRing size={380} top="8%" right="-6%" delay={0.6} />
        <GlowRing size={320} bottom="-10%" left="-8%" delay={1.4} /> */}
        {/* Optional if assets exist */}
        {/* <VectorLines src="/vectors/lines.svg" alt="" /> */}

        <WaveLine top="22%" opacity={0.32} delay={0} />
        <WaveLine top="60%" opacity={0.25} delay={2} />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 5 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.2fr 1fr" },
              gap: { xs: 4, md: 8 },
              alignItems: "center",
              position: "relative",
              zIndex: 3,
            }}
          >
            {/* LEFT: text */}
            <Box>
              <Typography
                variant="overline"
                sx={{
                  color: "rgba(148,163,184,0.9)",
                  letterSpacing: "0.25em",
                  fontWeight: 600,
                  fontSize: "0.78rem",
                }}
              >
                ETHICAL BACKLINKS BLOG
              </Typography>

              <HeroTitle>
                Link Building <Highlight>Insights</Highlight>
              </HeroTitle>

              <Typography
                variant="h6"
                sx={{
                  color: "rgba(148,163,184,0.96)",
                  fontFamily: "inherit",
                  pt: 5,
                  maxWidth: 540,
                  fontSize: { xs: "1.02rem", md: "1.14rem" },
                  lineHeight: 1.6,
                  animation: `${fadeSlideUp} 0.95s ease-out 0.12s both`,
                }}
              >
                Master the art of ethical SEO with expert guides, frameworks,
                experiments, and real-world case studies crafted for serious
                marketers.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 2,
                  mt: 4,
                  animation: `${fadeSlideUp} 0.95s ease-out 0.2s both`,
                }}
              >
                <StyledButton
                  onClick={() =>
                    document
                      .getElementById("posts-section")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  <Icon
                    icon="mdi:newspaper-variant"
                    width={18}
                    height={18}
                    style={{ marginRight: 8 }}
                  />
                  Latest Articles
                </StyledButton>

                <StyledButton onClick={handleSubscribe}>
                  <Icon
                    icon="mdi:bookmark-outline"
                    width={18}
                    height={18}
                    style={{ marginRight: 8 }}
                  />
                  Subscribe
                </StyledButton>
              </Box>
            </Box>

            {/* RIGHT: small highlight card */}

            <Image
              src="/blog-logo.svg"
              width={560}
              height={560}
              alt="Blog Illustration"
              style={{
                width: "100%",
                maxWidth: "460px",
                height: "auto",
                margin: "0 auto",
                position: "relative",
                zIndex: 2,
                filter: "drop-shadow(0px 8px 22px rgba(0,0,0,0.32))",
                transform: "translateZ(0)",
              }}
            />
          </Box>
        </Container>
      </HeroSection>

      {/* -------------------- BLOG SECTION -------------------- */}
      <Box
        sx={{
          background:
            "linear-gradient(180deg, #0a0f1d 0%, #111827 55%, #0b1328 100%)",
        }}
      >
        <Container maxWidth="lg" sx={{ py: 8 }} id="posts-section">
          {/* <Breadcrumbs items={[{ name: "Blog", url: "/blog" }]} /> */}

          <Box sx={{ mb: 6, textAlign: "center" }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: "#f9fafb",
                mb: 1.5,
                fontSize: { xs: "2rem", md: "2.5rem" },
                letterSpacing: "-0.03em",
              }}
            >
              Latest Articles
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "#9ca3af",
                fontWeight: 400,
                maxWidth: 620,
                margin: "0 auto",
                fontSize: { xs: "1rem", md: "1.08rem" },
              }}
            >
              Stay ahead of algorithm updates, outreach trends, and ethical
              link-building strategies that actually move rankings.
            </Typography>
          </Box>

          <Box
            sx={{
              maxWidth: "640px",
              margin: "0 auto 32px",
              display: "flex",
              alignItems: "center",
              gap: 2,
              padding: "14px 20px",
              borderRadius: "16px",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              backdropFilter: "blur(14px)",
              boxShadow: "0 10px 32px rgba(0,0,0,0.35)",
              transition: "all 0.25s ease",
              "&:hover": {
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255,255,255,0.18)",
              },
              "&:focus-within": {
                border: "1px solid #ff8a00",
                boxShadow: "0 0 8px rgba(255,138,0,0.45)",
              },
            }}
          >
            <Icon
              icon="mdi:magnify"
              width="24"
              height="24"
              color="rgba(255,255,255,0.55)"
            />

            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                flex: 1,
                outline: "none",
                border: "none",
                fontSize: "1.05rem",
                color: "white",
                background: "transparent",
                fontWeight: 500,
              }}
            />
          </Box>

          {/* Categories Filter */}
          {categories.length > 0 && (
            <Box
              sx={{
                mb: 4,
                display: "flex",
                gap: 1,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <Chip
                label="All Posts"
                variant={!selectedCategory ? "filled" : "outlined"}
                onClick={handleShowAll}
                sx={{
                  borderColor: "rgba(148,163,184,0.5)",
                  backgroundColor: !selectedCategory
                    ? "#f97316"
                    : "transparent",
                  color: !selectedCategory ? "#020617" : "#e5e7eb",
                  fontWeight: 600,
                  cursor: "pointer",
                  borderRadius: 999,
                  px: 0.5,
                  "&:hover": {
                    backgroundColor: !selectedCategory
                      ? "#f97316"
                      : "rgba(15,23,42,0.9)",
                  },
                }}
              />
              {categories.map((cat) => (
                <Chip
                  key={cat.id}
                  label={`${cat.name} (${cat.count})`}
                  variant={selectedCategory === cat.id ? "filled" : "outlined"}
                  onClick={() => handleCategoryFilter(cat.id)}
                  sx={{
                    borderColor: "rgba(148,163,184,0.5)",
                    backgroundColor:
                      selectedCategory === cat.id ? "#f97316" : "transparent",
                    color: selectedCategory === cat.id ? "#020617" : "#e5e7eb",
                    fontWeight: 500,
                    cursor: "pointer",
                    borderRadius: 999,
                    px: 0.5,
                    "&:hover": {
                      backgroundColor:
                        selectedCategory === cat.id
                          ? "#f97316"
                          : "rgba(15,23,42,0.9)",
                    },
                  }}
                />
              ))}
            </Box>
          )}

          {/* Posts Grid */}
          {loading ? (
            <Grid container spacing={4}>
              {Array.from({ length: 6 }).map((_, index) => (
                <Grid item key={index} xs={12} sm={6} lg={4}>
                  <LoadingCard />
                </Grid>
              ))}
            </Grid>
          ) : filteredPosts.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Icon
                icon="mdi:newspaper-variant-outline"
                width={80}
                height={80}
                style={{ color: "#4b5563", marginBottom: 24 }}
              />
              <Typography variant="h6" sx={{ color: "#e5e7eb", mb: 1.5 }}>
                {selectedCategory
                  ? "No posts found in this category"
                  : "No posts found"}
              </Typography>
              <Typography variant="body2" sx={{ color: "#9ca3af" }}>
                {selectedCategory
                  ? "Try selecting a different category or view all posts."
                  : "Check back soon for new content!"}
              </Typography>
              {selectedCategory && (
                <Box sx={{ mt: 3 }}>
                  <StyledButton onClick={handleShowAll}>
                    View All Posts
                  </StyledButton>
                </Box>
              )}
            </Box>
          ) : (
            <>
              <Grid container spacing={4}>
                {filteredPosts.map((post, index) => (
                  <Grid item key={post.id} xs={12} sm={6} lg={4}>
                    <RegularPostCard
                      post={post}
                      index={index}
                      onClick={handlePostClick}
                    />
                  </Grid>
                ))}
              </Grid>

              {/* Infinite scroll sentinel (only when no category selected) */}
              {!selectedCategory && pagination?.hasMore && (
                <Box
                  ref={loadMoreRef}
                  sx={{
                    mt: 6,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {loadingMore && (
                    <CircularProgress size={28} sx={{ color: "#f97316" }} />
                  )}
                </Box>
              )}

              {selectedCategory && filteredPosts.length > 0 && (
                <Box sx={{ textAlign: "center", mt: 6 }}>
                  <Typography variant="body2" sx={{ color: "#9ca3af", mb: 2 }}>
                    Showing {filteredPosts.length} post
                    {filteredPosts.length !== 1 ? "s" : ""} in this category
                  </Typography>
                  <StyledButton onClick={handleShowAll}>
                    <Icon
                      icon="mdi:view-grid"
                      width={18}
                      height={18}
                      style={{ marginRight: 8 }}
                    />
                    View All Posts
                  </StyledButton>
                </Box>
              )}

              {error && (
                <Box sx={{ mt: 4 }}>
                  <Alert severity="warning" sx={{ borderRadius: 2 }}>
                    {error}
                  </Alert>
                </Box>
              )}
            </>
          )}
        </Container>
      </Box>

      {/* Subscription Modal */}
      <SubscriptionModal
        open={subscriptionModalOpen}
        onClose={() => setSubscriptionModalOpen(false)}
      />
    </Box>
  );
};

export default WordPressBlogPage;
