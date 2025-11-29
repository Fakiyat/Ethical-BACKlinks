import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Box, Container, Typography, Chip, Avatar, Divider, Alert, Button, Paper, List, ListItem, ListItemText, Skeleton } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { getPostBySlug, getAllPosts, getRecentPosts } from '../../lib/api';
import SEO from '../../components/common/SEO';
import { processWordPressPost } from '../../utils/wordpress-utils';
import Breadcrumbs, { generateBreadcrumbsData } from '../../components/common/Breadcrumbs';

import InternalLinks, { useInternalLinkSuggestions } from '../../components/blog/InternalLinks';
import {
  generateExcerpt,
  calculateReadingTime,
  generateBlogPostSchema,
} from '../../lib/seo-utils';
import {
  generatePostSEO,
  generateBlogBreadcrumbs,
  extractFAQSchema,
  extractHowToSchema,
} from '../../lib/wordpress-seo';

// Lazy load heavy components
const SubscriptionModal = dynamic(() => import('../../components/common/SubscriptionModal'), { ssr: false });
const Icon = dynamic(() => import('@iconify/react').then(mod => ({ default: mod.Icon })), { ssr: false });

// Simplified animations - removed expensive continuous animations
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Styled Components - Optimized
const HeroSection = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, #054ADA 0%, #003FC1 50%, #000 100%)`,
  position: 'relative',
  overflow: 'hidden',
  width: '100vw',
  marginLeft: 'calc(50% - 50vw)',
  paddingTop: '120px',
  paddingBottom: '80px',
  willChange: 'auto',
  [theme.breakpoints.down('md')]: {
    paddingTop: '100px',
    paddingBottom: '60px',
  },
}));

const BlogLayout = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: '40px',
  maxWidth: '1200px',
  margin: '0 auto',
  paddingTop: '80px',
  paddingBottom: '80px',
  position: 'relative',
  alignItems: 'flex-start',
  [theme.breakpoints.down('lg')]: {
    paddingTop: '60px',
    paddingBottom: '60px',
    gap: '32px',
    maxWidth: '100%',
    padding: '60px 24px 60px',
  },
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    gap: '32px',
    alignItems: 'stretch',
    paddingTop: '40px',
  },
}));

const TableOfContents = styled(Paper)(({ theme }) => ({
  position: 'sticky',
  top: '120px',
  width: '300px',
  height: 'fit-content',
  maxHeight: 'calc(100vh - 160px)',
  overflow: 'hidden',
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(20px)',
  borderRadius: '20px',
  padding: '24px',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  flexShrink: 0,
  alignSelf: 'flex-start',
  zIndex: 10,
  [theme.breakpoints.down('lg')]: {
    width: '250px',
  },
  [theme.breakpoints.down('md')]: {
    position: 'relative',
    top: 'auto',
    width: '100%',
    maxHeight: 'none',
    overflow: 'visible',
    alignSelf: 'auto',
    marginBottom: '32px',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #F80, #FFB84D, #054ADA)',
    borderRadius: '20px 20px 0 0',
  },
}));

const TOCItem = styled(ListItem, {
  shouldForwardProp: (prop) => prop !== 'active',
})(({ theme, active }) => ({
  padding: '8px 0',
  cursor: 'pointer',
  borderRadius: '8px',
  margin: '4px 0',
  transition: 'all 0.3s ease',
  background: active ? 'rgba(255, 136, 0, 0.1)' : 'transparent',
  borderLeft: active ? '3px solid #F80' : '3px solid transparent',
  paddingLeft: active ? '12px' : '15px',
  '&:hover': {
    background: 'rgba(5, 74, 218, 0.05)',
    paddingLeft: '12px',
    borderLeft: '3px solid #054ADA',
  },
}));

const MainContent = styled(Box)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  maxWidth: '800px',
  [theme.breakpoints.down('lg')]: {
    maxWidth: '100%',
  },
}));


const PostContainer = styled(Container)(({ theme }) => ({
  maxWidth: '100% !important',
  margin: '0 auto',
  padding: '0',
  [theme.breakpoints.down('md')]: {
    padding: '0',
  },
  [theme.breakpoints.down('sm')]: {
    padding: '0',
  },
}));

const HeroContent = styled(Container)(({ theme }) => ({
  position: 'relative',
  zIndex: 2,
  textAlign: 'center',
  color: '#fff',
  maxWidth: '800px !important',
  [theme.breakpoints.down('md')]: {
    maxWidth: '100% !important',
    padding: '0 20px',
  },
}));

