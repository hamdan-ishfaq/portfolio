import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { Encode_Sans } from 'next/font/google';
import { GeistMono } from 'geist/font/mono';
import { Analytics } from '@vercel/analytics/react';
import { ClientProviders } from '@/components/providers/ClientProviders';
import { SkipLink } from '@/components/ui/SkipLink';
import { LOCALE_COOKIE, parseLocale, parseTheme, THEME_COOKIE } from '@/lib/preferences';
import './globals.css';

/** One family throughout. The width axis lets the name open to full width on first load. */
const encode = Encode_Sans({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  variable: '--font-encode',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#F5BC2C',
};

export const metadata: Metadata = {
  title: {
    default: 'Muhammad Hamdan Ishfaq | Data and AI engineering',
    template: '%s | Muhammad Hamdan Ishfaq',
  },
  description:
    'Data engineer intern and final-year data science student at NUST. Builds data pipelines and local AI systems, and shows how each one was tested.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'de_DE',
    siteName: 'Muhammad Hamdan Ishfaq',
  },
  twitter: {
    card: 'summary_large_image',
    description:
      'Data engineer intern and final-year data science student at NUST. Builds data pipelines and local AI systems, and shows how each one was tested.',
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
      className={`${encode.variable} ${GeistMono.variable}${isDark ? ' dark' : ''}`}
      suppressHydrationWarning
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
