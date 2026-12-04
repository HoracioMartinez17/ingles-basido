// VIEW: Ilustraciones propias de cada tema del temario (SVG a mano, sin imágenes externas).
// Estilo común: campo de color plano, una luz desde arriba a la izquierda, sombras planas
// y la paleta de la marca (tinta, azul metro, verde A1, ámbar A2, rojo B1).

export const INK = "#14171c";
const RED = "#e6261f";
const BLUE = "#0a5cff";
const GREEN = "#00a05a";
const AMBER = "#f5a600";
const WHITE = "#ffffff";
const STEEL = "#cfd4dc";
const SKIN = "#f0b28c";

// Color de fondo y de disco por tema (los temas de hostelería, cálidos)
export const TOPIC_COLORS = {
  restaurant: ["#ffe2d6", "#ffcdb9"],
  hotel: ["#dce7ff", "#c5d7ff"],
  "customer-care": ["#ffe3e1", "#ffcbc7"],
  "about-me": ["#dbf3e6", "#bfe9d2"],
  "daily-life": ["#fff0c4", "#ffe39a"],
  shopping: ["#dbf3e6", "#bfe9d2"],
  travel: ["#dce7ff", "#c5d7ff"],
  past: ["#ffe7cc", "#ffd3a3"],
  plans: ["#dbf3e6", "#bfe9d2"],
  opinions: ["#fff0c4", "#ffe39a"],
  work: ["#e5eaf1", "#d2d9e3"],
  social: ["#e3ecff", "#cbdcff"],
};

const Shadow = ({ cx, cy, rx, ry = 6 }) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={INK} opacity="0.1" />
);

const Bubble = ({ x, y, w, h, fill, tail = "left" }) => {
  const tx = tail === "left" ? x + 26 : x + w - 26;
  const d = tail === "left" ? -1 : 1;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="16" fill={fill} />
      <path d={`M${tx - 10} ${y + h - 1} L${tx + d * 6} ${y + h + 16} L${tx + 10} ${y + h - 1} Z`} fill={fill} />
    </g>
  );
};

const Star = ({ x, y, r = 9, fill }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return <polygon points={pts} fill={fill} />;
};

