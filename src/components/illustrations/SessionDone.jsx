// VIEW: Ilustración de sesión terminada: billete de la línea sellado.
export default function SessionDone({ className = "" }) {
  return (
    <svg viewBox="0 0 320 200" className={`block h-full w-full ${className}`} aria-hidden="true">
      <rect width="320" height="200" fill="#dbf3e6" />
      <circle cx="236" cy="80" r="72" fill="#bfe9d2" />
      <ellipse cx="160" cy="176" rx="110" ry="7" fill="#14171c" opacity="0.1" />
      <g transform="rotate(-6 160 110)">
        <path d="M50 56 h220 v30 a12 12 0 0 0 0 24 v30 h-220 v-30 a12 12 0 0 0 0 -24 Z" fill="#fff" />
        <rect x="50" y="56" width="16" height="84" fill="#00a05a" />
        <line x1="214" y1="62" x2="214" y2="134" stroke="#cfd4dc" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="82" y="72" width="90" height="10" rx="5" fill="#14171c" />
        <rect x="82" y="92" width="110" height="7" rx="3.5" fill="#cfd4dc" />
        <rect x="82" y="106" width="70" height="7" rx="3.5" fill="#cfd4dc" />
        <path d="M82 124 h20 M110 124 h20" stroke="#14171c" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="rotate(14 236 96)">
        <circle cx="236" cy="96" r="34" fill="none" stroke="#e6261f" strokeWidth="5" />
        <circle cx="236" cy="96" r="25" fill="none" stroke="#e6261f" strokeWidth="2" />
        <path d="M223 96 l9 9 l17 -19" stroke="#e6261f" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
