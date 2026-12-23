import { ViewTransition } from 'react';
import type { Metadata } from 'next';
import { getPublicSettings } from '@/lib/content/public-data';
import { AboutPage } from '@/components/public/AboutPage';
import { ContactForm } from '@/components/public/ContactForm';
import { Footer } from '@/components/public/Footer';
import { Navbar } from '@/components/public/Navbar';
import { PROFILE } from '@/lib/content/profile';

export const metadata: Metadata = {
  title: 'About',
  description: PROFILE.about.paragraphs.en[0],
  alternates: { canonical: '/about' },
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
      <Footer settings={settings} onOrange />
    </>
  );
}
