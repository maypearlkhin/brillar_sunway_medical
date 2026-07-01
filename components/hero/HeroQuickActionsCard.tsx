"use client";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { quickActionIconMap } from "@/components/hero/QuickActionIcons";
import { heroStyles, quickActions, type QuickAction } from "@/components/hero/heroConfig";
import { brandColors } from "@/theme/theme";

type QuickActionItemProps = {
  action: QuickAction;
  isFirst?: boolean;
};

function QuickActionItem({ action, isFirst = false }: QuickActionItemProps) {
  const Icon = quickActionIconMap[action.icon];

  return (
    <Box
      component={Link}
      href={action.href}
      className="quick-action-item"
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        bgcolor: "#FFFFFF",
        color: brandColors.text,
        px: { xs: 1.5, md: 2.5 },
        py: { xs: 2, md: 2.75 },
        gap: 1,
        cursor: "pointer",
        transition: "background-color 0.25s ease",
        "&:hover": {
          bgcolor: heroStyles.accentTeal,
          "& .quick-action-icon": {
            color: "#FFFFFF",
          },
          "& .quick-action-label": {
            color: "#FFFFFF",
          },
        },
        ...(isFirst && {
          borderTopLeftRadius: { xs: 0, md: "20px" },
        }),
        "&:focus-visible": {
          outline: `2px solid ${heroStyles.accentTeal}`,
          outlineOffset: -2,
        },
      }}
    >
      <Icon
        className="quick-action-icon"
        sx={{
          fontSize: { xs: 40, md: 48 },
          color: heroStyles.accentTeal,
          transition: "color 0.25s ease",
        }}
      />

      <Typography
        className="quick-action-label"
        align="center"
        sx={{
          fontSize: { xs: "0.75rem", sm: "0.8125rem", md: "0.875rem" },
          fontWeight: 400,
          lineHeight: 1.3,
          transition: "color 0.25s ease",
        }}
      >
        {action.label}
      </Typography>
    </Box>
  );
}

/** White quick-action card — teal icons on white, white icons on teal hover. */
export default function HeroQuickActionsCard() {
  return (
    <Card
      elevation={0}
      sx={{
        position: "absolute",
        bottom: 0,
        right: 0,
        left: { xs: 0, md: "auto" },
        width: { xs: "100%", md: "58%", lg: "52%" },
        maxWidth: { md: 680 },
        borderRadius: { xs: 0, md: "20px 0 0 0" },
        boxShadow: heroStyles.cardShadow,
        zIndex: 3,
        overflow: "hidden",
        bgcolor: "#FFFFFF",
      }}
    >
      <Stack
        direction="row"
        divider={
          <Divider
            orientation="vertical"
            flexItem
            sx={{ borderColor: brandColors.divider }}
          />
        }
        sx={{ display: { xs: "none", sm: "flex" } }}
      >
        {quickActions.map((action, index) => (
          <QuickActionItem key={action.id} action={action} isFirst={index === 0} />
        ))}
      </Stack>

      <Grid container sx={{ display: { xs: "flex", sm: "none" } }}>
        {quickActions.map((action, index) => (
          <Grid key={action.id} size={{ xs: 4 }}>
            <Box
              sx={{
                borderRight:
                  index < quickActions.length - 1
                    ? `1px solid ${brandColors.divider}`
                    : "none",
              }}
            >
              <QuickActionItem action={action} isFirst={index === 0} />
            </Box>
          </Grid>
        ))}
      </Grid>
    </Card>
  );
}
