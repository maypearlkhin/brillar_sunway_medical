"use client";

import { useCallback, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Image from "next/image";
import Link from "next/link";
import { pageLayout, technologyHeights } from "@/components/layout/pageLayout";
import {
  technologySlides,
  technologyStyles,
} from "@/components/technology/technologyConfig";
import { brandColors } from "@/theme/theme";

const SWIPE_THRESHOLD = 50;

/**
 * Our Technology — mirrors hero horizontal layout so text aligns with hero image left edge.
 * Section height is ~2/3 of the hero image height.
 */
export default function TechnologySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(0);

  const goToSlide = useCallback((index: number) => {
    const total = technologySlides.length;
    setActiveIndex(((index % total) + total) % total);
  }, []);

  const handlePrev = () => goToSlide(activeIndex - 1);
  const handleNext = () => goToSlide(activeIndex + 1);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const delta = touchStartX.current - event.changedTouches[0].clientX;
    if (delta > SWIPE_THRESHOLD) handleNext();
    if (delta < -SWIPE_THRESHOLD) handlePrev();
  };

  const slide = technologySlides[activeIndex];

  return (
    <Box
      component="section"
      aria-label="Our Technology"
      sx={{
        position: "relative",
        bgcolor: "#FFFFFF",
        overflow: "hidden",
        py: { xs: 2, sm: 2.5, md: 3 },
        pt: { xs: 3.5, sm: 4.5, md: 5, lg: 5.5 },
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          "&::before, &::after": {
            content: '""',
            position: "absolute",
            width: "140%",
            height: "1px",
            bgcolor: technologyStyles.goldLight,
            left: "-20%",
          },
          "&::before": {
            top: "22%",
            transform: "rotate(-22deg)",
          },
          "&::after": {
            top: "48%",
            transform: "rotate(-22deg)",
            bgcolor: "#E8E0D4",
          },
        }}
      />

      <Box
        aria-hidden
        sx={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: { xs: "28%", md: "20%", lg: "16%" },
          bgcolor: technologyStyles.goldTriangle,
          clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
          zIndex: 0,
        }}
      />

      <Container
        maxWidth="xl"
        sx={{ position: "relative", zIndex: 1, px: pageLayout.containerPx }}
      >
        {/* Same flex row as hero: gutter spacer + content aligned to hero image column */}
        <Box
          sx={{
            display: "flex",
            gap: pageLayout.heroGutterGap,
            alignItems: "flex-start",
          }}
        >
          {/* Invisible spacer — matches hero pagination gutter width */}
          <Box
            aria-hidden
            sx={{
              flexShrink: 0,
              width: pageLayout.heroGutterWidth,
            }}
          />

          {/* Content area — same width as hero image */}
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: { xs: 3, md: 2, lg: 3 },
              alignItems: { xs: "stretch", md: "flex-start" },
              minHeight: {
                xs: technologyHeights.xs,
                sm: technologyHeights.sm,
                md: technologyHeights.md,
                lg: technologyHeights.lg,
              },
            }}
          >
            {/* Left text */}
            <Box
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              sx={{
                flex: { md: "0 0 46%" },
                maxWidth: { md: 480 },
                pt: { xs: 0.5, md: 1 },
                display: "flex",
                flexDirection: "column",
                minHeight: {
                  md: technologyHeights.md,
                  lg: technologyHeights.lg,
                },
              }}
            >
              <Typography
                sx={{
                  fontFamily: technologyStyles.fontSans,
                  fontSize: { xs: "0.6875rem", md: "0.75rem" },
                  fontWeight: 500,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: technologyStyles.label,
                  mb: 1.25,
                }}
              >
                Our Technology
              </Typography>

              <Box sx={{ overflow: "hidden", width: "100%" }}>
                <Box
                  sx={{
                    display: "flex",
                    width: `${technologySlides.length * 100}%`,
                    transform: `translateX(-${(activeIndex * 100) / technologySlides.length}%)`,
                    transition: "transform 0.45s ease-in-out",
                  }}
                >
                  {technologySlides.map((item) => (
                    <Box
                      key={item.id}
                      sx={{
                        flex: `0 0 ${100 / technologySlides.length}%`,
                        width: `${100 / technologySlides.length}%`,
                      }}
                    >
                      <Typography
                        component="h2"
                        sx={{
                          fontFamily: technologyStyles.fontSerif,
                          fontSize: { xs: "1.625rem", sm: "1.75rem", md: "2rem", lg: "2.125rem" },
                          fontWeight: 600,
                          color: technologyStyles.gold,
                          lineHeight: 1.2,
                          mb: 0,
                          letterSpacing: "0.01em",
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: technologyStyles.fontBody,
                          fontSize: { xs: "0.75rem", md: "0.8125rem" },
                          fontWeight: 300,
                          lineHeight: 1.32,
                          color: technologyStyles.paragraph,
                          letterSpacing: "0.015em",
                          pt: { xs: 2.5, sm: 3, md: 3.5 },
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>

              <Stack
                direction="row"
                spacing={1.25}
                sx={{
                  alignItems: "center",
                  mt: { xs: 3, md: "auto" },
                  pt: { md: 3.5 },
                }}
              >
                <Button
                  component={Link}
                  href={slide.learnMoreHref}
                  variant="contained"
                  disableElevation
                  sx={{
                    bgcolor: technologyStyles.teal,
                    color: "#FFFFFF",
                    fontFamily: technologyStyles.fontSans,
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    px: 3,
                    py: 1,
                    borderRadius: "999px",
                    flexShrink: 0,
                    "&:hover": { bgcolor: technologyStyles.tealDark },
                  }}
                >
                  LEARN MORE
                </Button>

                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                  <IconButton
                    aria-label="Previous technology slide"
                    onClick={handlePrev}
                    sx={{
                      width: 34,
                      height: 34,
                      border: `1px solid ${brandColors.divider}`,
                      bgcolor: "#FFFFFF",
                      color: technologyStyles.teal,
                      "&:hover": { bgcolor: "#F7F7F7" },
                    }}
                  >
                    <ChevronLeftIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    aria-label="Next technology slide"
                    onClick={handleNext}
                    sx={{
                      width: 34,
                      height: 34,
                      border: `1px solid ${brandColors.divider}`,
                      bgcolor: "#FFFFFF",
                      color: technologyStyles.teal,
                      "&:hover": { bgcolor: "#F7F7F7" },
                    }}
                  >
                    <ChevronRightIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </Stack>
            </Box>
            <Box
              sx={{
                flex: 1,
                position: "relative",
                minHeight: {
                  xs: technologyHeights.xs - 40,
                  sm: technologyHeights.sm - 40,
                  md: technologyHeights.md,
                  lg: technologyHeights.lg,
                },
                height: {
                  xs: technologyHeights.xs - 40,
                  sm: technologyHeights.sm - 40,
                  md: technologyHeights.md,
                  lg: technologyHeights.lg,
                },
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  mixBlendMode: "screen",
                }}
              >
                <Image
                  src="/images/technology-equipment.png"
                  alt="Advanced medical and robotic surgery equipment"
                  fill
                  unoptimized
                  quality={100}
                  sizes="(max-width: 900px) 100vw, 45vw"
                  style={{ objectFit: "contain", objectPosition: "center top" }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
