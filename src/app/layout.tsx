import type { Metadata } from 'next';
import { Playfair_Display, Newsreader, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'The Product Chronicle | Broadsheet Product & Sentiment Dossier',
  description:
    'Realistic archival broadsheet newspaper delivering verified product classification, materials, manufacturing craft, inventor history, fame milestones, and customer verdicts.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-body antialiased min-h-screen press-table text-[#171512]">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
