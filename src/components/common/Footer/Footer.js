import React, { useState, useEffect } from 'react';
import { styled, keyframes } from '@mui/material/styles';
import {
    Box,
    Typography,
    Container,
    Grid,
    Link,
    Button,
    Divider
} from '@mui/material';
import { Icon } from '@iconify/react';
import Image from 'next/image';
import NextLink from 'next/link';

// Animations
const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-10px) rotate(1deg); }
  66% { transform: translateY(-5px) rotate(-0.5deg); }
`;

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

const fadeInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(255, 136, 0, 0.3); }
  50% { box-shadow: 0 0 30px rgba(255, 136, 0, 0.5); }
`;

// Styled Components
const FooterWrapper = styled(Box)(({ theme }) => ({
    position: 'relative',
    background: `linear-gradient(-45deg, #054ADA, #003FC1, #000, #054ADA, #003FC1)`,
    backgroundSize: '400% 400%',
    animation: `${gradientShift} 20s ease infinite`,
    overflow: 'hidden',
    paddingTop: '80px',
    paddingBottom: '40px',
    [theme.breakpoints.down('md')]: {
        paddingTop: '60px',
        paddingBottom: '30px',
    },
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
      radial-gradient(circle at 20% 20%, rgba(255, 136, 0, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255, 136, 0, 0.06) 0%, transparent 50%),
      radial-gradient(circle at 40% 60%, rgba(255, 255, 255, 0.03) 0%, transparent 50%)
    `,
        zIndex: 1,
    },
}));

const FloatingElement = styled(Box)(({ delay = 0, size = 80 }) => ({
    position: 'absolute',
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    background: 'linear-gradient(45deg, rgba(255, 136, 0, 0.08), rgba(255, 255, 255, 0.04))',
    animation: `${float} 12s ease-in-out infinite`,
    animationDelay: `${delay}s`,
    zIndex: 1,
}));

const ContentWrapper = styled(Container)(({ theme }) => ({
    position: 'relative',
    zIndex: 2,
    maxWidth: '1200px',
}));

const LogoContainer = styled(Box)(({ theme }) => ({
    animation: `${fadeInLeft} 1s ease-out`,
    marginBottom: '24px',
    '& img': {
        filter: 'brightness(0) invert(1)',
        transition: 'all 0.3s ease',
        '&:hover': {
            filter: 'brightness(0) invert(1) sepia(1) saturate(5) hue-rotate(25deg)',
            transform: 'scale(1.05)',
        },
    },
}));

const Description = styled(Typography)(({ theme }) => ({
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: '1rem',
    lineHeight: 1.6,
    fontFamily: '"DM Sans", sans-serif',
    maxWidth: '320px',
    marginBottom: '24px',
    animation: `${fadeInLeft} 1s ease-out 0.2s both`,
}));

const NavSection = styled(Box)(({ theme }) => ({
    animation: `${fadeInUp} 1s ease-out 0.4s both`,
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
}));

const NavColumn = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    listStyle: 'none',
    padding: 0,
    margin: 0,
}));

const NavTitle = styled(Typography)(({ theme }) => ({
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#fff',
    marginBottom: '16px',
    fontFamily: '"DM Sans", sans-serif',
    position: 'relative',
    '&::after': {
        content: '""',
        position: 'absolute',
        bottom: '-8px',
        left: '0',
        width: '40px',
        height: '2px',
        background: 'linear-gradient(90deg, #F80, #FFB84D)',
        borderRadius: '1px',
    },
}));

const NavLink = styled(Link)(({ theme }) => ({
    fontSize: '0.95rem',
    fontWeight: 500,
    color: 'rgba(255, 255, 255, 0.8)',
    textDecoration: 'none',
    fontFamily: '"DM Sans", sans-serif',
    transition: 'all 0.3s ease',
    position: 'relative',
    display: 'inline-block',
    '&::before': {
        content: '""',
        position: 'absolute',
        bottom: '-4px',
        left: '0',
        width: '0',
        height: '2px',
        background: 'linear-gradient(90deg, #F80, #FFB84D)',
        transition: 'width 0.3s ease',
    },
    '&:hover': {
        color: '#F80',
        transform: 'translateX(4px)',
        '&::before': {
            width: '100%',
        },
    },
}));

const ContactSection = styled(Box)(({ theme }) => ({
    animation: `${fadeInUp} 1s ease-out 0.6s both`,
}));

const ContactTitle = styled(Typography)(({ theme }) => ({
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#fff',
    marginBottom: '16px',
    fontFamily: '"DM Sans", sans-serif',
    position: 'relative',
    '&::after': {
        content: '""',
        position: 'absolute',
        bottom: '-8px',
        left: '0',
        width: '40px',
        height: '2px',
        background: 'linear-gradient(90deg, #F80, #FFB84D)',
        borderRadius: '1px',
    },
}));

const ContactItem = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
    '& .contact-icon': {
        color: '#F80',
        fontSize: '18px',
    },
}));

const ContactText = styled(Typography)(({ theme }) => ({
    fontWeight: 500,
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: '0.95rem',
    fontFamily: '"DM Sans", sans-serif',
    lineHeight: 1.4,
    '& a': {
        color: 'rgba(255, 255, 255, 0.8)',
        textDecoration: 'none',
        transition: 'all 0.3s ease',
        '&:hover': {
            color: '#F80',
            textDecoration: 'underline',
        },
    },
}));

const BackToTopButton = styled(Button, {
    shouldForwardProp: (prop) => prop !== 'visible',
})(({ theme, visible = false }) => ({
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    background: 'linear-gradient(45deg, #F80, #FFB84D)',
    backdropFilter: 'blur(20px)',
    border: '2px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '50%',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: 600,
    textTransform: 'none',
    padding: '16px',
    fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
    overflow: 'hidden',
    transition: 'all 0.4s ease',
    zIndex: 1000,
    width: '60px',
    height: '60px',
    minWidth: '60px',
    boxShadow: '0 8px 32px rgba(255, 136, 0, 0.4)',
    opacity: visible ? 1 : 0,
    transform: visible ? 'scale(1)' : 'scale(0)',
    animation: visible ? `${glow} 3s ease-in-out infinite` : 'none',
    [theme.breakpoints.down('sm')]: {
        bottom: '20px',
        right: '20px',
        width: '50px',
        height: '50px',
        minWidth: '50px',
        padding: '12px',
    },
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: '-100%',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
        transition: 'left 0.6s ease',
    },
    '&:hover': {
        background: 'linear-gradient(45deg, #FFB84D, #F80)',
        transform: visible ? 'scale(1.1)' : 'scale(0)',
        boxShadow: '0 12px 40px rgba(255, 136, 0, 0.6)',
        '&::before': {
            left: '100%',
        },
    },
}));

const SocialIcon = styled(Link)(({ theme }) => ({
    color: 'rgba(255, 255, 255, 0.7)',
    transition: 'all 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    textDecoration: 'none',
    '&:hover': {
        color: '#F80',
        background: 'rgba(255, 136, 0, 0.1)',
        borderColor: '#F80',
        transform: 'translateY(-2px) scale(1.05)',
        boxShadow: '0 4px 16px rgba(255, 136, 0, 0.3)',
    },
}));

const StyledDivider = styled(Divider)(({ theme }) => ({
    borderColor: 'rgba(255, 255, 255, 0.1)',
    margin: '40px 0',
    position: 'relative',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100px',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #F80, transparent)',
    },
}));

const BottomSection = styled(Box)(({ theme }) => ({
    animation: `${fadeInUp} 1s ease-out 1s both`,
}));

const LegalLink = styled(Link)(({ theme }) => ({
    fontSize: '0.875rem',
    color: 'rgba(255, 255, 255, 0.7)',
    textDecoration: 'none',
    fontFamily: '"DM Sans", sans-serif',
    transition: 'all 0.3s ease',
    '&:hover': {
        color: '#F80',
        textDecoration: 'underline',
    },
}));

const Copyright = styled(Typography)(({ theme }) => ({
    fontSize: '0.875rem',
    color: 'rgba(255, 255, 255, 0.6)',
    fontFamily: '"DM Sans", sans-serif',
}));

const GlowingOrb = styled(Box)(({ theme }) => ({
    position: 'absolute',
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255, 136, 0, 0.08) 0%, transparent 70%)',
    bottom: '10%',
    right: '10%',
    animation: `${pulse} 8s ease-in-out infinite`,
    zIndex: 1,
    filter: 'blur(40px)',
}));

const StunningFooter = () => {
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const footerElement = document.querySelector('footer');
            if (footerElement) {
                const footerTop = footerElement.offsetTop;
                const scrollPosition = window.scrollY + window.innerHeight;

                // Show button when footer is in view
                setShowBackToTop(scrollPosition >= footerTop + 100);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleScrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const navigationSections = [
        {
            title: 'Services',
            links: [
                { label: 'How We Work', href: '/how-we-work' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Pricing', href: '/pricing' },
            ]
        },
        {
            title: 'Company',
            links: [
                { label: 'About Us', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Contact Us', href: '/contact' },
            ]
        },
        {
            title: 'Resources',
            links: [
                { label: 'Sitemap', href: '/sitemap' },
            ]
        }
    ];

    const socialIcons = [];

    return (
        <FooterWrapper component="footer">
            {/* Floating Background Elements */}
            <FloatingElement delay={0} size={100} sx={{ top: '15%', left: '10%' }} />
            <FloatingElement delay={2} size={60} sx={{ top: '40%', right: '15%' }} />
            <FloatingElement delay={4} size={80} sx={{ bottom: '30%', left: '20%' }} />
            <GlowingOrb />

            <ContentWrapper>
                {/* Main Footer Content */}
                <Grid container spacing={4}>
                    {/* Logo and Description */}
                    <Grid item xs={12} md={4}>
                        <LogoContainer>
                            <NextLink href="/" passHref>
                                <Image
                                    src="/logo/footer.png"
                                    alt="Ethical Link Building Logo"
                                    width={220}
                                    height={55}
                                    style={{
                                        width: 'auto',
                                        height: 'auto',
                                        maxWidth: '220px',
                                        maxHeight: '55px',
                                        objectFit: 'contain',
                                        cursor: 'pointer',
                                    }}
                                />
                            </NextLink>
                        </LogoContainer>

                        <Description>
                            We're a premium link building agency that delivers outstanding
                            results globally. Transform your SEO strategy with ethical,
                            white-hat link building.
                        </Description>

                        {/* Contact Information */}
                        <ContactSection>
                            <ContactItem>
                                <Icon icon="mdi:email" className="contact-icon" />
                                <ContactText>
                                    <a href="mailto:info@ethicalbacklinks.com">info@ethicalbacklinks.com</a>
                                </ContactText>
                            </ContactItem>

                            <ContactItem>
                                <Icon icon="mdi:phone" className="contact-icon" />
                                <ContactText>
                                    <a href="tel:+966548647313">+966 54 864 7313</a>
                                </ContactText>
                            </ContactItem>
                        </ContactSection>
                    </Grid>

                    {/* Navigation Sections */}
                    <Grid item xs={12} md={8}>
                        <Grid container spacing={3}>
                            {navigationSections.map((section, sectionIndex) => (
                                <Grid item xs={12} sm={4} key={sectionIndex}>
                                    <NavSection>
                                        <NavTitle>{section.title}</NavTitle>
                                        <NavColumn>
                                            {section.links.map((link, linkIndex) => (
                                                <NavLink key={linkIndex} href={link.href}>
                                                    {link.label}
                                                </NavLink>
                                            ))}
                                        </NavColumn>
                                    </NavSection>
                                </Grid>
                            ))}
                        </Grid>
                    </Grid>
                </Grid>

                <StyledDivider />

                {/* Bottom Section */}
                <BottomSection>
                    <Grid container spacing={2} alignItems="center">
                        {/* Social Icons */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                {socialIcons.map((social, index) => (
                                    <SocialIcon
                                        key={index}
                                        href={social.href}
                                        aria-label={social.label}
                                    >
                                        <Icon icon={social.icon} width="20" height="20" />
                                    </SocialIcon>
                                ))}
                            </Box>
                        </Grid>

                        {/* Legal Links & Copyright */}
                        <Grid item xs={12} md={6}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    flexDirection: { xs: 'column', sm: 'row' },
                                    alignItems: { xs: 'flex-start', sm: 'center' },
                                    justifyContent: { xs: 'flex-start', md: 'flex-end' },
                                    gap: 2
                                }}
                            >
                                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                    <LegalLink href="/privacy">Privacy Policy</LegalLink>
                                    <LegalLink href="/cookies">Cookie Policy</LegalLink>
                                    <LegalLink href="/terms">Terms of Service</LegalLink>
                                </Box>
                                <Copyright sx={{ mt: { xs: 1, sm: 0 } }}>
                                    ©2025 Ethical Backlinks. All rights reserved.
                                </Copyright>
                            </Box>
                        </Grid>
                    </Grid>
                </BottomSection>
            </ContentWrapper>

            {/* Floating Back to Top Button */}
            <BackToTopButton
                onClick={handleScrollToTop}
                aria-label="Back to top"
                sx={{
                    opacity: showBackToTop ? 1 : 0,
                    visibility: showBackToTop ? 'visible' : 'hidden',
                }}
            >
                <Icon icon="mdi:arrow-up" width="24" height="24" />
            </BackToTopButton>
        </FooterWrapper>
    );
};

export default StunningFooter;