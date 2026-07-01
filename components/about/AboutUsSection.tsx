import Box from "@mui/material/Box";
import Image from "next/image";

const IMAGE_WIDTH = 3806;
const IMAGE_HEIGHT = 880;

const SECTION_BG = "#BCA17D";

export default function AboutUsSection() {
  return (
    <Box
      component="section"
      aria-label="About Sunway Medical Centre"
      sx={{
        width: "100%",
        bgcolor: SECTION_BG,
        lineHeight: 0,
        overflow: "hidden",
      }}
    >
      <Image
        src="/images/aboutus.png"
        alt="About Sunway Medical Centre — prioritising patient care always"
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
