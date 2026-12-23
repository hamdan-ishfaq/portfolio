import { ImageResponse } from 'next/og';
import { getStaticCaseStudy } from '@/lib/content/profile';
import { adminSupabase } from '@/lib/supabase/admin';

export const runtime = 'edge';
export const alt = 'Project preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

type ImageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Image({ params }: ImageProps) {
  const { slug } = await params;

  const curated = getStaticCaseStudy(slug);
  const { data: record } = curated
    ? { data: null }
    : await adminSupabase
        .from('projects')
        .select('title, short_description')
        .eq('slug', slug)
        .eq('published', true)
        .single();

  const title = curated?.title ?? record?.title ?? 'Project';
  const description = curated?.short.en ?? record?.short_description ?? '';

  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 76px',
        background: '#F5BC2C',
        color: '#231C10',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div style={{ fontSize: 100, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.035em' }}>
        {title}
      </div>
      <div style={{ display: 'flex', fontSize: 38, lineHeight: 1.35, maxWidth: 980 }}>
        {description.length > 140 ? `${description.slice(0, 137)}…` : description}
      </div>
    </div>,
    { ...size }
  );
}
