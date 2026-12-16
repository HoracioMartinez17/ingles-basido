// SCREEN: Practicar una canción con el método en 5 pasos.
// Escuchar sin letra → letra en inglés (traducción por línea solo si la pides) → huecos
// mientras suena → cantar una línea en bucle → expresiones propias que pasan al repaso.
import { useCallback, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navigation from "../components/Navigation";
import Icon from "../components/ui/Icon";
import SongForm from "../components/songs/SongForm";
import SongPlayer from "../components/songs/SongPlayer";
import LyricsStep from "../components/songs/LyricsStep";
import GapsStep from "../components/songs/GapsStep";
import SingStep from "../components/songs/SingStep";
import ExpressionsStep from "../components/songs/ExpressionsStep";
import SyncPanel from "../components/songs/SyncPanel";
import { useLocalAi } from "../hooks/useLocalAi";
import { useYouTube } from "../lib/youtube";
import {
  METHOD_STEPS,
  deleteSong,
  getSong,
  isSynced,
  markStep,
  practiceDays,
  saveSong,
  todayKey,
} from "../lib/songStore";

const BIG_VIDEO_KEY = "ingles-basido-song-big-video";

function DayDots({ song }) {
  const days = new Set(practiceDays(song));
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { key: todayKey(d), label: d.toLocaleDateString("es-ES", { weekday: "narrow" }) };
  });
  return (
    <div className="flex items-center gap-1.5" aria-label={`Practicada ${days.size} días`}>
      {last7.map((d) => (
        <span key={d.key} className="grid justify-items-center gap-0.5">
          <span className={`h-3 w-3 rounded-full ${days.has(d.key) ? "bg-a1" : "bg-line"}`} aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase text-muted">{d.label}</span>
        </span>
      ))}
    </div>
  );
}

function ListenStep({ song, onDone, done, hasVideo }) {
  const key = todayKey();
  const [notes, setNotes] = useState(song.days?.[key]?.listenNotes || "");
  return (
    <div className="grid gap-4">
      <p className="text-[17px]">
        Escúchala entera <strong>sin leer la letra</strong>. No pasa nada si entiendes poco: el oído se entrena
        así. {hasVideo ? "Si el vídeo muestra la letra, aparta la vista." : "Pon la canción donde la tengas."}
      </p>
      <label className="grid gap-1">
        <span className="label">¿Qué palabras o idea has pillado? (opcional)</span>
        <textarea
          className="input min-h-[96px]"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="winner, all, loser… habla de alguien que lo ha perdido todo"
        />
      </label>
      <p className="text-[14px] text-muted">
        Mañana vuelve a escucharla antes de leer nada y compara: verás cuánto más entiendes.
      </p>
      <button type="button" className="btn-ink justify-self-start" onClick={() => onDone(notes)}>
        <Icon name="check" size={20} /> {done ? "Escuchada de nuevo" : "Ya la he escuchado"}
      </button>
    </div>
  );
}

