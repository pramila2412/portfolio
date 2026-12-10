import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0d9488 0%, #4f46e5 100%)',
          borderRadius: '18px',
          color: 'white',
          fontSize: 30,
          fontWeight: 800,
          fontFamily: 'sans-serif',
          letterSpacing: '-0.04em',
        }}
      >
        PK
      </div>
    ),
    { ...size }
  );
}
