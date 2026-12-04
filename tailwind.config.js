/** @type {import('tailwindcss').Config} */
// Identidad "Ruta B1": el aprendizaje como una línea de metro A1 → A2 → B1.
// Los colores salen de variables CSS (src/index.css) para que el modo oscuro
// sea el mismo diseño de noche sin duplicar clases dark: en cada componente.
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Figtree", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      colors: {
        ground: v("ground"),
        surface: v("surface"),
        sunken: v("sunken"),
        line: v("line"),
        ink: v("ink"),
        muted: v("muted"),
        brand: { DEFAULT: v("brand"), soft: v("brand-soft"), ink: v("brand-ink") },
        a1: { DEFAULT: v("a1"), soft: v("a1-soft") },
        a2: { DEFAULT: v("a2"), soft: v("a2-soft") },
        b1: { DEFAULT: v("b1"), soft: v("b1-soft") },
        ok: { DEFAULT: v("ok"), soft: v("ok-soft") },
        warn: { DEFAULT: v("warn"), soft: v("warn-soft") },
        bad: { DEFAULT: v("bad"), soft: v("bad-soft") },
      },
      borderRadius: { xl2: "1.25rem" },
      boxShadow: {
        card: "0 1px 0 rgb(var(--c-line)), 0 1px 3px rgb(0 0 0 / 0.04)",
        lift: "0 6px 20px -8px rgb(0 0 0 / 0.18)",
      },
    },
  },
  plugins: [],
};
