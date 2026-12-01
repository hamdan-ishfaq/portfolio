import { createServerSupabaseClient } from '@/lib/supabase/server';
import { Hero } from '@/components/public/Hero';
import { About } from '@/components/public/About';
import { Skills } from '@/components/public/Skills';
import { Certifications } from '@/components/public/Certifications';
import { ProjectSections } from '@/components/public/ProjectSections';
import { Experience } from '@/components/public/Experience';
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
      <Navbar settings={settings} />
      <main id="main-content" className="flex-1">
        <Hero settings={settings} />
        <About />
        <ProjectSections />
        <Experience />
        <Skills />
        <Certifications />
        <ContactForm settings={settings} />
      </main>
      <Footer settings={settings} />
    </>
  );
}
