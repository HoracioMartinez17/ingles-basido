// VIEW: Ilustración de cabecera: la línea A1 → A2 → B1 cruzando una ciudad con hotel y café.
// "level" marca en qué estación estás ahora.
import { INK } from "./TopicScene";

const STATIONS = [
  { id: "A1", x: 70, color: "#00a05a" },
  { id: "A2", x: 230, color: "#f5a600" },
  { id: "B1", x: 400, color: "#e6261f" },
];

export default function RouteHero({ level = "A1", className = "" }) {
  const current = STATIONS.findIndex((s) => s.id === level);
  const reachedX = STATIONS[Math.max(0, current)].x;
  return (
    <svg viewBox="0 0 470 220" className={`block h-full w-full ${className}`} aria-hidden="true">
      <rect width="470" height="220" rx="0" fill="#dce7ff" />
      <circle cx="380" cy="60" r="30" fill="#fff0c4" />
      {/* Ciudad al fondo */}
      <g fill="#c5d7ff">
        <rect x="20" y="70" width="60" height="100" />
        <rect x="90" y="96" width="40" height="74" />
        <rect x="300" y="84" width="54" height="86" />
        <rect x="424" y="100" width="40" height="70" />
      </g>
      {/* Hotel */}
      <rect x="140" y="40" width="96" height="130" fill={INK} />
      <rect x="152" y="26" width="72" height="20" rx="3" fill="#e6261f" />
      <text x="188" y="41" textAnchor="middle" fontFamily="Figtree, sans-serif" fontWeight="800" fontSize="13" fill="#fff">
        HOTEL
      </text>
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={154 + (i % 4) * 18}
          y={58 + Math.floor(i / 4) * 24}
          width="12"
          height="14"
          rx="2"
          fill={[1, 6, 8].includes(i) ? "#ffd56a" : "#3a414c"}
        />
      ))}
      {/* Café con toldo */}
      <rect x="250" y="110" width="80" height="60" fill="#fff" />
      <path d="M244 100 h92 v14 h-92 Z" fill="#00a05a" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${244 + i * 15.3} 114 a7.6 7.6 0 0 0 15.3 0`} fill={i % 2 ? "#fff" : "#00a05a"} />
      ))}
      <rect x="262" y="132" width="26" height="38" fill="#bcdcff" />
      <rect x="296" y="128" width="24" height="42" fill={INK} />
      {/* Vía */}
      <rect x="0" y="170" width="470" height="50" fill="#fff" />
      <line x1="30" y1="186" x2="440" y2="186" stroke="#d2d9e3" strokeWidth="12" strokeLinecap="round" />
      <line x1="30" y1="186" x2={reachedX} y2="186" stroke={INK} strokeWidth="12" strokeLinecap="round" />
      {STATIONS.map((s, i) => (
        <g key={s.id}>
          <circle cx={s.x} cy="186" r="17" fill="#fff" stroke={i <= current ? s.color : "#d2d9e3"} strokeWidth="7" />
          <text
            x={s.x}
            y="191"
            textAnchor="middle"
            fontFamily="Figtree, sans-serif"
            fontWeight="800"
            fontSize="13"
            fill={i <= current ? INK : "#8a93a0"}
          >
            {s.id}
          </text>
        </g>
      ))}
      {/* Tú */}
      <g transform={`translate(${reachedX} 152)`}>
        <path d="M0 14 L-7 4 a10 10 0 1 1 14 0 Z" fill="#0a5cff" />
        <circle cx="0" cy="-3" r="4" fill="#fff" />
      </g>
    </svg>
  );
}
