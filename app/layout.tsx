import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Wildwood Resort - Forest Luxury Retreat",
  description: "Experience tranquility in the heart of nature at Wildwood Resort. Luxury accommodations surrounded by pristine forest and breathtaking wilderness.",
  keywords: "forest resort, luxury retreat, nature accommodation, mountain resort, eco-friendly hotel",
  authors: [{ name: "Wildwood Resort" }],
  openGraph: {
    title: "Wildwood Resort - Forest Luxury Retreat",
    description: "Experience tranquility in the heart of nature at Wildwood Resort. Luxury accommodations surrounded by pristine forest and breathtaking wilderness.",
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