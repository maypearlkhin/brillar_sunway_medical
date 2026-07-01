import Box from "@mui/material/Box";
import Image from "next/image";

const IMAGE_WIDTH = 3796;
const IMAGE_HEIGHT = 1182;

const SECTION_BG = "#FFFFFF";

export default function BlogSection() {
  return (
    <Box
      component="section"
      aria-label="Blog, Health Hub and Events"
      sx={{
        width: "100%",
        bgcolor: SECTION_BG,
        lineHeight: 0,
        overflow: "hidden",
      }}
    >
      <Image
        src="/images/blog.png"
        alt="Blog posts, Stroke Care health hub, and events at Sunway Medical Centre"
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
