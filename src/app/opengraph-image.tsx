import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'NSAF Solutions — Websites, AI Automations, SEO & Digital Marketing';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#050B1A',
          backgroundImage:
            'radial-gradient(circle at 78% 24%, rgba(29, 78, 216, 0.72) 0%, rgba(5, 11, 26, 0) 64%)',
          color: '#FFFFFF',
          padding: '68px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 20,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#FBBF24',
          }}
        >
          <span>NSA²F² SOLUTIONS</span>
          <span style={{ color: '#93C5FD' }}>WEBSITES · AI AUTOMATION · SEO · MARKETING</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 980 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
            }}
          >
            We build websites &amp; AI engines that never clock off.
          </div>
          <div
            style={{
              fontSize: 27,
              lineHeight: 1.38,
              color: '#A5B8D9',
            }}
          >
            Full-stack web design, 24/7 AI booking agents, SEO &amp; performance marketing across every industry.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(147, 197, 253, 0.25)',
            paddingTop: 26,
            fontSize: 20,
          }}
        >
          <span style={{ color: '#A5B8D9' }}>Web Design · 24/7 AI Agents · SEO · Growth</span>
          <span
            style={{
              backgroundColor: '#FBBF24',
              color: '#050B1A',
              padding: '12px 28px',
              borderRadius: 999,
              fontWeight: 800,
            }}
          >
            Start your project →
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
