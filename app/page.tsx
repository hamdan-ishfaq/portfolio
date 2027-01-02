import { ViewTransition } from 'react';
import type { Metadata } from 'next';
import { getPublicSettings } from '@/lib/content/public-data';
import { PROFILE } from '@/lib/content/profile';
import { Hero } from '@/components/public/Hero';
import { About } from '@/components/public/About';
import { ProjectSections } from '@/components/public/ProjectSections';
import { Experience } from '@/components/public/Experience';
import { ContactForm } from '@/components/public/ContactForm';
import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    url: '/',
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'de_DE',
    siteName: PROFILE.name,
  },
};

function buildPersonJsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: PROFILE.name,
    url: siteUrl,
    description: PROFILE.about.statement.en,
    jobTitle: 'Data and AI Engineer',
    knowsAbout: [
      'Python',
      'TypeScript',
      'AI agents',
      'Data pipelines',
      ...PROFILE.capabilities.groups.map((group) => group.title.en),
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Islamabad',
      addressCountry: 'PK',
    },
    affiliation: {
      '@type': 'EducationalOrganization',
      name: 'National University of Sciences and Technology (NUST)',
    },
    sameAs: ['https://github.com/hamdan-ishfaq', 'https://www.linkedin.com/in/m-hamdan-ishfaq'],
  };
}

export default async function Home() {
  const settings = await getPublicSettings();
  const personJsonLd = buildPersonJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Navbar settings={settings} />
      <ViewTransition enter="page-in" exit="page-out" default="none">
        <main id="main-content" className="flex-1">
          <Hero settings={settings} />
          <Experience />
          <ProjectSections />
          <About />
          <ContactForm settings={settings} />
        </main>
      </ViewTransition>
      <Footer settings={settings} />
    </>
  );
}
