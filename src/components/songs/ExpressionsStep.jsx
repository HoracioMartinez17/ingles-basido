// VIEW: Paso 5. Hazla tuya: 3–5 expresiones útiles de la canción (las saca la IA local o las
// eliges tú), avisos de gramática "de canción" y una frase propia con cada una.
// Las expresiones entran en el repaso espaciado; las frases que fallas vuelven antes.
import { useState } from "react";
import Icon from "../ui/Icon";
import { AddExpressionForm, AiStatus, SpeakText } from "./common";
import { GrammarNote } from "./LyricsStep";
import { useProgress } from "../../context/ProgressContext";
import { makeExpression, normalizeWord, withExpressions } from "../../lib/songStore";
import {
  EXPRESSIONS_SCHEMA,
  SENTENCE_SCHEMA,
  cleanExpressions,
  cleanSentence,
  expressionsMessages,
  sentenceMessages,
} from "../../lib/songPrompts";

const VERDICT = {
  ok: { label: "¡Bien dicho!", className: "bg-ok-soft text-ok" },
  almost: { label: "Casi", className: "bg-warn-soft text-warn" },
  wrong: { label: "Revísala", className: "bg-bad-soft text-bad" },
};

function containsExpression(sentence, english) {
  const said = ` ${sentence.split(/\s+/).map(normalizeWord).join(" ")} `;
  const words = english.split(/\s+/).map(normalizeWord).filter(Boolean);
  // Tolerante: vale con que estén las palabras con contenido (it/the/a pueden cambiar)
  const content = words.filter((w) => w.length > 2);
  return (content.length ? content : words).every((w) => said.includes(` ${w} `) || said.includes(` ${w}s `));
}

