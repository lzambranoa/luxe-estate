import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Luxe Estate - Premium Real Estate',
  description:
    'Find your sanctuary. Discover curated luxury properties for the discerning eye.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-background-light text-nordic-dark font-display antialiased selection:bg-mosque selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
