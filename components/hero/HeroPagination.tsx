"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { heroSlides, heroStyles } from "@/components/hero/heroConfig";

type HeroPaginationProps = {
  activeIndex: number;
  onChange: (index: number) => void;
};

/**
 * Vertical carousel dots in the left margin — outside the hero image.
 */
export default function HeroPagination({ activeIndex, onChange }: HeroPaginationProps) {
  return (
    <Stack
      spacing={1.25}
      role="tablist"
      aria-label="Hero carousel pagination"
      sx={{
        alignItems: "center",
      }}
    >
      {heroSlides.map((slide, index) => {
        const isActive = index === activeIndex;

        return (
          <Box
            key={slide.id}
            component="button"
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => onChange(index)}
            sx={{
              width: isActive ? 14 : 8,
              height: isActive ? 14 : 8,
              borderRadius: "50%",
              border: isActive ? `2px solid ${heroStyles.accentTeal}` : "none",
              bgcolor: isActive ? "transparent" : heroStyles.accentTeal,
              p: 0,
              cursor: "pointer",
              transition: "all 0.2s ease",
              opacity: isActive ? 1 : 0.85,
              "&:hover": {
                opacity: 1,
                transform: "scale(1.15)",
              },
              "&:focus-visible": {
                outline: `2px solid ${heroStyles.accentTeal}`,
                outlineOffset: 2,
              },
            }}
          />
        );
      })}
    </Stack>
  );
}
