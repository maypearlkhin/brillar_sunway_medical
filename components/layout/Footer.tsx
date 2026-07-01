import Box from "@mui/material/Box";
import Image from "next/image";

const IMAGE_WIDTH = 3296;
const IMAGE_HEIGHT = 1358;

export default function Footer() {
  return (
    <Box
      component="footer"
      aria-label="Site footer"
      sx={{
        width: "100%",
        m: 0,
        p: 0,
        lineHeight: 0,
        overflow: "hidden",
        display: "block",
      }}
    >
      <Image
        src="/images/footer.png"
        alt="Sunway Medical Centre footer — newsletter, contact information, and links"
        width={IMAGE_WIDTH}
        height={IMAGE_HEIGHT}
        unoptimized
        quality={100}
        sizes="100vw"
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          margin: 0,
          padding: 0,
        }}
      />
    </Box>
  );
}
