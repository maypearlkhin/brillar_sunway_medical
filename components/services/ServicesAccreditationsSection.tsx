"use client";

import { useCallback, useRef, useState } from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Image from "next/image";
import NextLink from "next/link";
import {
  accreditationPages,
  sectionIntro,
  sectionStyles,
  serviceSlides,
} from "@/components/services/servicesAccreditationsConfig";

const SWIPE_THRESHOLD = 50;
const GRID_COLUMNS = 3;
const GRID_ROWS = 2;
const GRID_ITEMS_PER_PAGE = GRID_COLUMNS * GRID_ROWS;

/** Fixed grid + card dimensions so both pages stay the same size when swiping. */
const gridMetrics = {
  logoHeight: { xs: 64, sm: 72, md: 80 },
  captionMinHeight: { xs: 52, sm: 56, md: 60 },
  gap: { xs: 2, md: 2.5 },
  viewportMinHeight: { xs: 300, sm: 320, md: 340 },
  serviceCardMinHeight: { xs: 210, md: 230 },
} as const;

const navButtonSx = {
  width: 34,
  height: 34,
  bgcolor: "#FFFFFF",
  border: "1px solid #E0E0E0",
  color: sectionStyles.teal,
  zIndex: 10,
  "&:hover": { bgcolor: "#FAFAFA" },
} as const;

function NavButton({
  label,
  onClick,
  sx,
  children,
}: {
  label: string;
  onClick: () => void;
  sx: object;
  children: React.ReactNode;
}) {
  return (
    <IconButton aria-label={label} onClick={onClick} sx={{ ...navButtonSx, ...sx }}>
      {children}
    </IconButton>
  );
}