const PostImageWrapper = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  height: '400px',
  borderRadius: '24px',
  marginBottom: '40px',
  overflow: 'hidden',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
  [theme.breakpoints.down('md')]: {
    height: '250px',
    borderRadius: '16px',
    marginBottom: '32px',
  },
  [theme.breakpoints.down('sm')]: {
    height: '200px',
    borderRadius: '12px',
    marginBottom: '24px',
  },
}));

const PostContent = styled(Box)(({ theme }) => ({
  fontSize: '1.125rem',
  lineHeight: 1.8,
  color: '#2d3748',
  fontFamily: 'system-ui, -apple-system, sans-serif',
  contentVisibility: 'auto',
  containIntrinsicSize: '1px 5000px',
  '& p': {
    marginBottom: '28px',
    textRendering: 'optimizeLegibility',
  },
  '& h1, & h2, & h3, & h4, & h5, & h6': {
    marginTop: '48px',
    marginBottom: '24px',
    fontWeight: 700,
    color: '#1a202c',
    fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
    textRendering: 'optimizeLegibility',
  },
  '& h1': {
    fontSize: '2.5rem',
    background: 'linear-gradient(45deg, #054ADA, #F80)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  '& h2': {
    fontSize: '2rem',
    borderBottom: '3px solid #F80',
    paddingBottom: '8px',
    display: 'inline-block',
  },
  '& h3': {
    fontSize: '1.5rem',
    color: '#054ADA',
  },
  '& h4': {
    fontSize: '1.25rem',
  },
  '& a': {
    color: '#054ADA',
    textDecoration: 'none',
    fontWeight: 600,
    borderBottom: '2px solid transparent',
    transition: 'all 0.3s ease',
    '&:hover': {
      borderBottom: '2px solid #054ADA',
      transform: 'translateY(-1px)',
    },
  },
  '& blockquote': {
    borderLeft: '6px solid #F80',
    paddingLeft: '32px',
    margin: '40px 0',
    fontStyle: 'italic',
    background: 'linear-gradient(135deg, rgba(255, 136, 0, 0.05), rgba(5, 74, 218, 0.02))',
    padding: '32px',
    borderRadius: '16px',
    fontSize: '1.2rem',
    fontWeight: 500,
    position: 'relative',
    '&::before': {
      content: '"❝"',
      position: 'absolute',
      top: '16px',
      left: '16px',
      fontSize: '3rem',
      color: '#F80',
      opacity: 0.3,
    },
  },
  '& ul, & ol': {
    paddingLeft: '24px',
    marginBottom: '28px',
  },
  '& li': {
    marginBottom: '12px',
    position: 'relative',
  },
  '& ul li::marker': {
    color: '#F80',
  },
  '& ol li::marker': {
    color: '#054ADA',
    fontWeight: 600,
  },
  '& img': {
    width: '100%',
    height: 'auto',
    borderRadius: '16px',
    margin: '32px 0',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
  },
  '& code': {
    background: 'rgba(5, 74, 218, 0.1)',
    color: '#054ADA',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '0.9em',
    fontFamily: 'Monaco, Consolas, monospace',
  },
  '& pre': {
    background: '#1a202c',
    color: '#fff',
    padding: '24px',
    borderRadius: '12px',
    overflow: 'auto',
    margin: '32px 0',
    '& code': {
      background: 'transparent',
      color: '#fff',
      padding: 0,
    },
  },
  [theme.breakpoints.down('md')]: {
    fontSize: '1rem',
    '& h1': { fontSize: '2rem' },
    '& h2': { fontSize: '1.75rem' },
    '& h3': { fontSize: '1.375rem' },
  },
}));

const AuthorCard = styled(Paper)(({ theme }) => ({
  background: '#fff',
  borderRadius: '20px',
  padding: '32px',
  textAlign: 'center',
  border: '1px solid rgba(0, 0, 0, 0.1)',
  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, #F80, #FFB84D, #054ADA)',
  },
}));

const CategoryChip = styled(Chip)(({ theme }) => ({
  background: 'linear-gradient(45deg, #F80, #FFB84D)',
  color: '#fff',
  fontWeight: 600,
  fontSize: '0.875rem',
  height: '36px',
  borderRadius: '18px',
  marginBottom: '24px',
  boxShadow: '0 4px 20px rgba(255, 136, 0, 0.3)',
  '& .MuiChip-label': {
    padding: '0 16px',
  },
}));

