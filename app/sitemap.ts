import type { MetadataRoute } from 'next';
import { adminSupabase } from '@/lib/supabase/admin';
import { CONTENT_UPDATED, getStaticCaseStudy, PROFILE } from '@/lib/content/profile';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const contentDate = new Date(CONTENT_UPDATED);

  const { data: projects } = await adminSupabase
    .from('projects')
    .select('slug, updated_at')
    .eq('published', true);

  const entries: MetadataRoute.Sitemap = [];

  // Records that exist only in the CMS. The rest are written in `profile.ts`, which wins.
  for (const project of projects ?? []) {
    if (getStaticCaseStudy(project.slug)) continue;
    entries.push({
      url: `${baseUrl}/projects/${project.slug}`,
      ...(project.updated_at ? { lastModified: new Date(project.updated_at) } : {}),
    });
  }

  for (const item of PROFILE.caseStudies.items) {
    if (!item.published) continue;
    entries.push({
      url: `${baseUrl}/projects/${item.slug}`,
      lastModified: contentDate,
      ...(item.coverImage ? { images: [`${baseUrl}${item.coverImage.src}`] } : {}),
    });
  }

  return [
    { url: baseUrl, lastModified: contentDate },
    { url: `${baseUrl}/about`, lastModified: contentDate },
    ...entries,
  ];
}
