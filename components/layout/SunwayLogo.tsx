"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Link from "next/link";
import { brandColors } from "@/theme/theme";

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
        display: "inline-flex",
        flexShrink: 0,
        lineHeight: 0,
      }}
    >
      <Image
        src="/images/sunway-logo.png"
        alt="Sunway Medical Centre – Sunway City Kuala Lumpur"
        width={200}
        height={56}
        priority
        quality={100}
        unoptimized
        style={{
          width: "auto",
          height: "auto",
          maxHeight: 56,
          maxWidth: "100%",
          objectFit: "contain",
        }}
        sizes="(max-width: 600px) 160px, 200px"
      />
    </Box>
  );
}
