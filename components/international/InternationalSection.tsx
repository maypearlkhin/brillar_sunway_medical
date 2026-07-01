import Box from "@mui/material/Box";
import Image from "next/image";

const IMAGE_WIDTH = 3804;
const IMAGE_HEIGHT = 1336;

const SECTION_BG = "#F2F2F2";

export default function InternationalSection() {
  return (
    <Box
      component="section"
      aria-label="International Patient Centre"
      sx={{
        width: "100%",
        bgcolor: SECTION_BG,
        lineHeight: 0,
        overflow: "hidden",
      }}
    >
      <Image
        src="/images/international.png"
        alt="International Patient Centre — support for patients from around the world"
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
