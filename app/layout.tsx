import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Forest Resort - Your Gateway to Nature\'s Paradise',
  description: 'Experience luxury accommodations surrounded by pristine wilderness. World-class dining, outdoor adventures, and unforgettable memories await at Forest Resort.',
  keywords: 'forest resort, luxury accommodation, wilderness retreat, nature vacation, outdoor activities, eco resort',
  authors: [{ name: 'Forest Resort' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  openGraph: {
    title: 'Forest Resort - Your Gateway to Nature\'s Paradise',
    description: 'Experience luxury accommodations surrounded by pristine wilderness at Forest Resort.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Forest Resort',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Forest Resort - Your Gateway to Nature\'s Paradise',
    description: 'Experience luxury accommodations surrounded by pristine wilderness at Forest Resort.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}