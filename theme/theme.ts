"use client";

import { createTheme } from "@mui/material/styles";

/** Sunway Medical Centre brand palette derived from the reference design. */
export const brandColors = {
  red: "#E31837",
  teal: "#00A3B1",
  text: "#333333",
  textMuted: "#666666",
  divider: "#E0E0E0",
  white: "#FFFFFF",
} as const;

const theme = createTheme({
  palette: {
    primary: {
      main: brandColors.teal,
    },
    secondary: {
      main: brandColors.red,
    },
    text: {
      primary: brandColors.text,
      secondary: brandColors.textMuted,
    },
    divider: brandColors.divider,
    background: {
      default: brandColors.white,
      paper: brandColors.white,
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: "inherit",
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
        },
      },
    },
  },
});

export default theme;