const SCENES = {
  // Dos personas charlando: una pregunta, la otra responde
  social: () => (
    <>
      <Bubble x={44} y={22} w={112} h={46} fill={WHITE} />
      <rect x="62" y="38" width="62" height="7" rx="3.5" fill={INK} />
      <rect x="62" y="50" width="40" height="6" rx="3" fill={STEEL} />
      <text x="138" y="54" fontFamily="Figtree, sans-serif" fontWeight="800" fontSize="20" fill={BLUE}>?</text>
      <Bubble x={170} y={40} w={112} h={46} fill={AMBER} tail="right" />
      <rect x="186" y="56" width="70" height="7" rx="3.5" fill={INK} />
      <rect x="186" y="68" width="50" height="6" rx="3" fill={WHITE} />
      <Shadow cx={100} cy={192} rx={44} />
      <path d="M62 192 a38 40 0 0 1 76 0 Z" fill={GREEN} />
      <circle cx="100" cy="122" r="22" fill={SKIN} />
      <path d="M77 118 a23 23 0 0 1 46 -4 q-14 -8 -24 2 q-10 -6 -22 2Z" fill={INK} />
      <Shadow cx={224} cy={192} rx={44} />
      <path d="M186 192 a38 40 0 0 1 76 0 Z" fill={RED} />
      <circle cx="224" cy="128" r="22" fill="#c98a63" />
      <path d="M200 126 a24 24 0 0 1 48 0 v18 q-6 -10 -6 -22 q-18 -4 -36 0 q0 12 -6 22 Z" fill="#5a3a26" />
    </>
  ),
  restaurant: () => (
    <>
      <line x1="160" y1="0" x2="160" y2="40" stroke={INK} strokeWidth="2" />
      <path d="M134 62 Q136 38 160 38 Q184 38 186 62 Z" fill={INK} />
      <path d="M142 58 Q145 46 156 43" stroke="#3a404a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="160" cy="63" rx="10" ry="4" fill={AMBER} />
      <path d="M128 70 L100 126 H220 L192 70 Z" fill={AMBER} opacity="0.16" />
      <Shadow cx={160} cy={190} rx={118} />
      <path d="M52 132 H268 V170 Q259 178 250 170 Q241 178 232 170 Q223 178 214 170 Q205 178 196 170 Q187 178 178 170 Q169 178 160 170 Q151 178 142 170 Q133 178 124 170 Q115 178 106 170 Q97 178 88 170 Q79 178 70 170 Q61 178 52 170 Z" fill={WHITE} />
      <rect x="52" y="132" width="216" height="8" fill="#eceef2" />
      <rect x="70" y="174" width="8" height="16" fill={INK} />
      <rect x="242" y="174" width="8" height="16" fill={INK} />
      <ellipse cx="160" cy="130" rx="40" ry="7" fill={WHITE} stroke={STEEL} strokeWidth="2" />
      <path d="M130 128 A30 30 0 0 1 190 128 Z" fill={STEEL} />
      <path d="M139 118 A22 22 0 0 1 158 104" stroke={WHITE} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="160" cy="96" r="5" fill={INK} />
      <path d="M86 130 L104 98 L122 130 Z" fill={RED} />
      <path d="M104 98 L122 130 H108 Z" fill="#b81c16" />
      <path d="M216 92 Q216 118 228 120 Q240 118 240 92 Z" fill={WHITE} opacity="0.7" stroke={INK} strokeWidth="2" />
      <path d="M217 104 Q218 118 228 119 Q238 118 239 104 Z" fill={RED} />
      <line x1="228" y1="120" x2="228" y2="130" stroke={INK} strokeWidth="2" />
      <ellipse cx="228" cy="131" rx="9" ry="2.5" fill={INK} />
    </>
  ),
  hotel: () => (
    <>
      <rect x="44" y="26" width="112" height="70" rx="8" fill={WHITE} />
      <rect x="44" y="26" width="112" height="12" rx="6" fill="#eceef2" />
      {[0, 1, 2, 3].map((c) =>
        [0, 1].map((r) => (
          <g key={`${c}-${r}`} transform={`translate(${62 + c * 26} ${50 + r * 24})`}>
            <circle cx="0" cy="0" r="2.5" fill={INK} />
            <line x1="0" y1="0" x2="0" y2="6" stroke={INK} strokeWidth="1.5" />
            <rect x="-6" y="6" width="12" height="12" rx="3" fill={[RED, BLUE, AMBER, GREEN][(c + r) % 4]} />
          </g>
        )),
      )}
      <rect x="196" y="30" width="80" height="44" rx="6" fill={INK} />
      <text x="236" y="58" textAnchor="middle" fontFamily="Figtree, sans-serif" fontWeight="800" fontSize="15" fill={WHITE}>
        RECEPTION
      </text>
      <Shadow cx={160} cy={194} rx={140} ry={5} />
      <rect x="28" y="124" width="264" height="70" fill={INK} />
      <rect x="22" y="114" width="276" height="14" rx="4" fill="#2b313a" />
      <rect x="22" y="114" width="276" height="3" rx="1.5" fill="#4a525e" />
      <rect x="40" y="142" width="240" height="2" fill="#2b313a" />
      <rect x="62" y="94" width="20" height="20" rx="3" fill={WHITE} />
      <ellipse cx="66" cy="84" rx="8" ry="14" fill={GREEN} transform="rotate(-20 66 84)" />
      <ellipse cx="78" cy="82" rx="7" ry="13" fill="#008049" transform="rotate(18 78 82)" />
      <rect x="196" y="108" width="60" height="6" rx="2" fill="#b57a00" />
      <path d="M202 108 A24 22 0 0 1 250 108 Z" fill={AMBER} />
      <path d="M210 100 A16 15 0 0 1 222 90" stroke="#ffd877" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="223" y="80" width="6" height="7" rx="2" fill="#b57a00" />
      <rect x="120" y="100" width="44" height="14" rx="3" fill={WHITE} transform="rotate(-6 142 107)" />
      <circle cx="128" cy="106" r="3" fill={RED} transform="rotate(-6 142 107)" />
    </>
  ),
  "customer-care": () => (
    <>
      <Bubble x={40} y={28} w={104} h={70} fill={WHITE} tail="left" />
      <rect x="88" y="40" width="9" height="30" rx="4.5" fill={RED} />
      <circle cx="92.5" cy="80" r="5" fill={RED} />
      <Bubble x={176} y={52} w={104} h={70} fill={BLUE} tail="right" />
      <path d="M210 88 l14 14 l26 -28" stroke={WHITE} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Shadow cx={160} cy={186} rx={74} />
      <ellipse cx="160" cy="172" rx="66" ry="13" fill={STEEL} />
      <ellipse cx="160" cy="168" rx="66" ry="13" fill={WHITE} />
      <ellipse cx="160" cy="166" rx="34" ry="7" fill="#eceef2" />
      <path d="M128 164 A32 30 0 0 1 192 164 Z" fill={RED} />
      <path d="M138 154 A20 19 0 0 1 154 140" stroke="#ff7a74" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="160" cy="132" r="4.5" fill={INK} />
      <path d="M98 150 a26 26 0 0 1 20 -28" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M112 118 l7 4 -5 7" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M222 150 a26 26 0 0 0 -20 -28" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  "about-me": () => (
    <>
      <path d="M140 0 L152 40 M180 0 L168 40" stroke={BLUE} strokeWidth="6" />
      <rect x="150" y="34" width="20" height="16" rx="3" fill={INK} />
      <Shadow cx={160} cy={190} rx={70} />
      <rect x="92" y="44" width="136" height="138" rx="14" fill={WHITE} />
      <path d="M92 58 a14 14 0 0 1 14 -14 h108 a14 14 0 0 1 14 14 v26 H92 Z" fill={RED} />
      <text x="160" y="72" textAnchor="middle" fontFamily="Figtree, sans-serif" fontWeight="800" fontSize="18" fill={WHITE}>
        HELLO
      </text>
      <circle cx="132" cy="122" r="22" fill={GREEN} opacity="0.18" />
      <path d="M114 144 a18 16 0 0 1 36 0 Z" fill={GREEN} />
      <circle cx="132" cy="116" r="10" fill={SKIN} />
      <path d="M121 114 a11 11 0 0 1 22 -2 q-8 -4 -13 2 q-4 -3 -9 0Z" fill={INK} />
      <rect x="160" y="108" width="52" height="7" rx="3.5" fill={INK} />
      <rect x="160" y="122" width="40" height="6" rx="3" fill={STEEL} />
      <rect x="160" y="134" width="46" height="6" rx="3" fill={STEEL} />
      <rect x="110" y="158" width="100" height="10" rx="5" fill="#eceef2" />
    </>
  ),
  "daily-life": () => (
    <>
      <rect x="40" y="22" width="120" height="104" rx="6" fill={WHITE} />
      <rect x="50" y="32" width="100" height="84" fill="#bcdcff" />
      <circle cx="122" cy="62" r="18" fill={AMBER} />
      <path d="M50 116 L82 86 L102 102 L120 90 L150 116 Z" fill={GREEN} opacity="0.85" />
      <rect x="97" y="32" width="6" height="84" fill={WHITE} />
      <rect x="50" y="71" width="100" height="6" fill={WHITE} />
      <rect x="0" y="150" width="320" height="50" fill="#f5d27a" />
      <rect x="0" y="150" width="320" height="4" fill="#ffe7a8" />
      <Shadow cx={212} cy={152} rx={26} ry={4} />
      <path d="M190 110 h40 v34 a8 8 0 0 1 -8 8 h-24 a8 8 0 0 1 -8 -8 Z" fill={BLUE} />
      <path d="M230 118 a11 11 0 0 1 0 22" stroke={BLUE} strokeWidth="6" fill="none" />
      <rect x="194" y="114" width="6" height="30" rx="3" fill="#4d87ff" />
      <path d="M202 102 q-6 -8 0 -16 q6 -8 0 -16 M216 102 q-6 -8 0 -16 q6 -8 0 -16" stroke={WHITE} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <Shadow cx={274} cy={152} rx={24} ry={4} />
      <rect x="258" y="140" width="5" height="12" rx="2" fill={INK} transform="rotate(20 260 146)" />
      <rect x="284" y="140" width="5" height="12" rx="2" fill={INK} transform="rotate(-20 286 146)" />
      <circle cx="274" cy="122" r="26" fill={RED} />
      <circle cx="274" cy="122" r="19" fill={WHITE} />
      <path d="M274 110 v12 l8 6" stroke={INK} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="256" cy="94" r="6" fill={RED} />
      <circle cx="292" cy="94" r="6" fill={RED} />
    </>
  ),
  shopping: () => (
    <>
      <Shadow cx={150} cy={186} rx={86} />
      <rect x="182" y="40" width="16" height="96" rx="8" fill="#d48a2c" transform="rotate(18 190 88)" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${184 + i * 4} ${54 + i * 20} l10 -6`} stroke="#f2c27a" strokeWidth="3" strokeLinecap="round" transform="rotate(18 190 88)" />
      ))}
      <path d="M110 70 q-4 -26 10 -44 M118 70 q2 -24 18 -36" stroke={GREEN} strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M86 78 H214 L204 184 H96 Z" fill="#e3ad6a" />
      <path d="M86 78 H214 L212 96 H88 Z" fill="#cf9351" />
      <path d="M122 78 v-10 a28 22 0 0 1 56 0 v10" stroke="#a96f32" strokeWidth="5" fill="none" />
      <circle cx="150" cy="138" r="22" fill={WHITE} opacity="0.85" />
      <path d="M140 138 l8 8 l14 -16" stroke={GREEN} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Shadow cx={252} cy={186} rx={22} ry={4} />
      <circle cx="252" cy="166" r="20" fill={RED} />
      <path d="M240 156 a12 12 0 0 1 8 -8" stroke="#ff7a74" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M252 146 q2 -10 10 -12" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="262" cy="140" rx="8" ry="4" fill={GREEN} transform="rotate(-25 262 140)" />
      <path d="M30 50 h40 v100 l-5 -5 -5 5 -5 -5 -5 5 -5 -5 -5 5 -5 -5 -5 5 Z" fill={WHITE} />
      {[64, 76, 88, 100, 112].map((y, i) => (
        <rect key={y} x="36" y={y} width={i === 4 ? 28 : 18 + (i % 2) * 8} height="4" rx="2" fill={i === 4 ? INK : STEEL} />
      ))}
    </>
  ),
  travel: () => (
    <>
      <circle cx="250" cy="54" r="26" fill={AMBER} opacity="0.85" />
      <g transform="translate(60 44) rotate(-12)">
        <path d="M0 10 h56 q10 0 10 6 q0 6 -10 6 H0 Z" fill={WHITE} />
        <path d="M26 10 l-10 -18 h8 l18 18Z M26 22 l-10 18 h8 l18 -18Z M2 10 l-6 -10 h6 l8 10Z" fill={WHITE} />
        <rect x="40" y="13" width="14" height="4" rx="2" fill={BLUE} />
      </g>
      <path d="M40 62 q20 -10 50 6" stroke={WHITE} strokeWidth="3" strokeDasharray="2 8" fill="none" strokeLinecap="round" />
      <Shadow cx={150} cy={188} rx={90} />
      <rect x="128" y="72" width="44" height="22" rx="8" stroke={INK} strokeWidth="7" fill="none" />
      <rect x="92" y="88" width="116" height="96" rx="14" fill={RED} />
      <rect x="92" y="88" width="20" height="96" rx="10" fill="#ff5a52" opacity="0.6" />
      <rect x="124" y="88" width="10" height="96" fill="#b81c16" />
      <rect x="166" y="88" width="10" height="96" fill="#b81c16" />
      <circle cx="110" cy="186" r="5" fill={INK} />
      <circle cx="190" cy="186" r="5" fill={INK} />
      <path d="M208 104 l18 16" stroke={INK} strokeWidth="2" />
      <rect x="216" y="116" width="26" height="36" rx="5" fill={AMBER} transform="rotate(12 229 134)" />
      <g transform="translate(222 150) rotate(-8)">
        <path d="M0 0 h68 v14 a6 6 0 0 0 0 12 v14 h-68 v-14 a6 6 0 0 0 0 -12 Z" fill={WHITE} />
        <line x1="50" y1="4" x2="50" y2="36" stroke={STEEL} strokeWidth="2" strokeDasharray="3 3" />
        <rect x="8" y="10" width="34" height="6" rx="3" fill={BLUE} />
        <rect x="8" y="22" width="22" height="5" rx="2.5" fill={STEEL} />
      </g>
    </>
  ),
  past: () => (
    <>
      <Shadow cx={130} cy={186} rx={84} />
      <rect x="50" y="34" width="160" height="146" rx="12" fill={WHITE} />
      <path d="M50 46 a12 12 0 0 1 12 -12 h136 a12 12 0 0 1 12 12 v18 H50 Z" fill={RED} />
      {[80, 130, 180].map((x) => (
        <rect key={x} x={x - 4} y="24" width="8" height="22" rx="4" fill={INK} />
      ))}
      {Array.from({ length: 20 }, (_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const x = 66 + col * 28;
        const y = 78 + row * 24;
        return <rect key={i} x={x} y={y} width="18" height="14" rx="3" fill={i < 12 ? STEEL : "#eceef2"} />;
      })}
      <rect x="150" y="126" width="18" height="14" rx="3" fill={BLUE} />
      <circle cx="159" cy="133" r="16" stroke={BLUE} strokeWidth="3" fill="none" />
      <g transform="rotate(10 252 104)">
        <Shadow cx={252} cy={160} rx={36} ry={4} />
        <rect x="214" y="56" width="76" height="94" rx="4" fill={WHITE} />
        <rect x="222" y="64" width="60" height="58" fill="#bcdcff" />
        <circle cx="266" cy="80" r="9" fill={AMBER} />
        <path d="M222 122 L242 96 L256 110 L266 100 L282 122 Z" fill={GREEN} />
        <rect x="230" y="132" width="34" height="5" rx="2.5" fill={STEEL} />
      </g>
    </>
  ),
  plans: () => (
    <>
      <ellipse cx="80" cy="44" rx="30" ry="12" fill={WHITE} opacity="0.9" />
      <ellipse cx="100" cy="36" rx="22" ry="12" fill={WHITE} opacity="0.9" />
      <path d="M20 180 C90 180 80 120 150 120 S220 60 266 60" stroke={INK} strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M20 180 C90 180 80 120 150 120 S220 60 266 60" stroke={WHITE} strokeWidth="3" strokeDasharray="10 10" fill="none" />
      {[
        [40, 180, GREEN],
        [150, 120, AMBER],
        [266, 60, RED],
      ].map(([x, y, c]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="13" fill={WHITE} stroke={c} strokeWidth="6" />
        </g>
      ))}
      <line x1="266" y1="48" x2="266" y2="8" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M268 10 h34 l-8 9 l8 9 h-34 Z" fill={RED} />
      <g transform="translate(196 132)">
        <rect width="80" height="52" rx="8" fill={WHITE} />
        <rect width="80" height="14" rx="7" fill={GREEN} />
        <rect y="7" width="80" height="7" fill={GREEN} />
        <rect x="12" y="24" width="40" height="6" rx="3" fill={INK} />
        <rect x="12" y="36" width="56" height="5" rx="2.5" fill={STEEL} />
      </g>
    </>
  ),
  opinions: () => (
    <>
      <Bubble x={28} y={30} w={164} h={78} fill={WHITE} tail="left" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} x={60 + i * 25} y={69} r={11} fill={i < 4 ? AMBER : STEEL} />
      ))}
      <Bubble x={128} y={104} w={164} h={74} fill={BLUE} tail="right" />
      <rect x="148" y="122" width="96" height="8" rx="4" fill={WHITE} />
      <rect x="148" y="138" width="124" height="7" rx="3.5" fill="#8fb3ff" />
      <rect x="148" y="152" width="72" height="7" rx="3.5" fill="#8fb3ff" />
      <Bubble x={220} y={22} w={64} h={54} fill={RED} tail="right" />
      <path d="M243 40 a9 9 0 1 1 13 8 q-4 2 -4 7" stroke={WHITE} strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="252" cy="64" r="3.5" fill={WHITE} />
    </>
  ),
  work: () => (
    <>
      <Shadow cx={170} cy={184} rx={120} />
      <rect x="92" y="40" width="156" height="104" rx="10" fill={INK} />
      <rect x="102" y="50" width="136" height="84" rx="4" fill="#1f5fff" />
      <rect x="114" y="62" width="64" height="8" rx="4" fill={WHITE} />
      <rect x="114" y="78" width="104" height="6" rx="3" fill="#8fb3ff" />
      <rect x="114" y="90" width="88" height="6" rx="3" fill="#8fb3ff" />
      <rect x="114" y="108" width="40" height="14" rx="7" fill={AMBER} />
      <path d="M70 144 H270 L282 166 a6 6 0 0 1 -5 8 H63 a6 6 0 0 1 -5 -8 Z" fill={STEEL} />
      <rect x="150" y="150" width="40" height="6" rx="3" fill="#b7bec9" />
      <g transform="rotate(-8 50 120)">
        <rect x="20" y="84" width="58" height="76" rx="6" fill={GREEN} />
        <rect x="26" y="84" width="52" height="76" rx="4" fill={WHITE} />
        {[100, 112, 124, 136].map((y) => (
          <rect key={y} x="34" y={y} width="36" height="4" rx="2" fill={STEEL} />
        ))}
      </g>
      <g transform="rotate(35 286 110)">
        <rect x="280" y="60" width="12" height="78" rx="2" fill={AMBER} />
        <path d="M280 138 h12 l-6 14 Z" fill="#f2c27a" />
        <rect x="280" y="56" width="12" height="8" rx="2" fill={RED} />
      </g>
    </>
  ),
};

// fit="slice" llena la caja recortando (miniaturas); fit="meet" la centra entera sobre su color (banners anchos)
export default function TopicScene({ topic, className = "", label, fit = "slice" }) {
  const draw = SCENES[topic] || SCENES.restaurant;
  const [field, disk] = TOPIC_COLORS[topic] || TOPIC_COLORS.restaurant;
  const svg = (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio={fit === "meet" ? "xMidYMax meet" : "xMidYMax slice"}
      className={`block h-full w-full ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
    >
      <rect width="320" height="200" fill={field} />
      <circle cx="236" cy="80" r="72" fill={disk} />
      {draw()}
    </svg>
  );
  if (fit !== "meet") return svg;
  return (
    <div className="flex h-full w-full justify-center" style={{ background: field }}>
      {svg}
    </div>
  );
}
