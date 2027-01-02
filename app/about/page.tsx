import { ViewTransition } from 'react';
import type { Metadata } from 'next';
import { getPublicSettings } from '@/lib/content/public-data';
import { AboutPage } from '@/components/public/AboutPage';
import { ContactForm } from '@/components/public/ContactForm';
import { Footer } from '@/components/public/Footer';
import { Navbar } from '@/components/public/Navbar';
import { PROFILE } from '@/lib/content/profile';

export const metadata: Metadata = {
  title: 'About: experience and skills',
  description: PROFILE.about.statement.en,
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About: experience and skills | Muhammad Hamdan Ishfaq',
    description: PROFILE.about.statement.en,
    url: '/about',
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'de_DE',
    siteName: PROFILE.name,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Muhammad Hamdan Ishfaq, data and AI engineering',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About: experience and skills | Muhammad Hamdan Ishfaq',
    description: PROFILE.about.statement.en,
    images: ['/opengraph-image'],
  },
};

export default async function About() {
  const settings = await getPublicSettings();

  return (
    <>
      <Navbar settings={settings} />
      <ViewTransition enter="page-in" exit="page-out" default="none">
        <main id="main-content" className="flex-1">
          <AboutPage />
          <ContactForm settings={settings} />
        </main>
      </ViewTransition>
      <Footer settings={settings} />
    </>
  );
}
