// VIEW: Barra superior + barra de pestañas inferior en móvil (patrón de app nativa).
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./ui/Icon";
import Logo from "./ui/Logo";

const THEME_STORAGE_KEY = "english-waiter-theme";

const PRIMARY = [
  { path: "/", icon: "today", label: "Hoy" },
  { path: "/ruta", icon: "route", label: "Mi ruta" },
  { path: "/hablar", icon: "speak", label: "Hablar" },
  { path: "/study", icon: "cards", label: "Repasar" },
];

const SECONDARY = [
  { path: "/canciones", icon: "music", label: "Canciones", text: "Aprende con la música que te gusta" },
  { path: "/phrases", icon: "book", label: "Frases", text: "Catálogo de frases con audio" },
  { path: "/conversation-course", icon: "chat", label: "Conversación", text: "Piezas para no bloquearte" },
  { path: "/tricks", icon: "bulb", label: "Trucos", text: "Patrones de gramática" },
  { path: "/exam", icon: "target", label: "Examen", text: "Ponte a prueba" },
  { path: "/favorites", icon: "star", label: "Favoritos", text: "Tus frases guardadas" },
];

function useTheme() {
  const [dark, setDark] = useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("dark"),
  );
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  const toggle = () =>
    setDark((prev) => {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, prev ? "light" : "dark");
      } catch {
        // sin almacenamiento: el tema dura solo esta visita
      }
      return !prev;
    });
  return [dark, toggle];
}

export default function Navigation() {
  const location = useLocation();
  const [dark, toggleTheme] = useTheme();
  const [moreOpen, setMoreOpen] = useState(false);

  const sheetRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => setMoreOpen(false), [location.pathname]);

  // Hoja "Más" como diálogo modal: foco dentro, Tab contenido, Escape cierra y el foco vuelve al botón
  useEffect(() => {
    if (!moreOpen) return undefined;
    const sheet = sheetRef.current;
    const focusables = () => Array.from(sheet?.querySelectorAll("a[href], button:not([disabled])") || []);
    focusables()[0]?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const trigger = triggerRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [moreOpen]);

  const inSecondary = SECONDARY.some(
    (item) => location.pathname === item.path || location.pathname.startsWith(`${item.path}/`),
  );
  const deskLink = ({ isActive }) =>
    `flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[15px] font-semibold transition-colors ${
      isActive ? "bg-ink text-ground" : "text-muted hover:bg-sunken hover:text-ink"
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-ground/90 backdrop-blur pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-16 max-w-5xl xl:max-w-6xl items-center gap-4 px-4 sm:px-6">
          <Link to="/" aria-label="Ruta B1, inicio">
            <Logo />
          </Link>
          <nav className="ml-auto hidden items-center gap-1 xl:flex" aria-label="Principal">
            {[...PRIMARY, ...SECONDARY].map((item) => (
              <NavLink key={item.path} to={item.path} end={item.path === "/"} className={deskLink}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <nav className="ml-auto hidden items-center gap-1 md:flex xl:hidden" aria-label="Principal">
            {PRIMARY.map((item) => (
              <NavLink key={item.path} to={item.path} end={item.path === "/"} className={deskLink}>
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setMoreOpen((v) => !v);
              }}
              aria-haspopup="dialog"
              aria-expanded={moreOpen}
              className={deskLink({ isActive: inSecondary || moreOpen })}
            >
              Más
            </button>
          </nav>
          <button
            type="button"
            onClick={toggleTheme}
            className="ml-auto flex h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-sunken hover:text-ink md:ml-0"
            aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          >
            <Icon name={dark ? "sun" : "moon"} />
          </button>
        </div>
      </header>

      {/* Hoja "Más" (móvil y tablet) */}
      {moreOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div className="absolute inset-0 bg-black/40" aria-hidden="true" onClick={() => setMoreOpen(false)} />
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Más herramientas"
            className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-surface px-4 pb-[calc(env(safe-area-inset-bottom)+96px)] pt-3 shadow-lift md:inset-x-auto md:right-6 md:top-20 md:bottom-auto md:w-80 md:rounded-xl2 md:pb-3"
          >
            <div className="mb-2 flex items-center justify-between">
              <p className="px-3 font-bold">Más herramientas</p>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full text-muted hover:bg-sunken"
                aria-label="Cerrar"
              >
                <Icon name="close" size={20} />
              </button>
            </div>
            <ul className="grid gap-1">
              {SECONDARY.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="flex items-center gap-4 rounded-2xl p-3 hover:bg-sunken"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sunken text-ink">
                      <Icon name={item.icon} />
                    </span>
                    <span>
                      <span className="block font-bold text-ink">{item.label}</span>
                      <span className="block text-sm text-muted">{item.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Barra de pestañas inferior (móvil) */}
      <nav
        className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-ground/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
        aria-label="Pestañas"
      >
        <ul className="mx-auto grid max-w-md grid-cols-5">
          {PRIMARY.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end
                className={({ isActive }) =>
                  `flex h-16 flex-col items-center justify-center gap-1 text-[12px] font-semibold ${
                    isActive ? "text-ink" : "text-muted"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`flex h-8 w-14 items-center justify-center rounded-full transition-colors ${
                        isActive ? "bg-ink text-ground" : ""
                      }`}
                    >
                      <Icon name={item.icon} size={20} />
                    </span>
                    {item.label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setMoreOpen((v) => !v);
              }}
              aria-haspopup="dialog"
              aria-expanded={moreOpen}
              className={`flex h-16 w-full flex-col items-center justify-center gap-1 text-[12px] font-semibold ${
                inSecondary || moreOpen ? "text-ink" : "text-muted"
              }`}
            >
              <span
                className={`flex h-8 w-14 items-center justify-center rounded-full ${
                  inSecondary || moreOpen ? "bg-ink text-ground" : ""
                }`}
              >
                <Icon name={moreOpen ? "close" : "more"} size={20} strokeWidth={moreOpen ? 2 : 3} />
              </span>
              Más
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
