// VIEW: Paso 3. Completa los huecos mientras suena (como un karaoke al revés).
// Niveles por porcentaje de palabras ocultas. Con la letra sincronizada, el vídeo se para al
// final de cada línea hasta que la completes. Las expresiones que falles vuelven al repaso.
import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "../ui/Icon";
import { StepDone } from "./common";
import { useProgress } from "../../context/ProgressContext";
import {
  GAP_LEVELS,
  activeLineIndex,
  buildGaps,
  lineEnd,
  normalizeWord,
  tokenize,
} from "../../lib/songStore";

const LEVEL_KEY = "ingles-basido-song-gap-level";

function GapInput({ answer, state, onChange, onMiss, inputRef }) {
  const [wrong, setWrong] = useState(false);
  if (state?.status) {
    return (
      <span
        className={`rounded-md px-1 font-bold ${state.status === "ok" ? "bg-ok-soft text-ok" : "bg-bad-soft text-bad"}`}
        title={state.status === "revealed" ? "Revelada" : undefined}
      >
        {answer}
      </span>
    );
  }
  return (
    <input
      ref={inputRef}
      value={state?.value || ""}
      onChange={(e) => {
        setWrong(false);
        onChange(e.target.value);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          setWrong(true);
          onMiss();
        }
      }}
      autoCapitalize="off"
      autoCorrect="off"
      spellCheck={false}
      aria-label={`Palabra de ${answer.length} letras`}
      style={{ width: `${Math.max(3, answer.length) + 1.5}ch` }}
      className={`mx-0.5 rounded-md border-b-2 bg-sunken px-1 text-center font-semibold text-ink focus:border-brand focus:outline-none ${
        wrong ? "border-bad" : "border-ink/30"
      }`}
    />
  );
}

