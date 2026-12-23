import { ViewTransition } from 'react';
import { getPublicSettings } from '@/lib/content/public-data';
import { Hero } from '@/components/public/Hero';
import { About } from '@/components/public/About';
import { ProjectSections } from '@/components/public/ProjectSections';
import { Experience } from '@/components/public/Experience';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { ContactForm } from '@/components/public/ContactForm';
import { Navbar } from '@/components/public/Navbar';
import { Footer } from '@/components/public/Footer';

export default async function Home() {
  const settings = await getPublicSettings();

  return (
    <>
      <SmoothScroll />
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
      <Footer settings={settings} onOrange />
    </>
  );
}