export default function SongPractice() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [song, setSongState] = useState(() => getSong(id));
  const [step, setStep] = useState(() => {
    const today = getSong(id)?.days?.[todayKey()] || {};
    return METHOD_STEPS.find((s) => !today[s.id])?.id || "lyrics";
  });
  const [editing, setEditing] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  // Vídeo grande: ocupa todo el ancho encima de los pasos
  const [bigVideo, setBigVideo] = useState(() => {
    try {
      return window.localStorage.getItem(BIG_VIDEO_KEY) === "1";
    } catch {
      return false;
    }
  });
  const toggleBigVideo = () =>
    setBigVideo((v) => {
      try {
        window.localStorage.setItem(BIG_VIDEO_KEY, v ? "0" : "1");
      } catch {
        // sin almacenamiento
      }
      return !v;
    });
  const ai = useLocalAi();

  // Cada paso puede engancharse al reloj del vídeo (bucles, pausas automáticas, sincronizar)
  const tickRef = useRef(null);
  const setTick = useCallback((fn) => {
    tickRef.current = fn;
  }, []);
  // Mientras se sincroniza, los pasos no pausan ni saltan el vídeo
  const syncingRef = useRef(false);
  syncingRef.current = syncing;
  const yt = useYouTube(song?.youtubeId, { onTick: (t) => !syncingRef.current && tickRef.current?.(t) });
  const [saveError, setSaveError] = useState(false);

  const update = useCallback((updater) => {
    setSongState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      setSaveError(!saveSong(next));
      return next;
    });
  }, []);

  const complete = useCallback((stepId, value = true) => update((s) => markStep(s, stepId, value)), [update]);

  const today = song?.days?.[todayKey()] || {};
  const synced = useMemo(() => (song ? isSynced(song) : false), [song]);

  if (!song) {
    return (
      <div>
        <Navigation />
        <main className="page">
          <h1 className="page-title">Canción no encontrada</h1>
          <p className="page-lead">Puede que la borraras o que la guardaras en otro navegador.</p>
          <Link to="/canciones" className="btn-quiet mt-6">
            <Icon name="arrowLeft" size={20} /> Tus canciones
          </Link>
        </main>
      </div>
    );
  }

  const days = practiceDays(song);
  const dayNumber = today && Object.keys(today).length ? days.length : days.length + 1;
  const shared = { song, update, complete, yt, setTick, ai, synced };

  return (
    <div>
      <Navigation />
      <main className="page xl:max-w-7xl">
        <Link to="/canciones" className="link inline-flex items-center gap-1 text-[15px]">
          <Icon name="arrowLeft" size={18} /> Tus canciones
        </Link>
        <header className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-semibold text-muted">
              Día {dayNumber} con esta canción{dayNumber < 3 ? " · repítela 3 a 5 días" : ""}
            </p>
            <h1 className="page-title mt-1">{song.title}</h1>
            {song.artist && <p className="page-lead mt-1">{song.artist}</p>}
          </div>
          <DayDots song={song} />
        </header>

        {saveError && (
          <p className="mt-4 rounded-xl bg-bad-soft px-4 py-3 font-semibold text-bad" role="alert">
            No se pudo guardar: el almacenamiento del navegador está lleno o bloqueado. Lo último que has hecho se
            perderá al salir.
          </p>
        )}

        <div
          className={`mt-6 grid gap-6 lg:items-start ${
            bigVideo ? "" : "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
          }`}
        >
          <aside className={`grid gap-4 ${bigVideo ? "mx-auto w-full max-w-5xl" : "lg:sticky lg:top-24"}`}>
            <SongPlayer
              song={song}
              yt={yt}
              synced={synced}
              big={bigVideo}
              onToggleSize={toggleBigVideo}
              onSync={() => setSyncing(true)}
              onEdit={() => setEditing(true)}
            />
            {syncing && song.youtubeId && !editing && <SyncPanel {...shared} onClose={() => setSyncing(false)} />}
          </aside>

          {editing ? (
            <SongForm
              song={song}
              onSave={(next) => {
                // Si no se puede guardar, el formulario sigue abierto con lo escrito
                if (!saveSong(next)) {
                  setSaveError(true);
                  return;
                }
                setSaveError(false);
                setSongState(next);
                setEditing(false);
              }}
              onCancel={() => setEditing(false)}
            />
          ) : (
            <div>
              <nav aria-label="Pasos del método" className="-mx-4 overflow-x-auto px-4 pb-1">
                <ol className="flex gap-2 lg:flex-wrap">
                  {METHOD_STEPS.map((s, i) => (
                    <li key={s.id} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => setStep(s.id)}
                        aria-current={step === s.id ? "step" : undefined}
                        className={`chip whitespace-nowrap ${step === s.id ? "chip-on" : ""}`}
                      >
                        {today[s.id] ? (
                          <Icon name="check" size={16} strokeWidth={3} className={step === s.id ? "" : "text-ok"} />
                        ) : (
                          <span className="text-[13px] opacity-70">{i + 1}</span>
                        )}
                        {s.title}
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>

              <section className="card mt-4 p-5 sm:p-6">
                {step === "listen" && (
                  <ListenStep
                    song={song}
                    done={Boolean(today.listen)}
                    hasVideo={Boolean(song.youtubeId)}
                    onDone={(notes) => {
                      update((s) => markStep(markStep(s, "listen"), "listenNotes", notes));
                      setStep("lyrics");
                    }}
                  />
                )}
                {step === "lyrics" && <LyricsStep {...shared} onNext={() => setStep("gaps")} />}
                {step === "gaps" && <GapsStep {...shared} onNext={() => setStep("sing")} />}
                {step === "sing" && <SingStep {...shared} onNext={() => setStep("write")} />}
                {step === "write" && <ExpressionsStep {...shared} />}
              </section>
            </div>
          )}
        </div>

        {!editing && (
          <div className="mt-10 flex flex-wrap gap-3 border-t border-line pt-6">
              <button type="button" className="btn-quiet" onClick={() => setEditing(true)}>
                <Icon name="pencil" size={20} /> Editar letra o enlace
              </button>
              {confirmDelete ? (
                <span className="flex flex-wrap items-center gap-3">
                  <span className="font-semibold">¿Borrar la canción? Sus expresiones dejarán de salir en tus repasos.</span>
                  <button
                    type="button"
                    className="btn bg-bad text-white hover:bg-bad/85"
                    onClick={() => {
                      deleteSong(song.id);
                      navigate("/canciones");
                    }}
                  >
                    Borrar
                  </button>
                  <button type="button" className="btn-quiet" onClick={() => setConfirmDelete(false)}>
                    No
                  </button>
                </span>
              ) : (
                <button type="button" className="btn-quiet" onClick={() => setConfirmDelete(true)}>
                  <Icon name="trash" size={20} /> Borrar canción
                </button>
              )}
            </div>
        )}
      </main>
    </div>
  );
}
