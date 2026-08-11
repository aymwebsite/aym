import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, Space_Mono } from "next/font/google";

import Navbar from "@/components/ui/Navbar";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AYM — Abubakry Yahaya Mayowa",
    template: "%s | AYM",
  },

  description:
    "The official personal brand website of Abubakry Yahaya Mayowa (AYM).",

  icons: {
    icon: "/images/aym-icon.png",
    shortcut: "/images/aym-icon.png",
    apple: "/images/aym-icon.png",
  },

  openGraph: {
    title: "AYM — Abubakry Yahaya Mayowa",
    description: "Building Skills. Creating Opportunities.",
    images: [
      {
        url: "/images/aym-og.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full w-full overflow-x-hidden bg-black text-white">
        
        {/* Navbar is OUTSIDE the smooth scroll provider */}
        <Navbar />

        {/* Only the website content uses smooth scrolling */}
        <SmoothScrollProvider>
          <main className="w-full">
            {children}
          </main>
        </SmoothScrollProvider>

      </body>
    </html>
  );
}