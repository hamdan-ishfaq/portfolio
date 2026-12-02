import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { Martian_Mono, Mona_Sans } from 'next/font/google';
import { GeistMono } from 'geist/font/mono';
import { Analytics } from '@vercel/analytics/react';
import { ClientProviders } from '@/components/providers/ClientProviders';
import { SkipLink } from '@/components/ui/SkipLink';
import { LOCALE_COOKIE, parseLocale, parseTheme, THEME_COOKIE } from '@/lib/preferences';
import './globals.css';

/** Mona Sans carries display, text and labels through its width axis; Martian Mono is for figures only. */
const mona = Mona_Sans({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  variable: '--font-mona',
  display: 'swap',
});

const martian = Martian_Mono({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-martian',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfbfb' },
    { media: '(prefers-color-scheme: dark)', color: '#0c1124' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: 'Muhammad Hamdan Ishfaq | Data Engineering & AI Systems',
    template: '%s | Muhammad Hamdan Ishfaq',
  },
  description:
    'Data engineer building agentic AI, on-premise LLM systems and AI infrastructure. Data Engineer Intern @ Victreat Health Tech · Ex-ASCEND Tower · Ex-FFC · BS Data Science, NUST.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'de_DE',
    siteName: 'Muhammad Hamdan Ishfaq — Data Engineering & AI Systems',
  },
  twitter: {
    card: 'summary_large_image',
    description:
      'Data engineer building agentic AI, on-premise LLM systems and AI infrastructure. Data Engineer Intern @ Victreat Health Tech · Ex-ASCEND Tower · Ex-FFC · BS Data Science, NUST.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const theme = parseTheme(cookieStore.get(THEME_COOKIE)?.value);
  const isDark = theme === 'dark';

  return (
    <html
      lang={locale}
      className={`${mona.variable} ${martian.variable} ${GeistMono.variable} scroll-smooth${isDark ? ' dark' : ''}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- icon font loaded once in root layout */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="ds-body min-h-screen flex flex-col" suppressHydrationWarning>
        <ClientProviders initialLocale={locale}>
          <div className="site-content flex flex-col flex-1 min-h-screen">
            <SkipLink />
            {children}
          </div>
        </ClientProviders>
        <Analytics />
      </body>
    </html>
  );
}
