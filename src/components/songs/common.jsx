// VIEW: Piezas compartidas por los pasos de "Aprender con canciones".
import { useId, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../ui/Icon";
import { usePlayingToken } from "../SpeakButton";
import { LEARNER_VOICE } from "../../lib/audio";
import { cancelSpeech, speakReply } from "../../lib/tutor";
import { makeExpression, withExpressions } from "../../lib/songStore";
import { useProgress } from "../../context/ProgressContext";

// Lee un texto con Kokoro (servidor local) o con la voz del navegador
export function SpeakText({ text, voice, label }) {
  const token = useId();
  const playing = usePlayingToken() === token;
  if (!text) return null;
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        if (playing) cancelSpeech();
        else speakReply(text, { base: voice?.base, tts: voice?.tts, voice: LEARNER_VOICE, token });
      }}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sunken text-ink hover:bg-line"
      aria-label={playing ? "Parar" : label || `Escuchar: ${text}`}
    >
      <Icon name={playing ? "pause" : "play"} size={15} filled={!playing} strokeWidth={playing ? 3 : 2} />
    </button>
  );
}

// Estado de la IA local en una línea, con enlace a cómo encenderla
export function AiStatus({ ai, offline }) {
  if (ai.status.mode === "checking") return <p className="text-[14px] text-muted">Buscando tu IA local…</p>;
  if (ai.ready)
    return (
      <p className="flex items-center gap-2 text-[14px] text-muted">
        <span className="h-2.5 w-2.5 rounded-full bg-ok" aria-hidden="true" /> IA local: {ai.model}
      </p>
    );
  return (
    <p className="text-[14px] text-muted">
      <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-line align-middle" aria-hidden="true" />
      IA local apagada. {offline}{" "}
      <button type="button" className="link" onClick={ai.check}>
        Comprobar
      </button>{" "}
      · <Link to="/hablar" className="link">Cómo encenderla</Link>
    </p>
  );
}

// Guardar una expresión de la canción a mano (sin IA)
export function AddExpressionForm({ song, update, lineIndex, initial = "", onDone }) {
  const progress = useProgress();
  const line = lineIndex != null ? song.lines[lineIndex] : null;
  const [english, setEnglish] = useState(initial || line?.en || "");
  const [spanish, setSpanish] = useState(line?.es && !initial ? line.es : "");
  const [note, setNote] = useState("");

  const save = (event) => {
    event.preventDefault();
    if (!english.trim() || !spanish.trim()) return;
    const expression = makeExpression({ english, spanish, note, line: lineIndex });
    update((s) => withExpressions(s, [expression]));
    progress.addToReview(expression.id);
    onDone?.(expression);
  };

  return (
    <form onSubmit={save} className="mt-3 grid gap-3 rounded-2xl bg-sunken p-4">
      <p className="text-[14px] text-muted">Recorta la línea hasta quedarte solo con la expresión útil (2 a 6 palabras).</p>
      <label className="grid gap-1">
        <span className="label">Expresión en inglés</span>
        <input className="input" value={english} onChange={(e) => setEnglish(e.target.value)} />
      </label>
      <label className="grid gap-1">
        <span className="label">Qué significa</span>
        <input className="input" value={spanish} onChange={(e) => setSpanish(e.target.value)} placeholder="En español" />
      </label>
      <label className="grid gap-1">
        <span className="label">Nota (opcional)</span>
        <input className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Cuándo la usarías" />
      </label>
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="btn-ink" disabled={!english.trim() || !spanish.trim()}>
          <Icon name="plus" size={20} /> Guardar en mis repasos
        </button>
        <button type="button" className="btn-quiet" onClick={() => onDone?.(null)}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

// Botón de "paso hecho" al final de cada paso
export function StepDone({ done, onClick, children }) {
  return (
    <button type="button" className="btn-ink" onClick={onClick}>
      <Icon name={done ? "check" : "arrowRight"} size={20} /> {children}
    </button>
  );
}
