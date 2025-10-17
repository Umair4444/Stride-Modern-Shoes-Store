import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import SiteNavbar from "@/components/site-navbar";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Stride — Modern Shoes Store",
  description:
    "Shop premium sneakers, sports, formal, and casual shoes. Discover our featured picks, real customer testimonials, and subscribe for deals.",
  openGraph: {
    title: "Stride — Modern Shoes Store",
    description:
      "Shop premium sneakers, sports, formal, and casual shoes. Discover our featured picks, real customer testimonials, and subscribe for deals.",
    url: "https://example.com",
    siteName: "Stride",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stride — Modern Shoes Store",
    description:
      "Shop premium sneakers, sports, formal, and casual shoes. Discover our featured picks, real customer testimonials, and subscribe for deals.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Suspense fallback={null}>
            <SiteNavbar />
            <div className="h-14 md:h-16" aria-hidden="true" />
            {children}
          </Suspense>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
