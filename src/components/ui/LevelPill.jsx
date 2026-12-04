// VIEW: Etiqueta de nivel con el color de su línea (A1 verde, A2 ámbar, B1 rojo).
export const LEVEL_BG = { A1: "bg-a1", A2: "bg-a2", B1: "bg-b1" };
export const LEVEL_TEXT = { A1: "text-a1", A2: "text-a2", B1: "text-b1" };
export const LEVEL_SOFT = { A1: "bg-a1-soft", A2: "bg-a2-soft", B1: "bg-b1-soft" };

// Fondo suave + texto en tinta: legible en claro y en oscuro; el punto lleva el color de la línea
export default function LevelPill({ level, className = "" }) {
  if (!level) return null;
  return (
    <span className={`level-pill gap-1.5 ${LEVEL_SOFT[level] || "bg-sunken"} text-ink ${className}`}>
      <span className={`h-2.5 w-2.5 rounded-full ${LEVEL_BG[level] || "bg-ink"}`} aria-hidden="true" />
      {level}
    </span>
  );
}
