import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { preload } from "react-dom";
import { jsonLd } from "@/lib/schema";
import { GoogleAnalytics } from "@next/third-parties/google";
import ContactTracking from "@/components/ContactTracking";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Car Rental in Guwahati | Self Drive Cars & Bikes | Axom",
  description:
    "Self-drive & chauffeur car rental and bike rental in Guwahati from ₹600/day. Swift, Innova, Ertiga, Royal Enfield & more. Doorstep & airport delivery.",
  keywords: [
    "car rental Guwahati",
    "self drive car rental Guwahati",
    "bike rental Guwahati",
    "car rental with driver Guwahati",
    "Guwahati airport car rental",
    "Royal Enfield rent Guwahati",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Car Rental in Guwahati | Self Drive Cars & Bikes | Axom",
    description: "Self-drive and chauffeur-driven cars and bikes on rent in Guwahati, Assam.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Car Rental in Guwahati | Self Drive Cars & Bikes | Axom",
    description: "Self-drive and chauffeur-driven cars and bikes on rent in Guwahati, Assam.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Hero poster is the LCP image on every page; fetch it early.
  preload("/hero-poster.webp", {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: "/hero-poster-sm.webp 828w, /hero-poster.webp 1280w",
    imageSizes: "100vw",
  });
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        <ContactTracking />
      </body>
      <GoogleAnalytics gaId={site.gaId} />
    </html>
  );
}
