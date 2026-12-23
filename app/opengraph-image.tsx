import { ImageResponse } from 'next/og';
import { PROFILE } from '@/lib/content/profile';

export const runtime = 'edge';
export const alt = 'Muhammad Hamdan Ishfaq, data and AI engineering';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 76px',
        background: '#F5F5F7',
        color: '#1D1D1F',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div style={{ fontSize: 100, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.035em' }}>
        {PROFILE.name}
      </div>
      <div style={{ fontSize: 38, lineHeight: 1.35, maxWidth: 980 }}>
        {PROFILE.hero.statement.en}
      </div>
    </div>,
    { ...size }
  );
}
