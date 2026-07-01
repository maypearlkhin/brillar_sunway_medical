"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Link from "next/link";
import { brandColors } from "@/theme/theme";

const LOGO_WIDTH = 266;
const LOGO_HEIGHT = 122;

type SunwayLogoProps = {
  /** "full" shows the complete stacked logo; "compact" shows only the red SUNWAY wordmark. */
  variant?: "full" | "compact";
};

/**
 * Sunway Medical Centre logo using the official transparent PNG asset.
 * Compact variant uses typography for the utility bar small wordmark.
 */
export default function SunwayLogo({ variant = "full" }: SunwayLogoProps) {
  if (variant === "compact") {
    return (
      <Box component={Link} href="/" aria-label="Sunway home" sx={{ textDecoration: "none" }}>
        <Typography
          component="span"
          sx={{
            color: brandColors.red,
            fontWeight: 700,
            fontStyle: "italic",
            fontSize: { xs: "0.6875rem", sm: "0.75rem" },
            letterSpacing: "0.02em",
            lineHeight: 1.1,
            display: "block",
          }}
        >
          SUNWAY
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component={Link}
      href="/"
      aria-label="Sunway Medical Centre – Sunway City Kuala Lumpur"
      sx={{
        textDecoration: "none",
        display: "block",
        flexShrink: 0,
        lineHeight: 0,
        position: "relative",
        height: { xs: 58, sm: 72, md: 90, lg: 102, xl: 110 },
        width: {
          xs: (58 * LOGO_WIDTH) / LOGO_HEIGHT,
          sm: (72 * LOGO_WIDTH) / LOGO_HEIGHT,
          md: (90 * LOGO_WIDTH) / LOGO_HEIGHT,
          lg: (102 * LOGO_WIDTH) / LOGO_HEIGHT,
          xl: (110 * LOGO_WIDTH) / LOGO_HEIGHT,
        },
      }}
    >
      <Image
        src="/images/sunway-logo.png"
        alt="Sunway Medical Centre – Sunway City Kuala Lumpur"
        fill
        priority
        quality={100}
        unoptimized
        sizes="(max-width: 600px) 127px, (max-width: 1200px) 196px, 238px"
        style={{
          objectFit: "contain",
          objectPosition: "left center",
        }}
      />
    </Box>
  );
}
