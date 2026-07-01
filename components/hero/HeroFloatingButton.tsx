"use client";

import IconButton from "@mui/material/IconButton";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import { heroStyles } from "@/components/hero/heroConfig";

/**
 * Teal profile button in the right margin — outside the hero image.
 */
export default function HeroFloatingButton() {
  return (
    <IconButton
      aria-label="User profile"
      sx={{
        width: { xs: 40, sm: 44, md: 48 },
        height: { xs: 40, sm: 44, md: 48 },
        borderRadius: "8px",
        bgcolor: heroStyles.accentTeal,
        color: "#FFFFFF",
        boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
        transition: "all 0.25s ease",
        "&:hover": {
          bgcolor: heroStyles.accentTealDark,
          transform: "translateY(-2px)",
          boxShadow: "0 6px 16px rgba(0,0,0,0.18)",
        },
      }}
    >
      <PersonOutlinedIcon sx={{ fontSize: { xs: 20, md: 24 } }} />
    </IconButton>
  );
}
