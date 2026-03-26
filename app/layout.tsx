import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'API Atlas - Discover Public APIs for Developers',
    template: '%s | API Atlas',
  },
  description: 'Curated directory of public APIs for polymath developers. Explore space, science, infrastructure and 100+ APIs to build your next project.',
  keywords: ['API', 'REST API', 'public API', 'developer tools', 'API directory', 'free APIs'],
  authors: [{ name: 'Martin Wachira' }],
  creator: 'Martin Wachira',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://api-atlas.vercel.app',
    siteName: 'API Atlas',
    title: 'API Atlas - Discover Public APIs',
    description: 'Curated directory of public APIs for polymath developers',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'API Atlas - Discover Public APIs',
    description: 'Curated directory of public APIs for polymath developers',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}