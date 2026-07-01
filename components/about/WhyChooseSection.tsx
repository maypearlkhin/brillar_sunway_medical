import Box from "@mui/material/Box";
import Image from "next/image";

const IMAGE_WIDTH = 3806;
const IMAGE_HEIGHT = 1314;

const SECTION_BG = "#E5E9ED";

export default function WhyChooseSection() {
  return (
    <Box
      component="section"
      aria-label="Why Choose Sunway Medical Centre"
      sx={{
        width: "100%",
        bgcolor: SECTION_BG,
        lineHeight: 0,
        overflow: "hidden",
      }}
    >
      <Image
        src="/images/choose.png"
        alt="Why Choose Us — Sunway Medical Centre statistics and highlights"
        width={IMAGE_WIDTH}
        height={IMAGE_HEIGHT}
        unoptimized
        quality={100}
        sizes="100vw"
        style={{
          width: "100%",
          height: "auto",
          display: "block",
        }}
      />
    </Box>
  );
}