function Suggestions({ result, onSave, onDiscard }) {
  const [picked, setPicked] = useState(() => result.expressions.map(() => true));
  return (
    <div className="mt-4 rounded-2xl border border-line p-4">
      <p className="font-bold">La IA propone estas expresiones</p>
      <ul className="mt-3 grid gap-3">
        {result.expressions.map((e, i) => (
          <li key={i}>
            <label className="flex gap-3">
              <input
                type="checkbox"
                className="mt-1.5 h-5 w-5 shrink-0 accent-brand"
                checked={picked[i]}
                onChange={() => setPicked((p) => p.map((v, j) => (j === i ? !v : v)))}
              />
              <span>
                <span className="block text-[17px] font-bold">{e.english}</span>
                <span className="block text-muted">{e.spanish}</span>
                {e.note && <span className="block text-[14px] text-muted">{e.note}</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>
      {result.grammar.length > 0 && (
        <p className="mt-3 text-[14px] text-muted">
          También ha encontrado {result.grammar.length} {result.grammar.length === 1 ? "detalle" : "detalles"} de gramática de canción.
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="btn-ink" onClick={() => onSave(result.expressions.filter((_, i) => picked[i]))}>
          <Icon name="plus" size={20} /> Guardar en mis repasos
        </button>
        <button type="button" className="btn-quiet" onClick={onDiscard}>
          Descartar
        </button>
      </div>
    </div>
  );
}

function ExpressionCard({ expression, song, update, complete, ai }) {
  const progress = useProgress();
  const [sentence, setSentence] = useState("");
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const mastery = progress.getMastery(expression.id);

  const remember = (verdict) => {
    update((s) => ({
      ...s,
      expressions: s.expressions.map((e) =>
        e.id === expression.id
          ? { ...e, sentences: [{ text: sentence.trim(), verdict, at: Date.now() }, ...(e.sentences || [])].slice(0, 5) }
          : e,
      ),
    }));
    complete("write");
  };

  const check = async (event) => {
    event.preventDefault();
    const text = sentence.trim();
    if (!text) return;
    setError(null);
    if (!ai.ready) {
      setResult({ offline: true, contains: containsExpression(text, expression.english) });
      return;
    }
    setBusy(true);
    try {
      const raw = await ai.ask(sentenceMessages(expression, text, ai.level), SENTENCE_SCHEMA);
      const clean = cleanSentence(raw, text);
      setResult(clean);
      progress.recordAnswer(expression.id, {
        isCorrect: clean.verdict !== "wrong",
        source: "song-write",
        given: text,
        expected: clean.corrected,
      });
      remember(clean.verdict);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const selfGrade = (ok) => {
    progress.recordAnswer(expression.id, { isCorrect: ok, source: "song-write", given: sentence.trim(), expected: expression.example || expression.english });
    remember(ok ? "ok" : "almost");
    setResult((r) => ({ ...r, graded: true }));
  };

  return (
    <div className="rounded-2xl border border-line p-4">
      <div className="flex items-start gap-3">
        <SpeakText text={expression.english} voice={ai.voice} />
        <div className="flex-1">
          <p className="text-[19px] font-bold leading-snug">{expression.english}</p>
          <p className="text-muted">{expression.spanish}</p>
          {expression.note && <p className="mt-1 text-[14px] text-muted">{expression.note}</p>}
          {expression.example && (
            <p className="mt-2 flex items-center gap-2 text-[15px]">
              <span className="italic">«{expression.example}»</span>
            </p>
          )}
        </div>
        <span className="chip pointer-events-none min-h-[28px] px-2.5 text-[12px]">
          {{ new: "Nueva", learning: "Aprendiendo", reviewing: "Repasando", mastered: "Dominada" }[mastery]}
        </span>
      </div>

      <form onSubmit={check} className="mt-3 grid gap-2">
        <label className="sr-only" htmlFor={`s-${expression.id}`}>
          Tu frase con {expression.english}
        </label>
        <div className="flex gap-2">
          <input
            id={`s-${expression.id}`}
            className="input"
            value={sentence}
            onChange={(e) => {
              setSentence(e.target.value);
              setResult(null);
            }}
            placeholder="Escribe una frase tuya, de tu vida, con esta expresión"
            autoCapitalize="sentences"
          />
          <button type="submit" className="btn-primary shrink-0 px-5" disabled={!sentence.trim() || busy}>
            {busy ? "…" : "Corregir"}
          </button>
        </div>
      </form>
      {error && <p className="mt-2 text-[14px] font-semibold text-bad">{error}</p>}

      {result && !result.offline && (
        <div className="mt-3 rounded-xl bg-sunken p-3">
          <span className={`inline-block rounded-full px-3 py-0.5 text-[13px] font-extrabold ${VERDICT[result.verdict].className}`}>
            {VERDICT[result.verdict].label}
          </span>
          {result.verdict !== "ok" && <p className="mt-2 font-bold">{result.corrected}</p>}
          {result.explanation && <p className="mt-1 text-[15px]">{result.explanation}</p>}
          {result.natural && result.natural !== result.corrected && (
            <p className="mt-1 text-[15px] text-muted">Más natural: «{result.natural}»</p>
          )}
        </div>
      )}
      {result?.offline && (
        <div className="mt-3 rounded-xl bg-sunken p-3 text-[15px]">
          {result.contains ? (
            <>
              <p>
                Tu frase usa la expresión. Sin IA no puedo corregirla: compárala con el ejemplo y sé sincero.
              </p>
              {!result.graded ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  <button type="button" className="chip" onClick={() => selfGrade(true)}>
                    <Icon name="check" size={16} /> Creo que está bien
                  </button>
                  <button type="button" className="chip" onClick={() => selfGrade(false)}>
                    Tengo dudas: repasarla pronto
                  </button>
                </div>
              ) : (
                <p className="mt-2 font-semibold text-ok">Anotado.</p>
              )}
            </>
          ) : (
            <p>No veo «{expression.english}» en tu frase. Inténtalo otra vez usándola tal cual (puedes cambiar el tiempo del verbo).</p>
          )}
        </div>
      )}
      {expression.sentences?.length > 0 && !result && (
        <p className="mt-2 text-[14px] text-muted">Tu última frase: «{expression.sentences[0].text}»</p>
      )}
    </div>
  );
}

export default function ExpressionsStep({ song, update, complete, ai }) {
  const progress = useProgress();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [suggested, setSuggested] = useState(null);
  const [adding, setAdding] = useState(false);
  const expressions = song.expressions || [];

  const extract = async () => {
    setBusy(true);
    setError(null);
    try {
      const raw = await ai.ask(expressionsMessages(song, ai.level), EXPRESSIONS_SCHEMA, { temperature: 0.3 });
      const result = cleanExpressions(raw, song.lines);
      if (!result.expressions.length) throw new Error("La IA no encontró expresiones. Prueba otra vez o elige tú.");
      setSuggested(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const saveSuggested = (list) => {
    const items = list.map((e) => makeExpression(e));
    update((s) => ({ ...withExpressions(s, items), grammar: suggested.grammar }));
    items.forEach((e) => progress.addToReview(e.id));
    setSuggested(null);
  };

  const remove = (id) => update((s) => ({ ...s, expressions: s.expressions.filter((e) => e.id !== id) }));

  return (
    <div>
      <p className="text-[17px]">
        Quédate con 3 a 5 expresiones que te sirvan fuera de la canción y escribe una frase tuya con cada una.
        Pasan a tus repasos de «Hoy».
      </p>
      <div className="mt-2">
        <AiStatus ai={ai} offline="Elige tú las expresiones con el + de cada línea o aquí abajo." />
      </div>

      {!suggested && (
        <div className="mt-4 flex flex-wrap gap-2">
          {ai.ready && (
            <button type="button" className="btn-primary" onClick={extract} disabled={busy}>
              <Icon name="spark" size={20} /> {busy ? "Leyendo la letra…" : expressions.length ? "Proponer más con la IA" : "Sacar expresiones con la IA"}
            </button>
          )}
          <button type="button" className="btn-quiet" onClick={() => setAdding((v) => !v)}>
            <Icon name="plus" size={20} /> Añadir a mano
          </button>
        </div>
      )}
      {error && <p className="mt-2 text-[14px] font-semibold text-bad">{error}</p>}
      {adding && <AddExpressionForm song={song} update={update} lineIndex={null} onDone={() => setAdding(false)} />}
      {suggested && <Suggestions result={suggested} onSave={saveSuggested} onDiscard={() => setSuggested(null)} />}

      {(song.grammar || []).length > 0 && (
        <section className="mt-6">
          <h3 className="font-bold">Gramática de canción</h3>
          <p className="text-[14px] text-muted">Las canciones doblan la gramática para rimar. Apréndete la versión normal.</p>
          {song.grammar.map((g, i) => (
            <div key={i}>
              {g.line != null && <p className="mt-3 text-[15px] italic">«{song.lines[g.line]?.en}»</p>}
              <GrammarNote note={g} />
            </div>
          ))}
        </section>
      )}

      {expressions.length > 0 ? (
        <ul className="mt-6 grid gap-3">
          {expressions.map((e) => (
            <li key={e.id} className="relative">
              <ExpressionCard expression={e} song={song} update={update} complete={complete} ai={ai} />
              <button
                type="button"
                className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-muted hover:text-bad"
                onClick={() => remove(e.id)}
                aria-label={`Quitar ${e.english}`}
              >
                <Icon name="close" size={14} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        !suggested && (
          <p className="mt-6 rounded-2xl bg-sunken p-4 text-muted">
            Aún no hay expresiones. Busca trozos que dirías en tu día a día: «take it all», «I don&apos;t wanna talk
            about…», «there&apos;s no way…».
          </p>
        )
      )}
    </div>
  );
}
