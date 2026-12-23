import type { Metadata } from 'next';
import { Archivo, Martian_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyMobileCta from '@/components/StickyMobileCta';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-archivo',
  display: 'swap',
});

const martianMono = Martian_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-martian',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nsafsolutions.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'NSAF Solutions — Websites, AI Automations, SEO & Digital Marketing',
    template: '%s — NSAF Solutions',
  },
  description:
    'NSAF Solutions builds high-converting websites, 24/7 AI automations & chatbots, technical SEO, and website marketing for ambitious businesses across every industry.',
  keywords: [
    'NSAF Solutions',
    'AI automation agency',
    'website design and development',
    'SEO services',
    'website marketing',
    'AI chatbot and online booking',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: '/',
    siteName: 'NSAF Solutions',
    title: 'Websites, AI & SEO built to scale you — not just launch you.',
    description:
      'Custom websites, 24/7 AI automations, SEO services, and performance marketing engineered under one roof by NSAF Solutions.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NSAF Solutions — Websites, AI Automations, SEO & Marketing',
    description:
      'Custom websites, 24/7 AI automations, SEO services, and performance marketing engineered under one roof.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-AU"
      className={`${archivo.variable} ${martianMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-bg text-fg selection:bg-gold selection:text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:bg-gold focus:text-navy focus:px-5 focus:py-3 focus:rounded-full focus:min-h-[44px] focus:inline-flex focus:items-center focus:text-sm focus:font-extrabold"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 pb-20 lg:pb-0">
          {children}
        </main>
        <Footer />
        <StickyMobileCta />
      </body>
    </html>
  );
}