export default function GapsStep({ song, complete, yt, setTick, synced, onNext }) {
  const progress = useProgress();
  const [levelId, setLevelId] = useState(() => {
    try {
      return window.localStorage.getItem(LEVEL_KEY) || "easy";
    } catch {
      return "easy";
    }
  });
  const [round, setRound] = useState(0);
  const [answers, setAnswers] = useState({});
  const [autoPause, setAutoPause] = useState(true);
  const [waiting, setWaiting] = useState(null);
  const [recorded, setRecorded] = useState(false);
  const pausedOnce = useRef(new Set());
  const inputs = useRef({});

  const level = GAP_LEVELS.find((l) => l.id === levelId) || GAP_LEVELS[0];
  const focusWords = useMemo(
    () => (song.expressions || []).flatMap((e) => e.english.split(/\s+/)),
    [song.expressions],
  );
  const gaps = useMemo(
    () => buildGaps(song.lines, { share: level.share, round: round * 7 + GAP_LEVELS.indexOf(level), focusWords }),
    [song.lines, level, round, focusWords],
  );
  const lines = useMemo(() => song.lines.map((l) => tokenize(l.en)), [song.lines]);

  const keys = useMemo(() => [...gaps].sort((a, b) => {
    const [la, ta] = a.split(":").map(Number);
    const [lb, tb] = b.split(":").map(Number);
    return la - lb || ta - tb;
  }), [gaps]);
  const answerOf = (key) => {
    const [li, ti] = key.split(":").map(Number);
    return lines[li]?.[ti]?.text || "";
  };
  const resolved = keys.filter((k) => answers[k]?.status);
  const correct = keys.filter((k) => answers[k]?.status === "ok" && !answers[k]?.misses);
  const finished = keys.length > 0 && resolved.length === keys.length;
  const pct = keys.length ? Math.round((correct.length / keys.length) * 100) : 0;

  const lineOpen = (li) => keys.some((k) => k.startsWith(`${li}:`) && !answers[k]?.status);

  const reset = (nextRound = round + 1) => {
    setAnswers({});
    setWaiting(null);
    setRecorded(false);
    pausedOnce.current = new Set();
    setRound(nextRound);
  };

  const focusNext = (fromKey) => {
    const start = keys.indexOf(fromKey);
    const next = [...keys.slice(start + 1), ...keys.slice(0, start)].find((k) => k !== fromKey && !answers[k]?.status);
    if (next) setTimeout(() => inputs.current[next]?.focus(), 0);
  };

  const setValue = (key, value) => {
    const ok = normalizeWord(value) === normalizeWord(answerOf(key));
    setAnswers((a) => ({ ...a, [key]: { ...a[key], value, status: ok ? "ok" : null } }));
    if (ok) focusNext(key);
  };
  const miss = (key) => setAnswers((a) => ({ ...a, [key]: { ...a[key], misses: (a[key]?.misses || 0) + 1 } }));
  const reveal = (key) => {
    if (!key) return;
    setAnswers((a) => ({ ...a, [key]: { ...a[key], status: "revealed", misses: (a[key]?.misses || 0) + 1 } }));
    focusNext(key);
  };

  // Pausa automática: al terminar una línea con huecos, el vídeo espera a que la completes
  useEffect(() => {
    if (!synced || !autoPause) {
      setTick(null);
      return undefined;
    }
    setTick((time) => {
      const idx = activeLineIndex(song.lines, time);
      // La línea que suena (un pelín antes de que acabe) o la anterior si el reloj saltó
      for (const li of [idx, idx - 1]) {
        if (li < 0 || pausedOnce.current.has(li) || !lineOpen(li)) continue;
        const end = lineEnd(song.lines, li);
        if (end == null || time < end - 0.2) continue;
        pausedOnce.current.add(li);
        yt.controls.pause();
        setWaiting(li);
        const first = keys.find((k) => k.startsWith(`${li}:`) && !answers[k]?.status);
        if (first) setTimeout(() => inputs.current[first]?.focus(), 0);
        break;
      }
    });
    return () => setTick(null);
  });

  // Línea completada: sigue la música
  useEffect(() => {
    if (waiting != null && !lineOpen(waiting)) {
      setWaiting(null);
      yt.controls.play();
    }
  }); // eslint-disable-line react-hooks/exhaustive-deps

  // Al terminar: resultado del día y las expresiones con huecos fallados vuelven al repaso
  useEffect(() => {
    if (!finished || recorded) return;
    setRecorded(true);
    complete("gaps", { score: pct });
    (song.expressions || []).forEach((e) => {
      const words = new Set(e.english.split(/\s+/).map(normalizeWord));
      const touched = keys.filter((k) => {
        const li = Number(k.split(":")[0]);
        return words.has(normalizeWord(answerOf(k))) && song.lines[li].en.toLowerCase().includes(e.english.toLowerCase());
      });
      if (!touched.length) return;
      const ok = touched.every((k) => answers[k]?.status === "ok" && !answers[k]?.misses);
      progress.recordAnswer(e.id, {
        isCorrect: ok,
        source: "song-gaps",
        given: ok ? null : touched.map((k) => answers[k]?.value || "?").join(" "),
        expected: e.english,
      });
    });
  }); // eslint-disable-line react-hooks/exhaustive-deps

  const firstOpen = keys.find((k) => !answers[k]?.status && (waiting == null || k.startsWith(`${waiting}:`)));

  return (
    <div>
      <p className="text-[17px]">
        Dale a reproducir y escribe las palabras que faltan. Pulsa <kbd className="rounded bg-sunken px-1.5 text-[14px]">Intro</kbd> si
        no estás seguro: cuenta como fallo pero puedes seguir intentándolo.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Nivel">
        {GAP_LEVELS.map((l) => (
          <button
            key={l.id}
            type="button"
            className={`chip ${l.id === levelId ? "chip-on" : ""}`}
            aria-pressed={l.id === levelId}
            onClick={() => {
              setLevelId(l.id);
              try {
                window.localStorage.setItem(LEVEL_KEY, l.id);
              } catch {
                // sin almacenamiento
              }
              reset(0);
            }}
          >
            {l.label} <span className="opacity-70">{Math.round(l.share * 100)}%</span>
          </button>
        ))}
      </div>
      {synced ? (
        <label className="mt-3 flex items-center gap-3 text-[15px]">
          <input type="checkbox" className="h-5 w-5 accent-brand" checked={autoPause} onChange={(e) => setAutoPause(e.target.checked)} />
          Parar la música al final de cada línea hasta que la completes
        </label>
      ) : (
        song.youtubeId && (
          <p className="mt-3 text-[14px] text-muted">
            Consejo: con «Sincronizar letra» la música se para sola en cada línea con huecos.
          </p>
        )
      )}

      <div className="sticky top-16 z-10 -mx-1 mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-surface/95 px-1 py-2 backdrop-blur">
        <span className="font-bold tabular-nums">
          {resolved.length}/{keys.length}
        </span>
        <span className="text-[14px] text-muted">palabras</span>
        {waiting != null && synced && (
          <button type="button" className="chip" onClick={() => {
              pausedOnce.current.delete(waiting);
              yt.controls.seek(song.lines[waiting].t);
            }}>
            <Icon name="refresh" size={16} /> Repetir línea
          </button>
        )}
        <button type="button" className="chip" onClick={() => reveal(firstOpen)} disabled={!firstOpen}>
          <Icon name="eye" size={16} /> Revelar una
        </button>
        <button type="button" className="chip ml-auto" onClick={() => reset()}>
          Otros huecos
        </button>
      </div>

      <ol className="mt-2 grid gap-1.5 text-[18px] leading-[2.1]">
        {lines.map((tokens, li) => (
          <li
            key={li}
            className={`rounded-xl px-2 ${song.lines[li].stanza || song.lines[li].section ? "mt-3" : ""} ${waiting === li ? "bg-brand-soft" : ""}`}
          >
            {tokens.map((token, ti) => {
              const key = `${li}:${ti}`;
              if (!gaps.has(key)) return <span key={ti}>{token.text}</span>;
              return (
                <GapInput
                  key={`${round}-${levelId}-${ti}`}
                  answer={token.text}
                  state={answers[key]}
                  onChange={(v) => setValue(key, v)}
                  onMiss={() => miss(key)}
                  inputRef={(el) => {
                    inputs.current[key] = el;
                  }}
                />
              );
            })}
          </li>
        ))}
      </ol>

      {finished && (
        <div className="mt-6 rounded-2xl bg-sunken p-5">
          <p className="text-[22px] font-extrabold">{pct}% a la primera</p>
          <p className="mt-1 text-muted">
            {pct >= 90
              ? "¡Muy bien! Prueba el siguiente nivel."
              : pct >= 60
                ? "Bien. Repite este nivel otro día y verás cómo sube."
                : "Normal al principio: vuelve a la letra, escucha otra vez y repite mañana."}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn-quiet" onClick={() => reset()}>
              <Icon name="refresh" size={20} /> Otra ronda
            </button>
            <StepDone onClick={onNext}>A cantar</StepDone>
          </div>
        </div>
      )}
    </div>
  );
}
