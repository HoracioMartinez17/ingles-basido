// VIEW: Paso 2. Letra solo en inglés que sigue al vídeo; la traducción aparece línea a línea
// solo cuando la pides (la tuya, o la de la IA local). Desde cualquier línea guardas una expresión.
import { useEffect, useRef, useState } from "react";
import Icon from "../ui/Icon";
import { AddExpressionForm, AiStatus, SpeakText, StepDone } from "./common";
import { activeLineIndex, splitByExpressions } from "../../lib/songStore";
import { TRANSLATE_SCHEMA, translateMessages } from "../../lib/songPrompts";

export function LineText({ text, expressions }) {
  return splitByExpressions(text, expressions).map((part, i) =>
    part.expression ? (
      <mark key={i} className="rounded bg-a2-soft px-0.5 text-ink underline decoration-a2 decoration-2 underline-offset-4" title={part.expression.spanish}>
        {part.text}
      </mark>
    ) : (
      <span key={i}>{part.text}</span>
    ),
  );
}

export function GrammarNote({ note }) {
  return (
    <p className="mt-2 rounded-xl bg-warn-soft px-3 py-2 text-[14px] text-ink">
      <strong className="text-warn">Gramática de canción:</strong> canta «{note.song}», pero lo normal es «
      <strong>{note.standard}</strong>». {note.explanation}
    </p>
  );
}

export default function LyricsStep({ song, update, complete, yt, ai, synced, onNext }) {
  const [open, setOpen] = useState({}); // líneas con la traducción visible
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(null);
  const listRef = useRef(null);
  const active = synced && yt.playing ? activeLineIndex(song.lines, yt.time) : -1;

  // La línea que suena se mantiene a la vista dentro de la caja de la letra
  useEffect(() => {
    if (active < 0 || !listRef.current) return;
    const box = listRef.current;
    const el = box.querySelector(`[data-line="${active}"]`);
    if (!el) return;
    const top = el.offsetTop - box.offsetTop;
    if (top < box.scrollTop + 40 || top > box.scrollTop + box.clientHeight - 80) {
      box.scrollTo({ top: Math.max(0, top - box.clientHeight / 3), behavior: "smooth" });
    }
  }, [active]);

  const translate = async (i) => {
    setOpen((o) => ({ ...o, [i]: !o[i] }));
    if (open[i] || song.lines[i].es || !ai.ready) return;
    setLoading(i);
    setError(null);
    try {
      const raw = await ai.ask(translateMessages(song, i), TRANSLATE_SCHEMA);
      const es = String(raw?.es || "").trim();
      const note = String(raw?.note || "").trim();
      if (es) update((s) => ({ ...s, lines: s.lines.map((l, j) => (j === i ? { ...l, es, note: note || undefined } : l)) }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(null);
    }
  };

  const grammarByLine = new Map((song.grammar || []).filter((g) => g.line != null).map((g) => [g.line, g]));

  return (
    <div>
      <p className="text-[17px]">
        Léela mientras suena. Intenta entender sin traducir; si una línea se te resiste, pulsa{" "}
        <span className="inline-flex translate-y-1"><Icon name="translate" size={18} /></span> para verla en español.
      </p>
      <div className="mt-2">
        <AiStatus ai={ai} offline="Verás solo las traducciones que hayas pegado." />
      </div>
      {error && <p className="mt-2 text-[14px] font-semibold text-bad">{error}</p>}

      <ol ref={listRef} className="relative mt-4 max-h-[65vh] overflow-y-auto rounded-2xl border border-line">
        {song.lines.map((line, i) => (
          <li
            key={i}
            data-line={i}
            className={`border-line px-3 py-2 sm:px-4 ${i > 0 && (line.stanza || line.section) ? "mt-3 border-t pt-4" : ""} ${i === 0 ? "pt-3" : ""} ${
              i === active ? "bg-brand-soft" : ""
            }`}
          >
            {line.section && <p className="mb-1 text-[12px] font-bold uppercase tracking-wide text-muted">{line.section}</p>}
            <div className="flex items-start gap-2">
              <button
                type="button"
                className={`flex-1 text-left text-[18px] leading-snug ${i === active ? "font-bold" : ""} ${line.t == null ? "cursor-default" : ""}`}
                onClick={() => line.t != null && yt.controls.seek(line.t)}
                aria-label={line.t != null ? `Escuchar desde: ${line.en}` : undefined}
              >
                <LineText text={line.en} expressions={song.expressions} />
              </button>
              <button
                type="button"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${open[i] ? "bg-ink text-ground" : "bg-sunken text-ink hover:bg-line"}`}
                onClick={() => translate(i)}
                aria-expanded={Boolean(open[i])}
                aria-label="Ver en español"
              >
                <Icon name="translate" size={17} />
              </button>
              <button
                type="button"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sunken text-ink hover:bg-line"
                onClick={() => setAdding(adding === i ? null : i)}
                aria-label="Guardar una expresión de esta línea"
                title="Guardar expresión"
              >
                <Icon name="plus" size={17} />
              </button>
            </div>
            {open[i] && (
              <div className="mt-1 text-[15px] text-muted">
                {loading === i ? (
                  "Traduciendo…"
                ) : line.es ? (
                  <>
                    <p>{line.es}</p>
                    {line.note && <p className="mt-1 text-[14px]">{line.note}</p>}
                  </>
                ) : (
                  "Sin traducción. Pégala en «Editar letra» o enciende la IA local."
                )}
              </div>
            )}
            {grammarByLine.has(i) && <GrammarNote note={grammarByLine.get(i)} />}
            {adding === i && (
              <AddExpressionForm song={song} update={update} lineIndex={i} onDone={() => setAdding(null)} />
            )}
          </li>
        ))}
      </ol>

      {!song.youtubeId && (
        <div className="mt-3 flex items-center gap-2 text-[14px] text-muted">
          <SpeakText text={song.lines.slice(0, 4).map((l) => l.en).join(". ")} voice={ai.voice} label="Leer el principio en voz alta" />
          Sin vídeo, la voz del tutor puede leerte las líneas (sin música).
        </div>
      )}

      <div className="mt-5">
        <StepDone
          onClick={() => {
            complete("lyrics");
            onNext();
          }}
        >
          Entendida: a los huecos
        </StepDone>
      </div>
    </div>
  );
}
