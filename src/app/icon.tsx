import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#050B1A',
          border: '2px solid #FBBF24',
          borderRadius: 8,
          color: '#FFFFFF',
          lineHeight: 1,
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 8,
            letterSpacing: '0.12em',
            color: '#93C5FD',
            fontFamily: 'monospace',
          }}
        >
          NS
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            fontSize: 11,
            fontWeight: 800,
            fontFamily: 'sans-serif',
            marginTop: 1,
          }}
        >
          <span>AF</span>
          <span style={{ fontSize: 7, color: '#FBBF24', marginLeft: 1, marginTop: -1 }}>
            2
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
