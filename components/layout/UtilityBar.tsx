"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LanguageIcon from "@mui/icons-material/Language";
import SunwayLogo from "@/components/layout/SunwayLogo";
import { brandColors } from "@/theme/theme";

const healthcareUnits = [
  "Sunway Medical Centre",
  "Sunway Medical Centre Damansara",
  "Sunway Home Healthcare",
];

const languages = [
  { code: "EN", label: "English" },
  { code: "BM", label: "Bahasa Malaysia" },
  { code: "CN", label: "中文" },
];

type UtilityBarProps = {
  /** When true, utility controls stack vertically (used inside the mobile drawer). */
  vertical?: boolean;
};

/**
 * Top utility row: compact logo, healthcare unit selector, and language picker.
 * Hidden on the smallest screens in the header; duplicated inside the mobile drawer.
 */
export default function UtilityBar({ vertical = false }: UtilityBarProps) {
  const [healthcareAnchor, setHealthcareAnchor] = useState<null | HTMLElement>(null);
  const [languageAnchor, setLanguageAnchor] = useState<null | HTMLElement>(null);
  const [selectedLanguage, setSelectedLanguage] = useState("EN");

  const utilityButtonSx = {
    color: brandColors.text,
    fontSize: "0.75rem",
    fontWeight: 400,
    px: vertical ? 0 : 1,
    py: vertical ? 0.75 : 0.25,
    minWidth: "auto",
    justifyContent: vertical ? "flex-start" : "center",
    "&:hover": {
      bgcolor: "transparent",
      color: brandColors.teal,
    },
  } as const;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: vertical ? "stretch" : "center",
        flexDirection: vertical ? "column" : "row",
        justifyContent: "flex-end",
        gap: vertical ? 0 : 0.25,
        width: vertical ? "100%" : "auto",
      }}
    >
      <SunwayLogo variant="compact" />

      {!vertical && (
        <Divider
          orientation="vertical"
          flexItem
          sx={{ mx: 0.75, borderColor: brandColors.divider, alignSelf: "stretch", my: 0.5 }}
        />
      )}

      <Button
        id="healthcare-unit-button"
        aria-controls={healthcareAnchor ? "healthcare-unit-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={healthcareAnchor ? "true" : undefined}
        onClick={(event) => setHealthcareAnchor(event.currentTarget)}
        endIcon={<KeyboardArrowDownIcon sx={{ fontSize: "0.875rem" }} />}
        sx={utilityButtonSx}
      >
        Healthcare Unit
      </Button>
      <Menu
        id="healthcare-unit-menu"
        anchorEl={healthcareAnchor}
        open={Boolean(healthcareAnchor)}
        onClose={() => setHealthcareAnchor(null)}
        slotProps={{ list: { "aria-labelledby": "healthcare-unit-button" } }}
      >
        {healthcareUnits.map((unit) => (
          <MenuItem key={unit} onClick={() => setHealthcareAnchor(null)}>
            {unit}
          </MenuItem>
        ))}
      </Menu>

      {!vertical && (
        <Divider
          orientation="vertical"
          flexItem
          sx={{ mx: 0.75, borderColor: brandColors.divider, alignSelf: "stretch", my: 0.5 }}
        />
      )}

      <Button
        id="language-button"
        aria-controls={languageAnchor ? "language-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={languageAnchor ? "true" : undefined}
        onClick={(event) => setLanguageAnchor(event.currentTarget)}
        startIcon={<LanguageIcon sx={{ color: brandColors.teal, fontSize: "1rem" }} />}
        endIcon={<KeyboardArrowDownIcon sx={{ fontSize: "0.875rem" }} />}
        sx={utilityButtonSx}
      >
        {selectedLanguage}
      </Button>
      <Menu
        id="language-menu"
        anchorEl={languageAnchor}
        open={Boolean(languageAnchor)}
        onClose={() => setLanguageAnchor(null)}
        slotProps={{ list: { "aria-labelledby": "language-button" } }}
      >
        {languages.map((language) => (
          <MenuItem
            key={language.code}
            selected={language.code === selectedLanguage}
            onClick={() => {
              setSelectedLanguage(language.code);
              setLanguageAnchor(null);
            }}
          >
            {language.label}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
