"use client";

import IconButton from "@mui/material/IconButton";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import { heroStyles } from "@/components/hero/heroConfig";

/**
 * Fixed teal profile tab on the right edge — stays visible while scrolling (position: fixed).
 */
export default function StickySideButton() {
  return (
    <IconButton
      aria-label="User profile"
      sx={{
        position: "fixed",
        right: 0,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 1200,
        width: { xs: 44, md: 52 },
        height: { xs: 44, md: 52 },
        borderRadius: "8px 0 0 8px",
        bgcolor: heroStyles.accentTeal,
        color: "#FFFFFF",
        boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
        transition: "background-color 0.25s ease",
        "&:hover": {
          bgcolor: heroStyles.accentTealDark,
        },
      }}
    >
      <PersonOutlinedIcon sx={{ fontSize: { xs: 22, md: 26 } }} />
    </IconButton>
  );
}
