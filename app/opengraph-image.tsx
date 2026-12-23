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
        background: '#123F2E',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: '#F08A4B',
          marginBottom: '20px',
        }}
      >
        Data engineering and on-premise AI systems
      </div>
      <div
        style={{
          fontSize: 84,
          fontWeight: 700,
          color: '#F2F6EA',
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
          color: '#D3E0CD',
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
