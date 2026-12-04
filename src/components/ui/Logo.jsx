// VIEW: Marca "Ruta B1": tres estaciones (A1 verde, A2 ámbar, B1 rojo) unidas por la línea.
export function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" className="fill-ink" />
      <path
        d="M14 44 L28 30 H50"
        fill="none"
        stroke="#e6261f"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="44" r="6" fill="#fff" stroke="#00a05a" strokeWidth="4" />
      <circle cx="28" cy="30" r="6" fill="#fff" stroke="#f5a600" strokeWidth="4" />
      <circle cx="50" cy="30" r="7" fill="#fff" stroke="#e6261f" strokeWidth="4" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="text-[19px] font-extrabold tracking-tight text-ink">
        Ruta <span className="text-b1">B1</span>
      </span>
    </span>
  );
}
