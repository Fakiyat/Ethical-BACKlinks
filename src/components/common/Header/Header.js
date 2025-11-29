import React, { useState, useEffect, useMemo } from "react";
import { styled, keyframes } from "@mui/material/styles";
import {
  AppBar,
  Box,
  Toolbar,
  Container,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Icon } from "@iconify/react";
import Image from "next/image";
import NextLink from "next/link";

import StyledButton from "@/components/ui/CustomButton/CustomButton";
import { LeadForm } from "../LeadForm";

/* -----------------------------------------------------------
   ANIMATIONS
----------------------------------------------------------- */
const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

/* -----------------------------------------------------------
   STYLED COMPONENTS
----------------------------------------------------------- */
const StyledAppBar = styled(AppBar)(({ hidden }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  zIndex: 1200,
  transform: hidden ? "translateY(-100%)" : "translateY(0)",
  transition: "transform .28s ease",
  background: "rgba(0, 61, 194, 0.08)",
  backdropFilter: "blur(10px)",
  borderBottom: "1px solid transparent",
  boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
}));

const Logo = styled(Box)({
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
  transition: "transform .3s ease",

  "&:hover": {
    transform: "scale(1.06)",
  },
});

const NavButton = styled(Box)(({ active }) => ({
  color: active ? "#F80" : "#ffffffcc",
  fontWeight: 600,
  fontSize: "1.05rem",
  padding: "10px 16px",
  borderRadius: "14px",
  textTransform: "none",
  cursor: "pointer",
  fontFamily: '"Factor A", sans-serif',
  transition: "all .25s ease",

  "&:hover": {
    color: "#F80",
    background: "rgba(255,136,0,0.15)",
  },

  ...(active && {
    background: "rgba(255,136,0,0.22)",
  }),
}));

const MenuButton = styled(IconButton)({
  marginLeft: "auto",
  color: "#fff",
  width: "48px",
  height: "48px",
  background: "rgba(255,255,255,0.12)",
  borderRadius: "14px",
  transition: "all .3s ease",

  "&:hover": {
    background: "rgba(255,136,0,0.22)",
    transform: "scale(1.1)",
  },
});

const MobileDrawer = styled(Drawer)(({ theme }) => ({
  "& .MuiDrawer-paper": {
    width: "82vw",
    maxWidth: 340,
    background: "rgba(10, 25, 47, 0.7)",
    backdropFilter: "blur(22px) saturate(160%)",
    borderRight: "1px solid rgba(255,255,255,0.12)",
    padding: "24px 18px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
}));

const MobileNavItem = styled(ListItem)({
  padding: "14px 16px",
  margin: "6px 0",
  borderRadius: "14px",
  cursor: "pointer",
  transition: "all .25s ease",

  "&:hover": {
    background: "rgba(255,255,255,0.08)",
    transform: "translateX(6px)",
  },

  "& .MuiListItemText-primary": {
    color: "#fff",
    fontSize: "1.15rem",
    fontWeight: 500,
  },
});

/* -----------------------------------------------------------
   NAVBAR MAIN COMPONENT
----------------------------------------------------------- */
const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeNav, setActiveNav] = useState("");
  const [leadFormOpen, setLeadFormOpen] = useState(false);

  /* ---------------------------------------------------------
     SCROLL BEHAVIOR (Optimized Throttled Listener)
  --------------------------------------------------------- */
  useEffect(() => {
    let last = 0;

    const handleScroll = () => {
      const current = window.scrollY;

      if (Math.abs(current - last) < 10) return; // throttle
      setHidden(current > 40);
      last = current;
    };

    const interval = setInterval(handleScroll, 100);
    return () => clearInterval(interval);
  }, []);

  /* ---------------------------------------------------------
     NAV ITEMS
  --------------------------------------------------------- */
  const navItems = useMemo(
    () => [
      { title: "Services", href: "/services" },
      { title: "Blog", href: "/blog" },
      { title: "Pricing", href: "/pricing" },
      { title: "Case Studies", href: "/case-studies" },
      { title: "About", href: "/about" },
    ],
    []
  );

  return (
    <>
      <StyledAppBar hidden={hidden ? 1 : 0}>
        <Container maxWidth="xl">
          <Toolbar sx={{ height: 60 }}>
            {/* LOGO */}
            <NextLink href="/" passHref>
              <Logo>
                <Image
                  src="/logo/ethical backlinks.png"
                  alt="Ethical Backlinks Logo"
                  width={180}
                  height={55}
                  priority
                  style={{ width: isMobile ? 140 : 180 }}
                />
              </Logo>
            </NextLink>

            {/* DESKTOP NAVIGATION */}
            {!isMobile && (
              <Box
                sx={{
                  display: "flex",
                  ml: "auto",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {navItems.map((item, idx) => (
                  <NextLink key={idx} href={item.href} passHref>
                    <NavButton
                      active={activeNav === item.title}
                      onClick={() => setActiveNav(item.title)}
                      sx={{
                        animation: `${slideDown} .6s ease-out ${
                          idx * 0.1
                        }s both`,
                      }}
                    >
                      {item.title}
                    </NavButton>
                  </NextLink>
                ))}

                <StyledButton
                  onClick={() => setLeadFormOpen(true)}
                  variant="primary"
                >
                  Get Started
                </StyledButton>
              </Box>
            )}

            {/* MOBILE MENU BUTTON */}
            {isMobile && (
              <MenuButton onClick={() => setMobileOpen(true)}>
                <Icon icon="mdi:menu" width={26} height={26} />
              </MenuButton>
            )}
          </Toolbar>
        </Container>
      </StyledAppBar>

      {/* MOBILE DRAWER */}
      <MobileDrawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      >
        <List>
          {navItems.map((item, idx) => (
            <MobileNavItem
              key={idx}
              sx={{ animation: `${slideUp} .6s ease-out ${idx * 0.1}s both` }}
              onClick={() => {
                setActiveNav(item.title);
                setMobileOpen(false);
              }}
            >
              <NextLink href={item.href} passHref>
                <ListItemText primary={item.title} />
              </NextLink>
            </MobileNavItem>
          ))}
        </List>

        <Box sx={{ px: 4, mb: 4 }}>
          <StyledButton href="/contact" fullWidth variant="primary">
            Get Started Free
          </StyledButton>
        </Box>
      </MobileDrawer>
      <LeadForm open={leadFormOpen} onClose={() => setLeadFormOpen(false)} />
    </>
  );
};

export default Navbar;
