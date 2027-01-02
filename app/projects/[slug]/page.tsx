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
  const tags = (resolved.tech_stack ?? []).map((tech) => tech.tag);
  const title = tags.length ? `${resolved.title} (${tags.slice(0, 3).join(', ')})` : resolved.title;
  const description = tags.length
    ? `${resolved.short_description} ${locale === 'de' ? 'Mit' : 'Built with'} ${tags.slice(0, 5).join(', ')}.`
    : resolved.short_description;
  const cover = getStaticCaseStudy(slug)?.coverImage;
  const image = {
    url: cover ? `${siteUrl}${shareImagePath(cover.src)}` : `${siteUrl}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: cover ? cover.alt[locale] : resolved.title,
  };

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title,
      description,
      url: pageUrl,
      type: 'article',
      siteName: PROFILE.name,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  };
}

/** LinkedIn and others do not reliably read WebP, so each cover has a JPEG share copy. */
function shareImagePath(src: string) {
  return src.replace('/projects/', '/projects/og/').replace(/\.webp$/, '.jpg');
}

function buildProjectJsonLd(project: Project, siteUrl: string) {
  const url = `${siteUrl}/projects/${project.slug}`;
  const tech = project.tech_stack ?? [];
  const languages = tech.filter((item) => item.category === 'language').map((item) => item.tag);
  const image = project.cover_image_url
    ? new URL(project.cover_image_url, siteUrl).toString()
    : null;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': project.github_repo ? 'SoftwareSourceCode' : 'CreativeWork',
        name: project.title,
        description: project.short_description,
        url,
        keywords: tech.map((item) => item.tag).join(', '),
        ...(project.github_repo ? { codeRepository: project.github_repo } : {}),
        ...(project.github_repo && languages.length ? { programmingLanguage: languages } : {}),
        ...(image ? { image } : {}),
        author: {
          '@type': 'Person',
          '@id': `${siteUrl}/#person`,
          name: PROFILE.name,
          url: siteUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: PROFILE.name, item: siteUrl },
          { '@type': 'ListItem', position: 2, name: project.title, item: url },
        ],
      },
    ],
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
