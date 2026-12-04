// VIEW: Etiqueta de nivel con el color de su línea (A1 verde, A2 ámbar, B1 rojo).
export const LEVEL_BG = { A1: "bg-a1", A2: "bg-a2", B1: "bg-b1" };
export const LEVEL_TEXT = { A1: "text-a1", A2: "text-a2", B1: "text-b1" };
export const LEVEL_SOFT = { A1: "bg-a1-soft", A2: "bg-a2-soft", B1: "bg-b1-soft" };

export default function LevelPill({ level, className = "" }) {
  if (!level) return null;
  return (
    <span className={`level-pill ${LEVEL_BG[level] || "bg-ink"} ${level === "B1" ? "level-pill-b1" : ""} ${className}`}>
      {level}
    </span>
  );
}
