// VIEW: Ilustración de "Aprender con canciones": un pentagrama cuyas líneas son la línea
// de metro A1 → A2 → B1, con las notas como estaciones y unos auriculares.
export default function SongScene({ className = "" }) {
  const staff = [64, 80, 96, 112, 128];
  return (
    <svg viewBox="0 0 320 200" className={`block h-full w-full ${className}`} aria-hidden="true">
      <rect width="320" height="200" fill="#ffefc2" />
      <circle cx="262" cy="52" r="58" fill="#ffe08a" />
      {staff.map((y, i) => (
        <line key={y} x1="18" x2="302" y1={y} y2={y} stroke="#14171c" strokeOpacity={i === 2 ? 0 : 0.18} strokeWidth="2" />
      ))}
      {/* La línea central es la del metro */}
      <path d="M18 96 H116" stroke="#00a05a" strokeWidth="7" strokeLinecap="round" />
      <path d="M116 96 H210" stroke="#f5a600" strokeWidth="7" strokeLinecap="round" />
      <path d="M210 96 H302" stroke="#e6261f" strokeWidth="7" strokeLinecap="round" />
      {/* Notas-estación */}
      {[
        { x: 66, y: 112, c: "#00a05a" },
        { x: 116, y: 96, c: "#00a05a" },
        { x: 164, y: 80, c: "#f5a600" },
        { x: 210, y: 96, c: "#f5a600" },
        { x: 256, y: 64, c: "#e6261f" },
      ].map((n) => (
        <g key={n.x}>
          <line x1={n.x + 9} x2={n.x + 9} y1={n.y} y2={n.y - 44} stroke="#14171c" strokeWidth="3" />
          <ellipse cx={n.x} cy={n.y} rx="11" ry="8.5" fill="#fff" stroke={n.c} strokeWidth="5" transform={`rotate(-18 ${n.x} ${n.y})`} />
        </g>
      ))}
      <path d="M265 20 q14 4 18 16" stroke="#14171c" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Auriculares */}
      <g transform="translate(112 132)">
        <path d="M8 40 V30 a40 34 0 0 1 80 0 V40" stroke="#14171c" strokeWidth="7" fill="none" strokeLinecap="round" />
        <rect x="0" y="34" width="20" height="30" rx="8" fill="#0a5cff" />
        <rect x="76" y="34" width="20" height="30" rx="8" fill="#0a5cff" />
      </g>
      <ellipse cx="160" cy="194" rx="70" ry="5" fill="#14171c" opacity="0.08" />
    </svg>
  );
}
