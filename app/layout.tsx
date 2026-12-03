// app/layout.tsx
import type { Metadata } from 'next';
import { Inter, Lora, Playfair_Display } from 'next/font/google';
import './globals.css';
import { cacheLife } from 'next/cache';
import { AppStateProvider } from '@/lib/state/AppStateProvider';
import { AuthProvider } from './providers';
import { TopUtilityBar } from '@/components/layout/TopUtilityBar';
import { Header } from '@/components/layout/Header';
import { Nav } from '@/components/layout/Nav';
import { Ticker } from '@/components/layout/Ticker';
import { Footer } from '@/components/layout/Footer';
import { SearchOverlay } from '@/components/shared/SearchOverlay';
import { ToastContainer } from '@/components/shared/Modal';
import { LightboxModal } from '@/components/shared/LightboxModal';
import { BackToTop } from '@/components/shared/SkeletonsAndUtils';
import { Suspense } from 'react';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });
const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'Form & Field · Lumen Journal | Architecture & Interior Design',
  description:
    'An independent international publication exploring architecture, interiors, and the ideas shaping the way we live.',
  openGraph: {
    title: 'Form & Field · Lumen Journal',
    description:
      'An independent international publication exploring architecture, interiors, and the ideas shaping the way we live.',
    type: 'website',
  },
};

async function getMastheadDate() {
  'use cache';
  cacheLife('days');
  const now = new Date();
  const year = now.getUTCFullYear();
  const dateLabel = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(now)
    .toUpperCase();
  return { year, dateLabel };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { year, dateLabel } = await getMastheadDate();

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${lora.variable}`}>
      <head>
        {/* ← ADD THIS — Material Symbols icon font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
        />
      </head>
      <body
        className="min-h-screen overflow-x-hidden w-full max-w-full flex flex-col bg-white text-slate-700 antialiased selection:bg-blue-100 selection:text-blue-900"
        suppressHydrationWarning
      >
        <AuthProvider>
          <AppStateProvider>
            <TopUtilityBar dateLabel={dateLabel} />
            <Suspense fallback={<div>Loading....</div>}>
              <Header />
              <Nav />
            </Suspense>
            <Ticker />
            <main className="grow w-full min-w-0">{children}</main>
            <Footer year={year} />

            <SearchOverlay />
            <LightboxModal />
            <ToastContainer />
            <BackToTop />
          </AppStateProvider>
        </AuthProvider>
      </body>
    </html>
  );
}