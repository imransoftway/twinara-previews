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
  title: "Forest Haven Resort | Luxury Nature Retreat",
  description: "Escape to nature's embrace at Forest Haven Resort. Luxury accommodations, outdoor adventures, and fine dining nestled deep within pristine wilderness.",
  keywords: "forest resort, luxury retreat, nature getaway, mountain resort, eco-friendly accommodation, wilderness lodge",
  authors: [{ name: "Forest Haven Resort" }],
  openGraph: {
    title: "Forest Haven Resort | Luxury Nature Retreat",
    description: "Escape to nature's embrace at our luxury forest resort",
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}