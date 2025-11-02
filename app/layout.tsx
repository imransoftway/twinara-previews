import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pine Valley Resort - Luxury Forest Retreat | Nature's Paradise",
  description: "Escape to Pine Valley Resort, a luxury forest retreat nestled among ancient trees. Experience world-class accommodations, outdoor adventures, and fine dining in nature's sanctuary. Book your mountain getaway today.",
  keywords: "forest resort, luxury retreat, mountain resort, nature getaway, forest cabins, outdoor adventures, eco-friendly resort, mountain vacation",
  authors: [{ name: "Pine Valley Resort" }],
  creator: "Pine Valley Resort",
  publisher: "Pine Valley Resort",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pinevalleyresort.com",
    siteName: "Pine Valley Resort",
    title: "Pine Valley Resort - Luxury Forest Retreat",
    description: "Discover tranquility in our luxury forest retreat where ancient trees meet modern comfort. Your perfect nature escape awaits.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pine Valley Resort - Luxury Forest Retreat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pine Valley Resort - Luxury Forest Retreat",
    description: "Escape to nature's paradise. Luxury accommodations in the heart of an ancient forest.",
    images: ["/twitter-image.jpg"],
    creator: "@pinevalleyresort",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}