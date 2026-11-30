import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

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
  title: "Axom Car Rental | Car & Bike Rental in Guwahati",
  description:
    "Rent self-drive and chauffeur-driven cars and bikes in Guwahati, Assam. Swift, Dzire, Ertiga, Innova, Royal Enfield and more. Doorstep delivery. Call +91 93654 87276.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "Axom Car Rental | Car & Bike Rental in Guwahati",
    description: "Self-drive and chauffeur-driven cars and bikes on rent in Guwahati, Assam.",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
