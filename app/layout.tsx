import type { Metadata } from "next";
import AppThemeProvider from "@/components/providers/AppThemeProvider";
import Navbar from "@/components/layout/Navbar";
import StickySideButton from "@/components/layout/StickySideButton";
import { technologyBodyFont, technologySansFont, technologySerifFont } from "@/app/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sunway Medical Centre",
  description: "Sunway Medical Centre – Sunway City Kuala Lumpur",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${technologySerifFont.variable} ${technologySansFont.variable} ${technologyBodyFont.variable}`}
    >
      <body>
        <AppThemeProvider>
          <Navbar />
          {children}
          <StickySideButton />
        </AppThemeProvider>
      </body>
    </html>
  );
}
