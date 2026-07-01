"use client";

import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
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
  fontSize: { md: "0.8125rem", lg: "0.875rem" },
  fontWeight: 400,
  whiteSpace: "nowrap",
  px: { md: 0.625, lg: 0.875 },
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
 * Sticky site header — large logo left spanning full header height;
 * utility bar and primary nav stacked on the right (desktop).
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
        <Container maxWidth="xl" disableGutters>
          <Box
            sx={{
              display: "flex",
              alignItems: "stretch",
              px: { xs: 1.5, md: 2, lg: 2.5, xl: 3 },
            }}
          >
            {/* Large brand logo — spans full header height */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
                py: { xs: 1, md: 1.25, lg: 1.5 },
                pr: { xs: 1.5, md: 2.5, lg: 3.5, xl: 4 },
              }}
            >
              <SunwayLogo variant="full" />
            </Box>

            {/* Utility + primary nav */}
            <Box
              sx={{
                flex: 1,
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
              }}
            >
              {/* Top utility row — desktop/tablet */}
              <Box
                sx={{
                  display: { xs: "none", md: "flex" },
                  justifyContent: "flex-end",
                  alignItems: "center",
                  flex: 1,
                  minHeight: 36,
                  pt: 0.75,
                  pb: 0.5,
                  borderBottom: `1px solid ${brandColors.divider}`,
                }}
              >
                <UtilityBar />
              </Box>

              {/* Primary navigation row */}
              <Box
                component="nav"
                aria-label="Primary navigation"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  minHeight: { xs: 48, md: 52, lg: 56 },
                  py: { xs: 0.5, md: 0.75, lg: 1 },
                  gap: 0,
                }}
              >
                {/* Desktop navigation */}
                <Box
                  sx={{
                    display: { xs: "none", lg: "flex" },
                    alignItems: "center",
                    justifyContent: "flex-end",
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
                      mr: 0.5,
                      "&:hover": { bgcolor: "rgba(0, 163, 177, 0.08)" },
                    }}
                  >
                    <HomeIcon sx={{ fontSize: "1.125rem" }} />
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
                      ml: 0.5,
                      "&:hover": { color: brandColors.teal, bgcolor: "rgba(0, 163, 177, 0.08)" },
                    }}
                  >
                    <SearchIcon sx={{ fontSize: "1.125rem" }} />
                  </IconButton>
                </Box>

                {/* Tablet: search + hamburger */}
                <Box
                  sx={{
                    display: { xs: "none", md: "flex", lg: "none" },
                    alignItems: "center",
                    gap: 0.5,
                    ml: "auto",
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
                <Box
                  sx={{
                    display: { xs: "flex", md: "none" },
                    alignItems: "center",
                    ml: "auto",
                  }}
                >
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
              </Box>
            </Box>
          </Box>
        </Container>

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