function AccreditationGrid({ pageId, items }: { pageId: string; items: typeof accreditationPages[number]["items"] }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, 1fr)",
          md: `repeat(${GRID_COLUMNS}, 1fr)`,
        },
        gridTemplateRows: {
          xs: "repeat(3, 1fr)",
          md: `repeat(${GRID_ROWS}, 1fr)`,
        },
        gap: gridMetrics.gap,
        minHeight: gridMetrics.viewportMinHeight,
        height: "100%",
      }}
    >
      {items.slice(0, GRID_ITEMS_PER_PAGE).map((item) => (
        <Box
          key={`${pageId}-${item.id}`}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            textAlign: "center",
            minHeight: {
              xs: 96,
              sm: 104,
              md: gridMetrics.logoHeight.md + gridMetrics.captionMinHeight.md + 12,
            },
            height: "100%",
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: "100%",
              height: gridMetrics.logoHeight,
              flexShrink: 0,
              mb: 1,
            }}
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              unoptimized
              sizes="15vw"
              style={{
                objectFit: "contain",
                objectPosition: "center center",
              }}
            />
          </Box>
          <Typography
            sx={{
              fontFamily: sectionStyles.fontBody,
              fontSize: { xs: "0.5625rem", sm: "0.625rem", md: "0.6875rem" },
              fontWeight: 400,
              lineHeight: 1.35,
              color: sectionStyles.heading,
              minHeight: gridMetrics.captionMinHeight,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
            }}
          >
            {item.caption}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

export default function ServicesAccreditationsSection() {
  const [serviceIndex, setServiceIndex] = useState(0);
  const [accreditationPage, setAccreditationPage] = useState(0);
  const serviceTouchStartX = useRef(0);
  const accreditationTouchStartX = useRef(0);

  const serviceTotal = serviceSlides.length;
  const pageTotal = accreditationPages.length;

  const goToService = useCallback(
    (index: number) => {
      setServiceIndex(((index % serviceTotal) + serviceTotal) % serviceTotal);
    },
    [serviceTotal],
  );

  const goToAccreditationPage = useCallback(
    (page: number) => {
      setAccreditationPage(((page % pageTotal) + pageTotal) % pageTotal);
    },
    [pageTotal],
  );

  const slide = serviceSlides[serviceIndex];

  const handleServiceTouchStart = (event: React.TouchEvent) => {
    serviceTouchStartX.current = event.touches[0].clientX;
  };

  const handleServiceTouchEnd = (event: React.TouchEvent) => {
    const delta = serviceTouchStartX.current - event.changedTouches[0].clientX;
    if (delta > SWIPE_THRESHOLD) goToService(serviceIndex + 1);
    if (delta < -SWIPE_THRESHOLD) goToService(serviceIndex - 1);
  };

  const handleAccreditationTouchStart = (event: React.TouchEvent) => {
    accreditationTouchStartX.current = event.touches[0].clientX;
  };

  const handleAccreditationTouchEnd = (event: React.TouchEvent) => {
    const delta =
      accreditationTouchStartX.current - event.changedTouches[0].clientX;
    if (delta > SWIPE_THRESHOLD) goToAccreditationPage(accreditationPage + 1);
    if (delta < -SWIPE_THRESHOLD) goToAccreditationPage(accreditationPage - 1);
  };

  const desktopNavSx = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    display: { xs: "none", md: "inline-flex" },
  } as const;

  const mobilePanelNavSx = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    display: { xs: "inline-flex", md: "none" },
  } as const;

  return (
    <Box
      component="section"
      aria-label="Our Services and Accreditations"
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        width: "100%",
        minHeight: { xs: "auto", md: 480, lg: 520 },
      }}
    >
      {/* Desktop — 4 aligned nav buttons across the section center line */}
      <NavButton
        label="Previous service"
        onClick={() => goToService(serviceIndex - 1)}
        sx={{ ...desktopNavSx, left: 16 }}
      >
        <ChevronLeftIcon fontSize="small" />
      </NavButton>
      <NavButton
        label="Next service"
        onClick={() => goToService(serviceIndex + 1)}
        sx={{ ...desktopNavSx, left: "calc(50% - 38px)" }}
      >
        <ChevronRightIcon fontSize="small" />
      </NavButton>
      <NavButton
        label="Previous accreditations"
        onClick={() => goToAccreditationPage(accreditationPage - 1)}
        sx={{ ...desktopNavSx, left: "calc(50% + 4px)" }}
      >
        <ChevronLeftIcon fontSize="small" />
      </NavButton>
      <NavButton
        label="Next accreditations"
        onClick={() => goToAccreditationPage(accreditationPage + 1)}
        sx={{ ...desktopNavSx, right: 16 }}
      >
        <ChevronRightIcon fontSize="small" />
      </NavButton>

      {/* Left — service showcase (50%) */}
      <Box
        onTouchStart={handleServiceTouchStart}
        onTouchEnd={handleServiceTouchEnd}
        sx={{
          position: "relative",
          flex: { xs: "1 1 auto", md: "1 1 50%" },
          width: { md: "50%" },
          minWidth: { md: 0 },
          minHeight: { xs: 360, sm: 400, md: 480, lg: 520 },
          bgcolor: "#E8E8E8",
          overflow: "hidden",
        }}
      >
        <NavButton
          label="Previous service"
          onClick={() => goToService(serviceIndex - 1)}
          sx={{ ...mobilePanelNavSx, left: 8 }}
        >
          <ChevronLeftIcon fontSize="small" />
        </NavButton>
        <NavButton
          label="Next service"
          onClick={() => goToService(serviceIndex + 1)}
          sx={{ ...mobilePanelNavSx, right: 8 }}
        >
          <ChevronRightIcon fontSize="small" />
        </NavButton>

        <Box sx={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <Box
            sx={{
              display: "flex",
              height: "100%",
              width: `${serviceTotal * 100}%`,
              transform: `translateX(-${(serviceIndex * 100) / serviceTotal}%)`,
              transition: "transform 0.45s ease-in-out",
            }}
          >
            {serviceSlides.map((item) => (
              <Box
                key={item.id}
                sx={{
                  position: "relative",
                  flex: `0 0 ${100 / serviceTotal}%`,
                  width: `${100 / serviceTotal}%`,
                  height: "100%",
                }}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  unoptimized
                  sizes="50vw"
                  style={{ objectFit: "cover", objectPosition: "center center" }}
                />
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          sx={{
            position: "absolute",
            left: "50%",
            bottom: { xs: 20, md: 28, lg: 32 },
            transform: "translateX(-50%)",
            width: { xs: "88%", sm: "82%", md: "78%" },
            maxWidth: 420,
            minHeight: gridMetrics.serviceCardMinHeight,
            bgcolor: "#FFFFFF",
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            px: { xs: 2.5, md: 3 },
            py: { xs: 2.25, md: 2.75 },
            zIndex: 2,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: sectionStyles.fontSans,
              fontSize: { xs: "0.625rem", md: "0.6875rem" },
              fontWeight: 500,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: sectionStyles.label,
              mb: 0.75,
            }}
          >
            {slide.label}
          </Typography>

          <Typography
            component="h2"
            sx={{
              fontFamily: sectionStyles.fontSerif,
              fontSize: { xs: "1.5rem", md: "1.75rem" },
              fontWeight: 500,
              color: sectionStyles.gold,
              lineHeight: 1.2,
              mb: 1,
            }}
          >
            {slide.title}
          </Typography>

          <Typography
            sx={{
              fontFamily: sectionStyles.fontBody,
              fontSize: { xs: "0.8125rem", md: "0.875rem" },
              fontWeight: 300,
              lineHeight: 1.45,
              color: sectionStyles.heading,
              mb: 1.5,
            }}
          >
            {slide.description}
          </Typography>

          <Link
            component={NextLink}
            href={slide.readMoreHref}
            underline="none"
            sx={{
              fontFamily: sectionStyles.fontSans,
              fontSize: "0.6875rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: sectionStyles.teal,
              "&:hover": { color: sectionStyles.tealDark },
            }}
          >
            READ MORE &gt;
          </Link>
        </Box>
      </Box>

      {/* Right — accreditations & awards (50%) */}
      <Box
        onTouchStart={handleAccreditationTouchStart}
        onTouchEnd={handleAccreditationTouchEnd}
        sx={{
          position: "relative",
          flex: { xs: "1 1 auto", md: "1 1 50%" },
          width: { md: "50%" },
          minWidth: { md: 0 },
          minHeight: { xs: "auto", md: 480, lg: 520 },
          bgcolor: sectionStyles.panelBg,
          px: { xs: 2.5, sm: 3, md: 4, lg: 5 },
          py: { xs: 4, md: 5, lg: 6 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <NavButton
          label="Previous accreditations"
          onClick={() => goToAccreditationPage(accreditationPage - 1)}
          sx={{ ...mobilePanelNavSx, left: 4 }}
        >
          <ChevronLeftIcon fontSize="small" />
        </NavButton>
        <NavButton
          label="Next accreditations"
          onClick={() => goToAccreditationPage(accreditationPage + 1)}
          sx={{ ...mobilePanelNavSx, right: 4 }}
        >
          <ChevronRightIcon fontSize="small" />
        </NavButton>

        <Typography
          component="h2"
          sx={{
            fontFamily: sectionStyles.fontSans,
            fontSize: { xs: "1.375rem", md: "1.5rem", lg: "1.625rem" },
            fontWeight: 500,
            color: sectionStyles.heading,
            mb: 1.5,
            textAlign: { xs: "left", md: "center" },
          }}
        >
          Accreditations &amp; Awards
        </Typography>

        <Typography
          sx={{
            fontFamily: sectionStyles.fontBody,
            fontSize: { xs: "0.75rem", md: "0.8125rem" },
            fontWeight: 300,
            lineHeight: 1.55,
            color: sectionStyles.paragraph,
            maxWidth: 560,
            mx: { md: "auto" },
            mb: { xs: 3, md: 3.5 },
            textAlign: { xs: "left", md: "center" },
          }}
        >
          {sectionIntro}
        </Typography>

        <Box
          sx={{
            overflow: "hidden",
            px: { xs: 4, md: 5 },
            minHeight: gridMetrics.viewportMinHeight,
            width: "100%",
          }}
        >
          <Box
            sx={{
              display: "flex",
              width: `${pageTotal * 100}%`,
              transform: `translateX(-${(accreditationPage * 100) / pageTotal}%)`,
              transition: "transform 0.45s ease-in-out",
            }}
          >
            {accreditationPages.map((page) => (
              <Box
                key={page.id}
                sx={{
                  flex: `0 0 ${100 / pageTotal}%`,
                  width: `${100 / pageTotal}%`,
                  minWidth: 0,
                }}
              >
                <AccreditationGrid pageId={page.id} items={page.items} />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
