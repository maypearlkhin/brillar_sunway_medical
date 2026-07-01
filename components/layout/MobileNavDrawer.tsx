"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import Link from "next/link";
import UtilityBar from "@/components/layout/UtilityBar";
import { brandColors } from "@/theme/theme";
import type { NavItem } from "@/components/layout/navConfig";

type MobileNavDrawerProps = {
  open: boolean;
  onClose: () => void;
  navItems: NavItem[];
};

/**
 * Slide-out navigation for tablet and mobile viewports.
 * Includes utility controls and the full primary navigation list.
 */
export default function MobileNavDrawer({
  open,
  onClose,
  navItems,
}: MobileNavDrawerProps) {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      slotProps={{
        paper: {
          sx: { width: { xs: "100%", sm: 320 }, px: 2, py: 2 },
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: brandColors.text }}>
          Menu
        </Typography>
        <IconButton onClick={onClose} aria-label="Close navigation menu">
          <CloseIcon />
        </IconButton>
      </Box>

      <UtilityBar vertical />

      <Divider sx={{ my: 2, borderColor: brandColors.divider }} />

      <List component="nav" aria-label="Mobile primary navigation">
        <ListItemButton component={Link} href="/" onClick={onClose}>
          <HomeIcon sx={{ color: brandColors.teal, mr: 1.5, fontSize: "1.25rem" }} />
          <ListItemText primary="Home" />
        </ListItemButton>

        {navItems.map((item) => (
          <ListItemButton
            key={item.label}
            component={Link}
            href={item.href}
            onClick={onClose}
          >
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}

        <ListItemButton onClick={onClose} aria-label="Search">
          <SearchIcon sx={{ color: brandColors.text, mr: 1.5 }} />
          <ListItemText primary="Search" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}
