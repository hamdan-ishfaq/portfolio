import { ViewTransition } from 'react';
import type { Metadata } from 'next';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { AboutPage } from '@/components/public/AboutPage';
import { ContactForm } from '@/components/public/ContactForm';
import { Footer } from '@/components/public/Footer';
import { Navbar } from '@/components/public/Navbar';
import { PROFILE } from '@/lib/content/profile';
import type { GlobalSettings } from '@/types';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'About',
  description: PROFILE.about.paragraphs.en[0],
  alternates: { canonical: '/about' },
};

export default async function About() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from('settings').select('*').single();
  const settings = (data as GlobalSettings) ?? null;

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
