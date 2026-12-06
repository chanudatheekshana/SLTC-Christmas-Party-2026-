// Maximum 15 snowflakes on desktop, hidden on mobile and when prefers-reduced-motion is set.
const FLAKES = [
  { left: '6%', size: 4, duration: '15s', delay: '0s', drift: '18px', opacity: 0.45 },
  { left: '13%', size: 3, duration: '19s', delay: '-4s', drift: '-14px', opacity: 0.35 },
  { left: '21%', size: 5, duration: '14s', delay: '-7s', drift: '22px', opacity: 0.4 },
  { left: '28%', size: 3, duration: '21s', delay: '-2s', drift: '-18px', opacity: 0.32 },
  { left: '36%', size: 4, duration: '16s', delay: '-9s', drift: '16px', opacity: 0.48 },
  { left: '43%', size: 3, duration: '18s', delay: '-5s', drift: '-12px', opacity: 0.35 },
  { left: '51%', size: 5, duration: '17s', delay: '-11s', drift: '20px', opacity: 0.42 },
  { left: '58%', size: 3, duration: '22s', delay: '-3s', drift: '-22px', opacity: 0.3 },
  { left: '64%', size: 4, duration: '15s', delay: '-8s', drift: '15px', opacity: 0.45 },
  { left: '72%', size: 3, duration: '20s', delay: '-1s', drift: '-15px', opacity: 0.36 },
  { left: '79%', size: 5, duration: '16s', delay: '-6s', drift: '18px', opacity: 0.44 },
  { left: '85%', size: 3, duration: '18s', delay: '-10s', drift: '-16px', opacity: 0.34 },
  { left: '91%', size: 4, duration: '14s', delay: '-4s', drift: '12px', opacity: 0.42 },
  { left: '96%', size: 3, duration: '21s', delay: '-12s', drift: '-10px', opacity: 0.3 },
  { left: '47%', size: 4, duration: '19s', delay: '-14s', drift: '14px', opacity: 0.38 },
];

export function Snowflakes() {
  return (
    <div className="snow-layer" aria-hidden="true">
      {FLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="snowflake"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            '--fall-duration': flake.duration,
            '--fall-delay': flake.delay,
            '--drift-x': flake.drift,
            '--flake-opacity': flake.opacity,
          }}
        />
      ))}
    </div>
  );
}

export function NeonTreeTriangles({ style }) {
  return (
    <svg
      className="neon-triangles"
      style={style}
      width="240"
      height="240"
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="triGradA" x1="0" y1="0" x2="240" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E603AE" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#6D2EE1" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#03DCEE" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <polygon points="120,18 206,174 34,174" stroke="url(#triGradA)" strokeWidth="1.2" />
      <polygon points="120,56 184,174 56,174" stroke="url(#triGradA)" strokeWidth="1" strokeDasharray="5 5" />
      <polygon points="120,96 160,174 80,174" stroke="#03DCEE" strokeOpacity="0.45" strokeWidth="1" />
    </svg>
  );
}
