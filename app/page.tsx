import { ViewTransition } from 'react';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { Hero } from '@/components/public/Hero';
import { About } from '@/components/public/About';
import { ProjectSections } from '@/components/public/ProjectSections';
import { Experience } from '@/components/public/Experience';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { ContactForm } from '@/components/public/ContactForm';
import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';
import type { GlobalSettings } from '@/types';

export const revalidate = 300;

export default async function Home() {
  const supabase = await createServerSupabaseClient();

  const { data: settingsData } = await supabase.from('settings').select('*').single();

  const settings = (settingsData as GlobalSettings) ?? null;

  return (
    <>
      <SmoothScroll />
      <Navbar settings={settings} />
      <ViewTransition enter="page-in" exit="page-out" default="none">
        <main id="main-content" className="flex-1">
          <Hero settings={settings} />
          <ProjectSections />
          <Experience />
          <About />
          <ContactForm settings={settings} />
        </main>
      </ViewTransition>
      <Footer settings={settings} />
    </>
  );
}
