import Box from "@mui/material/Box";
import Image from "next/image";

const IMAGE_WIDTH = 3456;
const IMAGE_HEIGHT = 1352;

export default function ComprehensiveCareSection() {
  return (
    <Box
      component="section"
      aria-label="Comprehensive Care"
      sx={{
        width: "100%",
        bgcolor: "#FFFFFF",
        display: "flex",
        justifyContent: "center",
        px: { xs: 2, sm: 2.5, md: 3.5, lg: 4 },
        py: { xs: 1, md: 1.5 },
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          maxWidth: 1480,
          aspectRatio: `${IMAGE_WIDTH} / ${IMAGE_HEIGHT}`,
          maxHeight: { xs: 320, sm: 400, md: 520, lg: 560 },
        }}
      >
        <Image
          src="/images/comprehensive.png"
          alt="Comprehensive Care — specialised medical centres at Sunway Medical Centre"
          fill
          unoptimized
          quality={100}
          sizes="(max-width: 1480px) 100vw, 1480px"
          style={{
            objectFit: "contain",
            objectPosition: "center center",
          }}
        />
      </Box>
    </Box>
  );
}
