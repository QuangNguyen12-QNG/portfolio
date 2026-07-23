import { ImageResponse } from 'next/og';
import { siteConfig } from '@/constants/site-config';

// Route segment config
export const alt = `${siteConfig.name} — Fresher Backend Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Dynamically generated Open Graph / Twitter card image.
 * Rendered at build/request time by Next.js — no static asset needed.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0a0f1e 0%, #131a30 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#60a5fa',
          }}
        >
          Portfolio
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 16 }}>
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 600,
            marginTop: 8,
            background: 'linear-gradient(90deg, #60a5fa, #a78bfa)',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Fresher Backend Developer
        </div>
        <div style={{ fontSize: 28, color: '#94a3b8', marginTop: 24 }}>
          Node.js · Databases · AI Data Processing
        </div>
      </div>
    ),
    { ...size },
  );
}
