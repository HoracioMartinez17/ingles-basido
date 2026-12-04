// VIEW: Barra superior + barra de pestañas inferior en móvil (patrón de app nativa).
import { useEffect, useState } from "react";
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

  useEffect(() => setMoreOpen(false), [location.pathname]);

  const inSecondary = SECONDARY.some((item) => item.path === location.pathname);
  const deskLink = ({ isActive }) =>
    `flex h-10 items-center gap-2 rounded-full px-4 text-[15px] font-semibold transition-colors ${
      isActive ? "bg-ink text-ground" : "text-muted hover:bg-sunken hover:text-ink"
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-ground/90 backdrop-blur pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-16 max-w-5xl items-center gap-4 px-4 sm:px-6">
          <Link to="/" aria-label="Ruta B1, inicio">
            <Logo />
          </Link>
          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Principal">
            {[...PRIMARY, ...SECONDARY].map((item) => (
              <NavLink key={item.path} to={item.path} end className={deskLink}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <nav className="ml-auto hidden items-center gap-1 md:flex lg:hidden" aria-label="Principal">
            {PRIMARY.map((item) => (
              <NavLink key={item.path} to={item.path} end className={deskLink}>
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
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
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-label="Más herramientas">
          <button
            type="button"
            aria-label="Cerrar"
            className="absolute inset-0 bg-black/40"
            onClick={() => setMoreOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-surface px-4 pb-[calc(env(safe-area-inset-bottom)+96px)] pt-3 shadow-lift md:inset-x-auto md:right-6 md:top-20 md:bottom-auto md:w-80 md:rounded-xl2 md:pb-3">
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-line md:hidden" />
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
              onClick={() => setMoreOpen((v) => !v)}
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
