"use client";

import { useCallback, useRef } from "react";
import Box from "@mui/material/Box";
import Image from "next/image";
import { heroSlides } from "@/components/hero/heroConfig";

type HeroCarouselProps = {
  activeIndex: number;
  onIndexChange: (index: number) => void;
};

const SWIPE_THRESHOLD = 50;

/**
 * Swipeable hero image carousel using Next.js Image for sharp rendering.
 * Reuses the wide banner with different object-position crops until more assets are added.
 */
export default function HeroCarousel({ activeIndex, onIndexChange }: HeroCarouselProps) {
  const touchStartX = useRef(0);

  const goToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, heroSlides.length - 1));
      onIndexChange(clamped);
    },
    [onIndexChange],
  );

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const delta = touchStartX.current - event.changedTouches[0].clientX;
    if (delta > SWIPE_THRESHOLD) goToSlide(activeIndex + 1);
    if (delta < -SWIPE_THRESHOLD) goToSlide(activeIndex - 1);
  };

  return (
    <Box
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      sx={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          display: "flex",
          height: "100%",
          width: `${heroSlides.length * 100}%`,
          transform: `translateX(-${(activeIndex * 100) / heroSlides.length}%)`,
          transition: "transform 0.45s ease-in-out",
        }}
      >
        {heroSlides.map((slide, index) => (
          <Box
            key={slide.id}
            sx={{
              position: "relative",
              flex: `0 0 ${100 / heroSlides.length}%`,
              height: "100%",
            }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              quality={100}
              unoptimized
              sizes="100vw"
              draggable={false}
              style={{
                objectFit: "cover",
                objectPosition: slide.objectPosition ?? "center center",
              }}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
