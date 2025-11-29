import React from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider,
    Chip
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Icon } from '@iconify/react';
import SEO from '@/components/common/SEO';
import Link from 'next/link';

const StyledCard = styled(Card)(({ theme }) => ({
    height: '100%',
    borderRadius: '16px',
    background: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s ease',
    '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.12)',
    },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
    fontWeight: 700,
    color: '#006943',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
}));

const StyledListItem = styled(ListItem)(({ theme }) => ({
    padding: '8px 0',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    '&:hover': {
        backgroundColor: 'rgba(0, 105, 67, 0.05)',
        paddingLeft: '8px',
    },
}));

const StyledLink = styled(Link)(({ theme }) => ({
    textDecoration: 'none',
    color: '#333',
    width: '100%',
    '&:hover': {
        color: '#006943',
    },
}));

const sitemapData = [{
        title: 'Main Pages',
        icon: 'mdi:home',
        color: '#006943',
        links: [
            { name: 'Home', url: '/', description: 'Welcome to Ethical Backlinks' },
            { name: 'Services', url: '/services', description: 'Our link building services' },
            { name: 'About Us', url: '/about', description: 'Learn about our company' },
            { name: 'Contact', url: '/contact', description: 'Get in touch with us' },
        ]
    },
    {
        title: 'Business Information',
        icon: 'mdi:business',
        color: '#054ADA',
        links: [
            { name: 'Pricing', url: '/pricing', description: 'Our service packages and pricing' },
            { name: 'Case Studies', url: '/case-studies', description: 'Success stories and results' },
        ]
    },
    {
        title: 'Resources',
        icon: 'mdi:book-open-variant',
        color: '#F80',
        links: [
            { name: 'Blog', url: '/blog', description: 'Latest articles and insights' },
            { name: 'SEO Guide', url: '/blog', description: 'Search engine optimization tips' },
        ]
    },
    {
        title: 'Legal & Support',
        icon: 'mdi:shield-check',
        color: '#666',
        links: [
            { name: 'Privacy Policy', url: '/privacy-policy', description: 'How we protect your data' },
            { name: 'Terms of Service', url: '/terms-of-service', description: 'Terms and conditions' },
            { name: 'FAQ', url: '/services#faq', description: 'Frequently asked questions' },
        ]
    },
];

const SitemapPage = () => {
    return ( <
        Box sx = {
            { bgcolor: '#f8f9fa', minHeight: '100vh', py: 8 } } >
        <
        SEO title = "Sitemap | Ethical Backlinks"
        description = "Navigate through all pages of Ethical Backlinks website. Find our services, blog posts, case studies, and more."
        canonical = "/sitemap"
        showTitle = { true }
        />

        <
        Container maxWidth = "lg" >
        <
        Box sx = {
            { textAlign: 'center', mb: 6 } } >
        <
        Typography variant = "h2"
        sx = {
            {
                fontWeight: 800,
                color: '#1a1a1a',
                mb: 2,
                fontSize: { xs: '2.5rem', md: '3rem' },
            }
        } >
        Site Navigation <
        /Typography> <
        Typography variant = "h6"
        sx = {
            {
                color: '#666',
                fontWeight: 400,
                maxWidth: '600px',
                margin: '0 auto',
                fontSize: { xs: '1rem', md: '1.1rem' },
            }
        } >
        Easily find and navigate to any page on our website.Discover our services,
        resources, and everything Ethical Backlinks has to offer. <
        /Typography> <
        /Box>

        <
        Grid container spacing = { 4 } > {
            sitemapData.map((section, index) => ( <
                Grid item xs = { 12 }
                sm = { 6 }
                lg = { 6 }
                key = { index } >
                <
                StyledCard >
                <
                CardContent sx = {
                    { p: 4 } } >
                <
                SectionTitle variant = "h5" >
                <
                Icon icon = { section.icon }
                width = "24"
                height = "24"
                color = { section.color }
                /> { section.title } <
                /SectionTitle>

                <
                List sx = {
                    { p: 0 } } > {
                    section.links.map((link, linkIndex) => ( <
                        React.Fragment key = { linkIndex } >
                        <
                        StyledLink href = { link.url }
                        passHref >
                        <
                        StyledListItem >
                        <
                        ListItemIcon sx = {
                            { minWidth: '40px' } } >
                        <
                        Icon icon = "mdi:arrow-right"
                        width = "20"
                        height = "20"
                        color = { section.color }
                        /> <
                        /ListItemIcon> <
                        ListItemText primary = { <
                            Typography
                            variant = "body1"
                            sx = {
                                {
                                    fontWeight: 600,
                                    color: '#333',
                                    fontSize: '1rem',
                                }
                            } >
                            { link.name } <
                            /Typography>
                        }
                        secondary = { <
                            Typography
                            variant = "body2"
                            sx = {
                                {
                                    color: '#666',
                                    fontSize: '0.875rem',
                                    mt: 0.5,
                                }
                            } >
                            { link.description } <
                            /Typography>
                        }
                        /> <
                        /StyledListItem> <
                        /StyledLink> {
                            linkIndex < section.links.length - 1 && ( <
                                Divider sx = {
                                    { my: 1, opacity: 0.3 } }
                                />
                            )
                        } <
                        /React.Fragment>
                    ))
                } <
                /List> <
                /CardContent> <
                /StyledCard> <
                /Grid>
            ))
        } <
        /Grid>

        { /* Additional Information Section */ } <
        Box sx = {
            { mt: 8, textAlign: 'center' } } >
        <
        Typography variant = "h4"
        sx = {
            {
                fontWeight: 700,
                color: '#1a1a1a',
                mb: 3,
            }
        } >
        Quick Actions <
        /Typography>

        <
        Box sx = {
            { display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' } } >
        <
        Chip label = "Get Free Consultation"
        component = { Link }
        href = "/contact"
        clickable sx = {
            {
                backgroundColor: '#006943',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.9rem',
                padding: '8px 16px',
                height: 'auto',
                '&:hover': {
                    backgroundColor: '#005233',
                },
            }
        }
        /> <
        Chip label = "View Our Services"
        component = { Link }
        href = "/services"
        clickable sx = {
            {
                backgroundColor: '#054ADA',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.9rem',
                padding: '8px 16px',
                height: 'auto',
                '&:hover': {
                    backgroundColor: '#043BB0',
                },
            }
        }
        /> <
        Chip label = "Read Success Stories"
        component = { Link }
        href = "/case-studies"
        clickable sx = {
            {
                backgroundColor: '#F80',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.9rem',
                padding: '8px 16px',
                height: 'auto',
                '&:hover': {
                    backgroundColor: '#E6720A',
                },
            }
        }
        /> <
        /Box> <
        /Box>

        { /* XML Sitemap Link */ } <
        Box sx = {
            { mt: 6, textAlign: 'center', p: 3, bgcolor: 'rgba(255, 255, 255, 0.5)', borderRadius: '12px' } } >
        <
        Typography variant = "body2"
        sx = {
            { color: '#666', mb: 2 } } >
        For search engines and developers:
        <
        /Typography> <
        Link href = "/sitemap.xml"
        target = "_blank"
        style = {
            { textDecoration: 'none' } } >
        <
        Chip label = "XML Sitemap"
        icon = { < Icon icon = "mdi:code-tags" / > }
        clickable variant = "outlined"
        sx = {
            {
                borderColor: '#666',
                color: '#666',
                '&:hover': {
                    backgroundColor: '#f5f5f5',
                },
            }
        }
        /> <
        /Link> <
        /Box> <
        /Container> <
        /Box>
    );
};

export default SitemapPage;