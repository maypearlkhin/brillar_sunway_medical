"use client";

import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import Link from "next/link";
import MobileNavDrawer from "@/components/layout/MobileNavDrawer";
import SunwayLogo from "@/components/layout/SunwayLogo";
import UtilityBar from "@/components/layout/UtilityBar";
import { primaryNavItems } from "@/components/layout/navConfig";
import { brandColors } from "@/theme/theme";

const navLinkSx = {
  color: brandColors.text,
  fontSize: { md: "0.75rem", lg: "0.8125rem" },
  fontWeight: 400,
  whiteSpace: "nowrap",
  px: { md: 0.5, lg: 0.75 },
  py: 0.25,
  borderRadius: 0.5,
  transition: "color 0.2s ease",
  "&:hover": {
    color: brandColors.teal,
  },
  "&:focus-visible": {
    outline: `2px solid ${brandColors.teal}`,
    outlineOffset: 2,
  },
} as const;

/**
 * Sticky site header with utility bar, primary navigation, and responsive drawer.
 * Desktop: two-row layout with logo left and nav links right.
 * Mobile/Tablet: hamburger opens a Drawer with full navigation.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleOpenMobileNav = () => setMobileOpen(true);
  const handleCloseMobileNav = () => setMobileOpen(false);

  return (
    <>
      <AppBar
        position="sticky"
        component="header"
        sx={{
          bgcolor: brandColors.white,
          color: brandColors.text,
        }}
      >
        {/* Top utility row — visible from tablet up in the header bar */}
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            borderBottom: `1px solid ${brandColors.divider}`,
          }}
        >
          <Container maxWidth="xl" disableGutters>
            <Toolbar
              variant="dense"
              disableGutters
              sx={{
                minHeight: { md: 32 },
                px: { xs: 1.5, md: 2, lg: 2.5 },
                py: 0.25,
                justifyContent: "flex-end",
              }}
            >
              <UtilityBar />
            </Toolbar>
          </Container>
        </Box>

        {/* Main navigation row */}
        <Container maxWidth="xl" disableGutters>
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 48, md: 52 },
              px: { xs: 1.5, md: 2, lg: 2.5 },
              py: { xs: 0.5, md: 0.75 },
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
            }}
          >
            {/* Brand logo — always visible */}
            <Box sx={{ flexShrink: 0 }}>
              <SunwayLogo variant="full" />
            </Box>

            {/* Desktop primary navigation */}
            <Box
              component="nav"
              aria-label="Primary navigation"
              sx={{
                display: { xs: "none", lg: "flex" },
                alignItems: "center",
                flex: 1,
                justifyContent: "flex-end",
                gap: 0,
              }}
            >
              <IconButton
                component={Link}
                href="/"
                aria-label="Home"
                size="small"
                sx={{
                  color: brandColors.teal,
                  p: 0.5,
                  mr: 0.25,
                  "&:hover": { bgcolor: "rgba(0, 163, 177, 0.08)" },
                }}
              >
                <HomeIcon fontSize="small" />
              </IconButton>

              {primaryNavItems.map((item) => (
                <Typography
                  key={item.label}
                  component={Link}
                  href={item.href}
                  sx={navLinkSx}
                >
                  {item.label}
                </Typography>
              ))}

              <IconButton
                aria-label="Search"
                size="small"
                sx={{
                  color: brandColors.text,
                  p: 0.5,
                  ml: 0.25,
                  "&:hover": { color: brandColors.teal, bgcolor: "rgba(0, 163, 177, 0.08)" },
                }}
              >
                <SearchIcon fontSize="small" />
              </IconButton>
            </Box>

            {/* Tablet: show search + hamburger */}
            <Box
              sx={{
                display: { xs: "none", md: "flex", lg: "none" },
                alignItems: "center",
                gap: 0.5,
              }}
            >
              <IconButton aria-label="Search" size="small" sx={{ color: brandColors.text, p: 0.5 }}>
                <SearchIcon fontSize="small" />
              </IconButton>
              <IconButton
                aria-label="Open navigation menu"
                aria-controls="mobile-nav-drawer"
                aria-expanded={mobileOpen}
                onClick={handleOpenMobileNav}
                edge="end"
                size="small"
                sx={{ color: brandColors.text, p: 0.5 }}
              >
                <MenuIcon fontSize="small" />
              </IconButton>
            </Box>

            {/* Mobile: hamburger only */}
            <Box sx={{ display: { xs: "flex", md: "none" }, alignItems: "center" }}>
              <IconButton
                aria-label="Open navigation menu"
                aria-controls="mobile-nav-drawer"
                aria-expanded={mobileOpen}
                onClick={handleOpenMobileNav}
                edge="end"
                size="small"
                sx={{ color: brandColors.text, p: 0.5 }}
              >
                <MenuIcon fontSize="small" />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>

        {/* Subtle divider under main row on smaller screens where utility bar is hidden */}
        <Divider
          sx={{
            display: { xs: "block", md: "none" },
            borderColor: brandColors.divider,
          }}
        />
      </AppBar>

      <MobileNavDrawer
        open={mobileOpen}
        onClose={handleCloseMobileNav}
        navItems={primaryNavItems}
      />
    </>
  );
}