const RelatedPostCard = styled(Paper)(({ theme }) => ({
  borderRadius: '16px',
  overflow: 'hidden',
  transition: 'box-shadow 0.2s ease',
  cursor: 'pointer',
  height: '100%',
  background: '#fff',
  border: '1px solid rgba(0, 0, 0, 0.1)',
  '&:hover': {
    boxShadow: '0 8px 16px rgba(5, 74, 218, 0.1)',
  },
}));


const BackToTopButton = styled(Button)(({ theme }) => ({
  position: 'fixed',
  bottom: '32px',
  right: '32px',
  borderRadius: '50%',
  width: '56px',
  height: '56px',
  minWidth: '56px',
  background: 'linear-gradient(45deg, #F80, #FFB84D)',
  color: '#fff',
  boxShadow: '0 8px 24px rgba(255, 136, 0, 0.3)',
  zIndex: 1000,
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(45deg, #FFB84D, #F80)',
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 32px rgba(255, 136, 0, 0.4)',
  },
}));

const SingleBlogPost = ({ post: rawPost, error, relatedPosts: rawRelatedPosts = [], recentPosts: rawRecentPosts = [] }) => {
  // Process WordPress post to ensure safe content rendering
  const post = processWordPressPost(rawPost);
  const relatedPosts = rawRelatedPosts.map(processWordPressPost);
  const recentPosts = rawRecentPosts.map(processWordPressPost);
  const router = useRouter();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [tableOfContents, setTableOfContents] = useState([]);
  const [activeHeading, setActiveHeading] = useState('');
  const [processedContent, setProcessedContent] = useState('');
  const [tocLoading, setTocLoading] = useState(true);
  const [subscriptionModalOpen, setSubscriptionModalOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const contentRef = useRef(null);

  // Get raw content - post is already processed safely
  const rawContent = post?.content || '';

  // Helper to decode HTML entities
  const decodeHtmlEntities = (text) => {
    if (!text) return '';
    const entityMap = {
      '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"',
      '&#8217;': "'", '&#8216;': "'", '&#8220;': '"', '&#8221;': '"',
      '&#8211;': '–', '&#8212;': '—', '&#8230;': '…', '&nbsp;': ' ',
      '&#039;': "'", '&apos;': "'",
    };
    return text.replace(/&[#\w]+;/g, (entity) => entityMap[entity] || entity);
  };

  // Generate WordPress-level SEO metadata automatically (must be at top level)
  const wpSEO = useMemo(() => {
    if (!post) return null;
    return generatePostSEO(post, 'https://www.ethicalbacklinks.com');
  }, [post]);

  // Generate breadcrumbs from WordPress data (must be at top level)
  const breadcrumbsData = useMemo(() => {
    if (!post) return [];
    return generateBlogBreadcrumbs(post, 'https://www.ethicalbacklinks.com');
  }, [post]);

  // Format post data safely with enhanced SEO data (post is already processed)
  const formattedPost = useMemo(() => {
    if (!post) {
      console.warn('No post data available for formatting');
      return {
        id: null,
        title: 'Blog Post',
        content: '',
        excerpt: '',
        metaDescription: '',
        authorName: 'LinkBuilder Team',
        readTime: '3 min read',
        date: new Date().toISOString(),
        tags: [],
      };
    }

    // Helper to decode HTML entities inline
    const decode = (text) => {
      if (!text) return '';
      const entityMap = {
        '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"',
        '&#8217;': "'", '&#8216;': "'", '&#8220;': '"', '&#8221;': '"',
        '&#8211;': '–', '&#8212;': '—', '&#8230;': '…', '&nbsp;': ' ',
        '&#039;': "'", '&apos;': "'",
      };
      return text.replace(/&[#\w]+;/g, (entity) => entityMap[entity] || entity);
    };

    // Helper to format date inline
    const formatDate = (dateString) => {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC'
      });
    };

    return {
      id: post?.id,
      slug: post?.slug,
      title: decode(post?.title || ''),
      content: rawContent,
      image: post?._embedded?.['wp:featuredmedia']?.[0]?.source_url || '',
      date: formatDate(post?.date),
      modified: post?.modified,
      authorName: decode(post?._embedded?.author?.[0]?.name || 'LinkBuilder Team'),
      authorAvatar: post?._embedded?.author?.[0]?.avatar_urls?.['96'] || null,
      authorBio: decode(post?._embedded?.author?.[0]?.description || 'Expert in link building and SEO strategies. Helping businesses grow their organic presence.'),
      category: decode(post?._embedded?.['wp:term']?.[0]?.[0]?.name || 'Link Building'),
      tags: (post?._embedded?.['wp:term']?.[1] || []).map(tag => ({
        id: tag.id,
        name: tag.name || 'Uncategorized',
        slug: tag.slug
      })),
      readTime: calculateReadingTime(rawContent).text,
      excerpt: generateExcerpt(rawContent),
      metaDescription: generateExcerpt(rawContent, 150),
    };
  }, [post, rawContent]);

  // Generate internal link suggestions using the hook (must be at top level)
  const internalLinkSuggestions = useInternalLinkSuggestions(
    formattedPost,
    [...relatedPosts, ...recentPosts],
    4
  );

  // Fix hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  // Process content after mounting to avoid SSR issues
  useEffect(() => {
    if (mounted && rawContent) {
      const processed = processWordPressContent(rawContent);
      setProcessedContent(processed);
    }
  }, [mounted, rawContent]);

  // Generate table of contents from WordPress content
  useEffect(() => {
    if (!mounted || !processedContent) return;

    const generateTOCFromContent = () => {
      setTocLoading(true);
      
      // Create a temporary div to parse the HTML content
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = processedContent;
      
      // Find all headings in the content
      const headings = tempDiv.querySelectorAll('h1, h2, h3, h4, h5, h6');
      
      if (headings.length === 0) {
        return;
      }

      const toc = Array.from(headings).map((heading, index) => {
        const headingText = heading.textContent || heading.innerText || '';
        
        // Check if heading already has an ID, otherwise create one
        let headingId = heading.id;
        if (!headingId) {
          // Create a slug-like ID from the heading text
          headingId = headingText
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
            .replace(/\s+/g, '-') // Replace spaces with hyphens
            .replace(/--+/g, '-') // Replace multiple hyphens with single
            .trim()
            .replace(/^-+|-+$/g, '') || `heading-${index}`; // Remove leading/trailing hyphens
        }
        
        
        return {
          id: headingId,
          text: headingText,
          level: parseInt(heading.tagName.charAt(1)),
          originalId: heading.id
        };
      });

      setTableOfContents(toc);
      setTocLoading(false);
      
      // Now update the actual rendered content with proper IDs
      setTimeout(() => {
        if (contentRef.current) {
          const renderedHeadings = contentRef.current.querySelectorAll('h1, h2, h3, h4, h5, h6');
          
          renderedHeadings.forEach((heading, index) => {
            if (toc[index]) {
              const tocEntry = toc[index];
              // Use the original ID if it exists, otherwise use our generated ID
              heading.id = tocEntry.originalId || tocEntry.id;
            }
          });
        }
      }, 500);
    };

    generateTOCFromContent();
  }, [mounted, processedContent]);

  // Handle scroll for active heading and back to top - Optimized with throttle
  useEffect(() => {
    if (!mounted) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowBackToTop(window.scrollY > 300);

          // Update active heading with navbar offset
          const navbarHeight = 100;
          const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
          let currentActive = '';

          headings.forEach((heading) => {
            const rect = heading.getBoundingClientRect();
            // Adjust for navbar height
            if (rect.top <= navbarHeight + 50 && rect.bottom >= navbarHeight) {
              currentActive = heading.id;
            }
          });

          setActiveHeading(currentActive);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Call once to set initial state
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [mounted]);

  const scrollToHeading = (headingId) => {
    
    // Try to find the element by ID
    let element = document.getElementById(headingId);
    
    // If not found, try to find by text content (fallback)
    if (!element && contentRef.current) {
      const headings = contentRef.current.querySelectorAll('h1, h2, h3, h4, h5, h6');
      const tocEntry = tableOfContents.find(toc => toc.id === headingId);
      
      if (tocEntry) {
        element = Array.from(headings).find(heading => 
          heading.textContent.trim() === tocEntry.text.trim()
        );
        
        // Assign the ID to the element for future use
        if (element) {
          element.id = headingId;
        }
      }
    }
    
    if (element) {
      // Calculate offset for navbar height
      const navbarHeight = 100; // Match the sticky positioning offset
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navbarHeight - 20; // Extra 20px padding

      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Update active heading immediately
      setActiveHeading(headingId);
    } else {
      console.warn('Element not found for ID:', headingId);
    }
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Show loading state during fallback with skeleton
  if (router.isFallback) {
    return (
      <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh' }}>
        <SEO 
          title="Loading... | Ethical Backlinks"
          description="Loading article content..."
          showTitle={false}
        />
        
        {/* Hero Section Skeleton */}
        <HeroSection>
          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
            <Box sx={{ 
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              borderRadius: '24px',
              padding: '60px 40px',
              textAlign: 'center',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}>
              <Skeleton 
                variant="text" 
                width="80%" 
                height={80} 
                sx={{ 
                  mx: 'auto', 
                  mb: 3,
                  bgcolor: 'rgba(255, 255, 255, 0.2)' 
                }} 
              />
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mb: 2 }}>
                <Skeleton variant="rounded" width={100} height={32} sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)' }} />
                <Skeleton variant="rounded" width={80} height={32} sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)' }} />
              </Box>
            </Box>
          </Container>
        </HeroSection>

        {/* Content Skeleton */}
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <BlogLayout>
            {/* TOC Skeleton */}
            <TableOfContents elevation={0}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                <Skeleton variant="circular" width={20} height={20} />
                <Skeleton variant="text" width={150} height={24} />
              </Box>
              {[...Array(6)].map((_, index) => (
                <Box key={index} sx={{ mb: 1.5, paddingLeft: `${Math.floor(Math.random() * 3) * 12 + 15}px` }}>
                  <Skeleton 
                    variant="text" 
                    width={`${60 + Math.random() * 120}px`} 
                    height={20}
                    sx={{ borderRadius: '10px', bgcolor: 'rgba(5, 74, 218, 0.08)' }}
                  />
                </Box>
              ))}
            </TableOfContents>

            {/* Main Content Skeleton */}
            <MainContent>
              {/* Featured Image Skeleton */}
              <Skeleton 
                variant="rectangular" 
                width="100%" 
                height={400} 
                sx={{ borderRadius: '20px', mb: 4 }} 
              />
              
              {/* Content Lines Skeleton */}
              {[...Array(12)].map((_, index) => (
                <Skeleton 
                  key={index}
                  variant="text" 
                  width={index % 4 === 3 ? '70%' : '100%'} 
                  height={24} 
                  sx={{ mb: 1 }} 
                />
              ))}
            </MainContent>
          </BlogLayout>
        </Container>
      </Box>
    );
  }

  // Show error state
  if (error || !post) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <Alert 
          severity="error" 
          sx={{ 
            borderRadius: '16px', 
            width: '100%',
            padding: '24px',
            fontSize: '1.1rem',
          }}
          action={
            <Button color="inherit" onClick={() => router.back()}>
              Go Back
            </Button>
          }
        >
          {error || 'Post not found'}
        </Alert>
      </Container>
    );
  }


  // Process WordPress content to preserve/enhance heading structure
  const processWordPressContent = (content) => {
    if (!content) return '';
    
    // Only process on client side (avoid SSR issues)
    if (typeof window === 'undefined') {
      return content; // Return original content during SSR
    }
    
    // Create a temporary div to parse and modify the content
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    
    // Find all headings and ensure they have proper IDs
    const headings = tempDiv.querySelectorAll('h1, h2, h3, h4, h5, h6');
    headings.forEach((heading, index) => {
      const headingText = heading.textContent || heading.innerText || '';
      
      // If heading doesn't have an ID, create one
      if (!heading.id) {
        const slugId = headingText
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/--+/g, '-')
          .trim()
          .replace(/^-+|-+$/g, '') || `heading-${index}`;
        
        heading.id = slugId;
      }
      
      // Add anchor link functionality (optional)
      heading.style.cursor = 'pointer';
      heading.title = 'Click to scroll to this section';
    });
    
    // Find and preserve existing anchor links
    const anchors = tempDiv.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
    });
    
    return tempDiv.innerHTML;
  };

  const handleRelatedPostClick = (relatedPost) => {
    router.push(`/blog/${relatedPost.slug}`);
  };

  // Format related post dates consistently
  const formatRelatedPostDate = (dateString) => {
    if (!dateString) return 'Recent';

    const date = new Date(dateString);
    const options = {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC'
    };

    return date.toLocaleDateString('en-US', options);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const breadcrumbItems = [
    { name: 'Blog', url: '/blog' },
    { name: formattedPost.title, url: `/blog/${post.slug}` }
  ];

  // Create enhanced structured data for the blog post
  const createStructuredData = () => {
    if (!formattedPost.title) return null;

    const baseSchema = generateBlogPostSchema(formattedPost, {
      baseUrl: 'https://www.ethicalbacklinks.com',
      organizationName: 'Ethical Backlinks',
      organizationLogo: 'https://www.ethicalbacklinks.com/logo/logo.png',
    });

    // Try to extract FAQ schema
    const faqSchema = extractFAQSchema(rawContent);

    // Try to extract How-To schema
    const howToSchema = extractHowToSchema(post);

    // Create breadcrumb schema
    const breadcrumbSchema = breadcrumbsData.length > 0 ? {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbsData,
    } : null;

    // Always use @graph to combine all schemas
    return {
      '@context': 'https://schema.org',
      '@graph': [
        baseSchema,
        breadcrumbSchema,
        faqSchema,
        howToSchema,
      ].filter(Boolean),
    };
  };

  return (
    <>
      {/* Auto-generated WordPress-level SEO Meta Tags */}
      <SEO
        title={wpSEO?.title || `${formattedPost?.title || post?.title?.rendered || 'Blog Post'} | Ethical Backlinks`}
        description={wpSEO?.description || formattedPost.metaDescription || 'Discover expert insights on link building and SEO strategies.'}
        canonical={wpSEO?.canonical || `/blog/${post.slug}`}
        ogImage={wpSEO?.ogImage || formattedPost.image}
        ogType={wpSEO?.ogType || "article"}
        ogUrl={wpSEO?.ogUrl}
        ogLocale={wpSEO?.ogLocale}
        ogSiteName={wpSEO?.ogSiteName}
        twitterCard={wpSEO?.twitterCard}
        twitterTitle={wpSEO?.twitterTitle}
        twitterDescription={wpSEO?.twitterDescription}
        twitterImage={wpSEO?.twitterImage}
        keywords={wpSEO?.keywords || `${formattedPost.category}, link building, SEO, ${formattedPost.tags.map(tag => tag.name).join(', ')}, ethical backlinks`}
        structuredData={createStructuredData()}
        article={wpSEO?.article || {
          publishedTime: post.date,
          modifiedTime: post.modified || post.date,
          author: formattedPost.authorName,
          section: formattedPost.category,
          tags: formattedPost.tags.map(tag => tag.name)
        }}
        additionalMeta={wpSEO?.additionalMeta || {
          'article:reading_time': calculateReadingTime(formattedPost.content).minutes,
          'article:word_count': calculateReadingTime(formattedPost.content).words,
        }}
        robots={wpSEO?.robots}
        showTitle={false}
        noIndex={wpSEO?.robots?.index === 'noindex'}
      />
      
      <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh' }}>
        {/* Full-width Hero Section */}
        <HeroSection>
        <HeroContent>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2rem', md: '2.75rem', lg: '3.25rem' },
              fontWeight: 700,
              color: '#fff',
              lineHeight: 1.2,
              mb: 4,
              fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
            }}
          >
            {formattedPost.title || post?.title?.rendered || 'Ethical Backlinks Blog Post'}
          </Typography>
          
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: 3,
            flexWrap: 'wrap',
            mb: 2,
          }}>
            <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.9)', fontWeight: 600 }}>
              By {formattedPost.authorName}
            </Typography>
            <Box sx={{ width: '2px', height: '20px', backgroundColor: 'rgba(255, 255, 255, 0.3)' }} />
            <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              {formattedPost.readTime}
            </Typography>
          </Box>
        </HeroContent>
      </HeroSection>

      <PostContainer>
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />

        <BlogLayout>
          {/* Table of Contents - Left Sidebar */}
          {(tocLoading || tableOfContents.length > 0) && (
            <TableOfContents elevation={0}>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 700, 
                  mb: 3, 
                  color: '#1a202c',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <Icon icon="mdi:format-list-bulleted" width="20" height="20" color="#F80" />
                Table of Contents
              </Typography>
              
              {tocLoading ? (
                // TOC Skeleton
                <Box sx={{ p: 0 }}>
                  {[...Array(8)].map((_, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        mb: 1.5,
                        paddingLeft: `${Math.floor(Math.random() * 3) * 12 + 15}px`,
                      }}
                    >
                      <Skeleton
                        variant="text"
                        width={`${60 + Math.random() * 120}px`}
                        height={20}
                        sx={{
                          borderRadius: '10px',
                          bgcolor: 'rgba(5, 74, 218, 0.08)',
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              ) : (
                // Actual TOC
                <List sx={{ p: 0, maxHeight: 'calc(100vh - 220px)', overflowY: 'auto', '&::-webkit-scrollbar': { display: 'none' }, scrollbarWidth: 'none' }}>
                  {tableOfContents.map((item) => (
                    <TOCItem
                      key={item.id}
                      active={activeHeading === item.id}
                      onClick={() => scrollToHeading(item.id)}
                      sx={{
                        paddingLeft: `${(item.level - 1) * 12 + 15}px`,
                      }}
                    >
                      <ListItemText
                        primary={item.text}
                        sx={{
                          '& .MuiListItemText-primary': {
                            fontSize: item.level <= 2 ? '0.9rem' : '0.85rem',
                            fontWeight: item.level <= 2 ? 600 : 500,
                            color: activeHeading === item.id ? '#F80' : '#4a5568',
                            lineHeight: 1.4,
                          },
                        }}
                      />
                    </TOCItem>
                  ))}
                </List>
              )}
            </TableOfContents>
          )}

          {/* Main Content */}
          <MainContent>

            {/* Featured Image - Optimized with Next.js Image */}
            {formattedPost.image && !imageError ? (
              <PostImageWrapper>
                <Image
                  src={formattedPost.image}
                  alt={formattedPost.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 800px, 800px"
                  priority
                  quality={85}
                  onError={handleImageError}
                  unoptimized={imageError}
                />
              </PostImageWrapper>
            ) : imageError ? (
              <PostImageWrapper>
                <Image
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=500&fit=crop"
                  alt={formattedPost.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 800px, 800px"
                  priority
                  quality={85}
                />
              </PostImageWrapper>
            ) : mounted && (
              <Skeleton
                variant="rectangular"
                width="100%"
                height={400}
                sx={{ borderRadius: '20px', mb: 4 }}
              />
            )}

            {/* Post Content */}
            {(processedContent || formattedPost.content) ? (
              <PostContent
                ref={contentRef}
                dangerouslySetInnerHTML={{ __html: processedContent || formattedPost.content }}
              />
            ) : mounted && (
              <Box sx={{ mb: 4 }}>
                {/* Content Skeleton */}
                {[...Array(15)].map((_, index) => (
                  <Skeleton 
                    key={index}
                    variant="text" 
                    width={index % 5 === 4 ? '60%' : index % 3 === 2 ? '80%' : '100%'} 
                    height={24} 
                    sx={{ mb: 1.5 }} 
                  />
                ))}
                
                {/* Paragraph break */}
                <Box sx={{ my: 3 }}>
                  <Skeleton variant="text" width="100%" height={32} sx={{ mb: 2 }} />
                  {[...Array(8)].map((_, index) => (
                    <Skeleton 
                      key={index}
                      variant="text" 
                      width={index % 4 === 3 ? '70%' : '100%'} 
                      height={24} 
                      sx={{ mb: 1.5 }} 
                    />
                  ))}
                </Box>
                
                {/* Another section */}
                {[...Array(10)].map((_, index) => (
                  <Skeleton 
                    key={index}
                    variant="text" 
                    width={index % 6 === 5 ? '50%' : '100%'} 
                    height={24} 
                    sx={{ mb: 1.5 }} 
                  />
                ))}
              </Box>
            )}

            {/* Tags */}
            {formattedPost.tags && formattedPost.tags.length > 0 ? (
              <Box sx={{ mt: 4, mb: 6 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Tags:
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {formattedPost.tags.map((tag) => (
                    <Chip
                      key={tag.id}
                      label={tag.name}
                      variant="outlined"
                      sx={{
                        borderColor: 'rgba(5, 74, 218, 0.3)',
                        color: '#054ADA',
                        '&:hover': {
                          backgroundColor: 'rgba(5, 74, 218, 0.1)',
                        },
                      }}
                    />
                  ))}
                </Box>
              </Box>
            ) : mounted && (
              <Box sx={{ mt: 4, mb: 6 }}>
                <Skeleton variant="text" width={80} height={28} sx={{ mb: 2 }} />
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {[...Array(4)].map((_, index) => (
                    <Skeleton 
                      key={index}
                      variant="rounded" 
                      width={`${60 + Math.random() * 60}px`} 
                      height={32} 
                    />
                  ))}
                </Box>
              </Box>
            )}

            {/* Internal Links Section - Lazy Loaded */}
            {mounted && internalLinkSuggestions.length > 0 && (
              <InternalLinks
                suggestedPosts={internalLinkSuggestions}
                currentPostTitle={formattedPost.title}
                maxDisplay={3}
                title="Continue Reading"
              />
            )}

            <Divider sx={{ my: 6 }} />

            {/* Author Bio - Lazy Loaded */}
            {mounted && <AuthorCard elevation={0}>
              <Box sx={{ mb: 3 }}>
                {formattedPost.authorAvatar ? (
                  <Avatar
                    src={formattedPost.authorAvatar}
                    alt={formattedPost.authorName}
                    sx={{ 
                      margin: '0 auto 20px',
                      border: '4px solid #F80',
                      boxShadow: '0 8px 24px rgba(255, 136, 0, 0.3)',
                    }}
                  />
                ) : (
                  <Avatar sx={{ 
                    width: 100, 
                    height: 100, 
                    margin: '0 auto 20px',
                    bgcolor: '#054ADA',
                    fontSize: '2.5rem',
                    border: '4px solid #F80',
                  }}>
                    {formattedPost.authorName.charAt(0)}
                  </Avatar>
                )}
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, color: '#1a202c' }}>
                {formattedPost.authorName}
              </Typography>
              <Typography variant="body1" sx={{ color: '#666', lineHeight: 1.6 }}>
                {formattedPost.authorBio}
              </Typography>
            </AuthorCard>}

            {/* Related Posts - Lazy Loaded */}
            {mounted && relatedPosts.length > 0 && (
              <Box sx={{ mt: 8 }}>
                <Typography variant="h4" sx={{ 
                  mb: 4, 
                  fontWeight: 700, 
                  textAlign: 'center',
                  color: '#1a202c',
                }}>
                  Related Articles
                </Typography>
                <Box sx={{ 
                  display: 'grid', 
                  gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
                  gap: 3 
                }}>
                  {relatedPosts.slice(0, 3).map((relatedPost, index) => (
                    <RelatedPostCard 
                      key={relatedPost.id}
                      onClick={() => handleRelatedPostClick(relatedPost)}
                    >
                      <Box sx={{ p: 3 }}>
                        <Typography variant="h6" sx={{ 
                          fontWeight: 600, 
                          mb: 2,
                          color: '#1a202c',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}>
                          {decodeHtmlEntities(relatedPost.title || '')}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#666' }}>
                          {formatRelatedPostDate(relatedPost.date)}
                        </Typography>
                      </Box>
                    </RelatedPostCard>
                  ))}
                </Box>
              </Box>
            )}

            {/* Comments Section */}
            {/* <CommentsSection postId={post.id} /> */}
          </MainContent>
        </BlogLayout>
      </PostContainer>

      {/* Back to Top Button - Only render after mounting */}
      {mounted && showBackToTop && (
        <BackToTopButton onClick={scrollToTop}>
          <Icon icon="mdi:arrow-up" width="24" height="24" />
        </BackToTopButton>
      )}

      {/* Subscription Modal */}
      <SubscriptionModal 
        open={subscriptionModalOpen} 
        onClose={() => setSubscriptionModalOpen(false)} 
      />
      </Box>
    </>
  );
};

// Static generation functions for Next.js
export async function getStaticPaths() {
  // Skip pre-rendering during build - use ISR instead
  // This prevents build timeouts when WordPress is slow/unavailable
  console.log('Skipping blog post pre-rendering - using ISR with fallback: true');

  return {
    paths: [],
    fallback: 'blocking', // Server-side render pages on demand without caching
  };
}

export async function getStaticProps({ params }) {
  try {
    
    // First try to get the main post with a timeout
    const post = await Promise.race([
      getPostBySlug(params.slug),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Post fetch timeout')), 10000)
      )
    ]);

    // Try to get related/recent posts but don't fail if they timeout
    const [relatedPostsResult, recentPostsResult] = await Promise.allSettled([
      Promise.race([
        getRecentPosts(6),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Related posts timeout')), 8000)
        )
      ]),
      Promise.race([
        getRecentPosts(8),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Recent posts timeout')), 8000)
        )
      ])
    ]);

    const relatedPosts = relatedPostsResult.status === 'fulfilled' 
      ? (relatedPostsResult.value.posts || relatedPostsResult.value || [])
      : [];
    
    const recentPosts = recentPostsResult.status === 'fulfilled' 
      ? (recentPostsResult.value.posts || recentPostsResult.value || [])
      : [];

    return {
      props: {
        post,
        relatedPosts: relatedPosts.filter(p => p.slug !== params.slug).slice(0, 3),
        recentPosts: recentPosts.filter(p => p.slug !== params.slug).slice(0, 5),
      }
    };
  } catch (error) {
    console.error(`Error in getStaticProps for ${params.slug}:`, error.message);
    
    // Return not found instead of broken page
    return {
      notFound: true,
      revalidate: 60, // Try again in 1 minute
    };
  }
}

export default SingleBlogPost;