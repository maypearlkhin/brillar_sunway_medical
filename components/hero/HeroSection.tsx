"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import HeroCarousel from "@/components/hero/HeroCarousel";
import HeroPagination from "@/components/hero/HeroPagination";
import HeroQuickActionsCard from "@/components/hero/HeroQuickActionsCard";
import { heroHeights, pageLayout } from "@/components/layout/pageLayout";

/**
 * Hero layout: [left dots gutter] [image + bottom card]
 * Teal side button is fixed globally via StickySideButton in layout.
 */
export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Box
      component="section"
      aria-label="Sunway Medical Centre campus overview"
      sx={{
        width: "100%",
        bgcolor: "#FFFFFF",
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          px: pageLayout.containerPx,
          pr: { xs: 2, sm: 2.5, md: 3.5, lg: 5 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: pageLayout.heroGutterGap,
          }}
        >
          <Box
            sx={{
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: pageLayout.heroGutterWidth,
            }}
          >
            <HeroPagination activeIndex={activeIndex} onChange={setActiveIndex} />
          </Box>

          <Box
            sx={{
              position: "relative",
              flex: 1,
              minWidth: 0,
              minHeight: {
                xs: heroHeights.xs,
                sm: heroHeights.sm,
                md: heroHeights.md,
                lg: heroHeights.lg,
              },
              borderRadius: { xs: "16px 16px 0 0", md: "24px 24px 0 0" },
              overflow: "hidden",
              bgcolor: "#1a1a2e",
            }}
          >
            <HeroCarousel activeIndex={activeIndex} onIndexChange={setActiveIndex} />
            <HeroQuickActionsCard />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
