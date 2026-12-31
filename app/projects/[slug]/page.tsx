import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { getPublicProject, getPublicSettings, type PublicProject } from '@/lib/content/public-data';
import { adminSupabase } from '@/lib/supabase/admin';
import { Footer } from '@/components/public/Footer';
import { ProjectClientWrapper } from './ProjectClientWrapper';
import { getStaticCaseStudy, resolveCaseStudy, PROFILE } from '@/lib/content/profile';
import { LOCALE_COOKIE, parseLocale } from '@/lib/preferences';
import type { Locale } from '@/lib/i18n';
import type { Project } from '@/types';

type PageProps = {
  params: Promise<{ slug: string }>;
};

function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
}

async function getLocale(): Promise<Locale> {
  const store = await cookies();
  return parseLocale(store.get(LOCALE_COOKIE)?.value);
}

function getStaticCase(slug: string, locale: Locale): Project | null {
  const study = getStaticCaseStudy(slug);
  return study && study.published ? resolveCaseStudy(study, locale) : null;
}

/**
 * The copy in `profile.ts` is the checked version, so it wins over an older database record of the
 * same project. The record still supplies the id, which comments and requests are filed under.
 */
function chooseProject(record: PublicProject | null, slug: string, locale: Locale): Project | null {
  // A project hidden in `profile.ts` stays hidden, whatever an older record says.
  if (getStaticCaseStudy(slug)?.published === false) return null;
  const curated = getStaticCase(slug, locale);
  if (!curated || !record) return curated ?? record?.project ?? null;
  const { id, loom_video_id_demo, loom_video_id_arch } = record.project;
  return { ...curated, id, loom_video_id_demo, loom_video_id_arch };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [locale, record] = await Promise.all([getLocale(), getPublicProject(slug)]);
  const resolved = chooseProject(record, slug, locale);

  if (!resolved) {
    return { title: 'Project Not Found' };
  }

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/projects/${slug}`;

  return {
    title: resolved.title,
    description: resolved.short_description,
    alternates: {
      canonical: pageUrl,
      languages: {
        'en-US': pageUrl,
        'de-DE': pageUrl,
      },
    },
    openGraph: {
      title: resolved.title,
      description: resolved.short_description,
      url: pageUrl,
      type: 'article',
      images: [
        {
          url: `${pageUrl}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: resolved.title,
        },
        ...(resolved.cover_image_url ? [{ url: resolved.cover_image_url }] : []),
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolved.title,
      description: resolved.short_description,
    },
  };
}

function buildProjectJsonLd(project: Project, siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    description: project.short_description,
    url: `${siteUrl}/projects/${project.slug}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    ...(project.github_repo ? { codeRepository: project.github_repo } : {}),
    ...(project.cover_image_url ? { image: project.cover_image_url } : {}),
    author: {
      '@type': 'Person',
      name: PROFILE.name,
      url: siteUrl,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [locale, settings, record] = await Promise.all([
    getLocale(),
    getPublicSettings(),
    getPublicProject(slug),
  ]);
  const siteUrl = getSiteUrl();
  const project = chooseProject(record, slug, locale);

  if (!project) {
    notFound();
  }

  const jsonLd = buildProjectJsonLd(project, siteUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <ProjectClientWrapper
        settings={settings}
        project={project}
        devlogs={record?.devlogs ?? []}
        comments={record?.comments ?? []}
        canInteract={record !== null}
      />
      <Footer settings={settings} />
    </>
  );
}

export async function generateStaticParams() {
  const { data: projects } = await adminSupabase
    .from('projects')
    .select('slug')
    .eq('published', true);

  const dbSlugs = (projects || []).map((project) => ({ slug: project.slug }));
  const staticSlugs = PROFILE.caseStudies.items
    .filter((item) => item.published)
    .map((item) => ({ slug: item.slug }));
  const seen = new Set<string>();
  return [...dbSlugs, ...staticSlugs].filter(({ slug }) => {
    if (seen.has(slug)) return false;
    seen.add(slug);
    return true;
  });
}
