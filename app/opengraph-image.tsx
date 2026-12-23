import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Muhammad Hamdan Ishfaq — Data Engineering & AI Systems';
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
        justifyContent: 'center',
        padding: '72px 80px',
        background: 'linear-gradient(140deg, #f3f8fd 0%, #d5e6fb 55%, #c3e6ee 100%)',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: '#1f45c9',
          marginBottom: '20px',
        }}
      >
        Data engineering and on-premise AI systems
      </div>
      <div
        style={{
          fontSize: 84,
          fontWeight: 700,
          color: '#0f1f42',
          lineHeight: 1.05,
          marginBottom: '24px',
          letterSpacing: '-0.03em',
        }}
      >
        Muhammad Hamdan Ishfaq
      </div>
      <div
        style={{
          fontSize: 28,
          color: '#3b4a6b',
          lineHeight: 1.45,
          maxWidth: '860px',
        }}
      >
        Data Engineer @ Victreat Health Tech · BS Data Science, NUST
      </div>
    </div>,
    { ...size }
  );
}
