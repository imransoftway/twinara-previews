import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pine Ridge Forest Resort | Luxury Nature Retreat",
  description: "Escape to tranquility at Pine Ridge Forest Resort. Experience luxury accommodations surrounded by pristine wilderness, adventure activities, and world-class spa services.",
  keywords: "forest resort, nature retreat, luxury accommodations, wilderness, spa, hiking, outdoor activities",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}