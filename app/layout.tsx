import type { Metadata } from "next";
import AppThemeProvider from "@/components/providers/AppThemeProvider";
import AtenxionWidgetScript from "@/components/layout/AtenxionWidgetScript";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import StickySideButton from "@/components/layout/StickySideButton";
import { technologyBodyFont, technologySansFont, technologySerifFont } from "@/app/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sunway Medical Centre",
  description: "Sunway Medical Centre – Sunway City Kuala Lumpur",
};

/** Resolve layout (and runtime env) per request — script URL can change without rebuild. */
export const dynamic = "force-dynamic";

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
      <body suppressHydrationWarning>
        <AppThemeProvider>
          <Navbar />
          {children}
          <Footer />
          <StickySideButton />
          <AtenxionWidgetScript />
        </AppThemeProvider>
      </body>
    </html>
  );
}
