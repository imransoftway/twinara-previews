import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Forest Haven Resort | Luxury Forest Getaway",
  description: "Escape to tranquility at Forest Haven Resort. Experience luxury accommodations, fine dining, and outdoor adventures in the heart of nature. Book your forest getaway today.",
  keywords: "forest resort, luxury accommodation, nature retreat, eco resort, forest getaway, outdoor activities, wellness retreat",
  authors: [{ name: "Forest Haven Resort" }],
  openGraph: {
    title: "Forest Haven Resort | Luxury Forest Getaway",
    description: "Experience the perfect blend of wilderness adventure and premium hospitality at our luxury forest resort.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}