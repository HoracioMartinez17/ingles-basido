// SCREEN: Hablar. Conversación libre con un tutor IA que corre en tu ordenador (Ollama),
// con voz (Whisper o el navegador para escucharte, Kokoro para responderte) y corrección
// amable al final. Las correcciones pasan a tus repasos.
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "../components/Navigation";
import PageHeader from "../components/ui/PageHeader";
import Icon from "../components/ui/Icon";
import LevelPill from "../components/ui/LevelPill";
import { usePlayingToken } from "../components/SpeakButton";
import { LEARNER_VOICE } from "../lib/audio";
import talkTopics, { TALK_AREAS } from "../data/talkTopics";
import { useProgress } from "../context/ProgressContext";
import {
  browserRecognitionAvailable,
  cancelSpeech as stopAudio,
  chatJson,
  chatModels,
  chatStream,
  detectTutor,
  loadSettings,
  pickModel,
  recordingSupported,
  saveSettings,
  speakReply,
  startBrowserRecognition,
  transcribe,
} from "../lib/tutor";
import {
  CORRECTION_TYPES,
  FEEDBACK_SCHEMA,
  GLOSS_SCHEMA,
  HINT_SCHEMA,
  START_TOKEN,
  cleanFeedback,
  cleanGloss,
  conversationSystemPrompt,
  feedbackMessages,
  glossMessages,
  hintMessages,
} from "../lib/tutorPrompts";
import { saveTalkSession, talkStats } from "../lib/talkStore";

const LEVELS = ["A1", "A2", "B1"];

// Voz de Kokoro (servidor local) para cualquier frase de esta pantalla: ejemplos,
// correcciones… Sin servidor, la del navegador.
const TutorVoiceContext = createContext({ base: null, tts: false });

function TutorSpeakButton({ text, voice = LEARNER_VOICE }) {
  const { base, tts } = useContext(TutorVoiceContext);
  const token = useId();
  const playing = usePlayingToken() === token;
  if (!text) return null;
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        if (playing) stopAudio();
        else speakReply(text, { base, tts, voice, token });
      }}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink/10 text-current transition-colors hover:bg-ink/20"
      aria-label={playing ? "Parar" : `Escuchar: ${text}`}
    >
      <Icon name={playing ? "pause" : "play"} size={15} filled={!playing} strokeWidth={playing ? 3 : 2} />
    </button>
  );
}

// ───────────────────────── Conexión ─────────────────────────

function useTutorConnection(settings) {
  const [status, setStatus] = useState({ mode: "checking", models: [] });
  const check = useCallback(async () => {
    setStatus((s) => ({ ...s, mode: "checking" }));
    setStatus(await detectTutor(settings));
  }, [settings.serverUrl, settings.ollamaUrl]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    check();
  }, [check]);
  return [status, check];
}

function SetupHelp({ status, onRetry }) {
  const isPublished = typeof window !== "undefined" && !/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname);
  return (
    <div className="card p-5 sm:p-6">
      <p className="label">Tutor sin conectar</p>
      <h2 className="mt-1 text-[22px] font-extrabold">Enciende tu tutor local</h2>
      {status.mode === "server" && !status.ollama ? (
        <p className="mt-2 text-muted">
          El servidor del tutor está encendido, pero no encuentra Ollama. Abre Ollama y pulsa «Comprobar».
          {status.ollamaError && <span className="mt-1 block text-[14px]">{status.ollamaError}</span>}
        </p>
      ) : (
        <p className="mt-2 text-muted">
          La conversación usa la IA de tu ordenador: nada sale de tu casa y no cuesta nada. Solo hace falta
          tenerla encendida.
        </p>
      )}
      <ol className="mt-5 grid gap-4">
        <li className="flex gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-[14px] font-extrabold text-ground">1</span>
          <div>
            <p className="font-bold">Abre Ollama</p>
            <p className="text-[15px] text-muted">Con que esté en marcha (icono en la barra) es suficiente.</p>
          </div>
        </li>
        <li className="flex gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-[14px] font-extrabold text-ground">2</span>
          <div>
            <p className="font-bold">Arranca el servidor del tutor (voz incluida)</p>
            <p className="text-[15px] text-muted">En una terminal, dentro de la carpeta del proyecto:</p>
            <pre className="mt-2 overflow-x-auto rounded-xl bg-sunken p-3 text-[14px]">npm run tutor</pre>
            <p className="mt-1 text-[14px] text-muted">
              La primera vez: <code>pip install -r scripts/tutor/requirements.txt</code>. Guía completa en{" "}
              <code>TUTOR_SETUP.md</code>.
            </p>
          </div>
        </li>
        <li className="flex gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sunken text-[14px] font-extrabold">·</span>
          <div>
            <p className="font-bold">Solo texto, sin servidor</p>
            <p className="text-[15px] text-muted">
              {isPublished
                ? "También puedes usar Ollama directamente. Desde la web publicada tienes que permitirlo una vez:"
                : "Ejecutando la app en local (npm run dev), Ollama funciona directamente sin hacer nada más."}
            </p>
            {isPublished && (
              <pre className="mt-2 overflow-x-auto rounded-xl bg-sunken p-3 text-[14px]">
                {`OLLAMA_ORIGINS=${window.location.origin}`}
              </pre>
            )}
          </div>
        </li>
      </ol>
      <button type="button" className="btn-ink mt-6" onClick={onRetry} disabled={status.mode === "checking"}>
        <Icon name="refresh" size={20} /> {status.mode === "checking" ? "Comprobando…" : "Comprobar"}
      </button>
    </div>
  );
}

function StatusBar({ status, settings, onOpenSettings }) {
  const parts = [
    status.mode === "server" ? "Servidor local" : "Ollama directo",
    settings.model || "sin modelo",
    status.stt ? "Whisper" : browserRecognitionAvailable() ? "micro del navegador" : "sin micro",
    status.tts ? "voz Kokoro" : "voz del navegador",
  ];
  return (
    <div className="flex flex-wrap items-center gap-2 text-[14px] text-muted">
      <span className="h-2.5 w-2.5 rounded-full bg-ok" aria-hidden="true" />
      <span>{parts.join(" · ")}</span>
      <button type="button" className="link ml-1" onClick={onOpenSettings}>
        Ajustes
      </button>
    </div>
  );
}

function SettingsPanel({ settings, onChange, status, onRetry, onClose }) {
  const models = chatModels(status.models || []);
  const set = (patch) => onChange({ ...settings, ...patch });
  return (
    <div className="card mt-4 grid gap-5 p-5 sm:grid-cols-2">
      <label className="grid gap-1">
        <span className="label">Modelo de Ollama</span>
        <select className="input" value={settings.model} onChange={(e) => set({ model: e.target.value })}>
          {models.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <span className="text-[13px] text-muted">
          gemma3:12b es rápido y corrige bien. Los grandes (27b, 24b) corrigen más fino pero tardan más.
        </span>
      </label>
      <label className="grid gap-1">
        <span className="label">Micrófono</span>
        <select className="input" value={settings.voiceInput} onChange={(e) => set({ voiceInput: e.target.value })}>
          <option value="auto">Automático (Whisper si está, si no el navegador)</option>
          <option value="whisper" disabled={!status.stt}>
            Whisper local
          </option>
          <option value="browser" disabled={!browserRecognitionAvailable()}>
            Reconocimiento del navegador
          </option>
          <option value="off">Solo escribir</option>
        </select>
        {status.sttError && <span className="text-[13px] text-muted">Whisper: {status.sttError}</span>}
      </label>
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          className="h-5 w-5 accent-brand"
          checked={settings.voiceOutput}
          onChange={(e) => set({ voiceOutput: e.target.checked })}
        />
        <span>Leer en voz alta las respuestas del tutor</span>
      </label>
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          className="h-5 w-5 accent-brand"
          checked={settings.explain !== false}
          onChange={(e) => set({ explain: e.target.checked })}
        />
        <span>Explicar cada respuesta (traducción, truco y cómo contestar)</span>
      </label>
      <div className="grid gap-2 sm:col-span-2 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="label">Servidor del tutor</span>
          <input className="input" value={settings.serverUrl} onChange={(e) => set({ serverUrl: e.target.value })} />
        </label>
        <label className="grid gap-1">
          <span className="label">Ollama</span>
          <input className="input" value={settings.ollamaUrl} onChange={(e) => set({ ollamaUrl: e.target.value })} />
        </label>
      </div>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="button" className="btn-quiet" onClick={onRetry}>
          <Icon name="refresh" size={20} /> Volver a comprobar
        </button>
        <button type="button" className="btn-ink" onClick={onClose}>
          Listo
        </button>
      </div>
    </div>
  );
}

// ───────────────────────── Elegir tema ─────────────────────────

function TopicPicker({ level, onLevel, onStart }) {
  const [area, setArea] = useState("everyday");
  const stats = useMemo(() => talkStats(), []);
  const order = { A1: 0, A2: 1, B1: 2 };
  const list = talkTopics
    .filter((t) => t.area === area)
    .sort((a, b) => Number(order[a.level] > order[level]) - Number(order[b.level] > order[level]));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="label">Tu nivel</span>
        {LEVELS.map((l) => (
          <button
            key={l}
            type="button"
            className={`chip ${level === l ? "chip-on" : ""}`}
            aria-pressed={level === l}
            onClick={() => onLevel(l)}
          >
            {l}
          </button>
        ))}
        {stats.sessions > 0 && (
          <span className="ml-auto text-[14px] text-muted">
            {stats.sessions} conversaciones · {stats.minutes} min · {stats.corrections} frases corregidas en repaso
          </span>
        )}
      </div>

      <div className="mt-6 flex gap-2">
        {TALK_AREAS.map((a) => (
          <button
            key={a.id}
            type="button"
            className={`h-9 rounded-full px-4 text-[15px] font-semibold ${
              area === a.id ? "bg-brand-soft text-brand-ink" : "text-muted hover:bg-sunken"
            }`}
            onClick={() => setArea(a.id)}
          >
            {a.name}
          </button>
        ))}
      </div>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {list.map((topic) => {
          const above = order[topic.level] > order[level];
          return (
            <li key={topic.id}>
              <button
                type="button"
                onClick={() => onStart(topic)}
                className="card flex h-full w-full flex-col items-start gap-2 p-4 text-left transition-colors hover:border-ink/40"
              >
                <span className="flex w-full items-center gap-2">
                  <LevelPill level={topic.level} />
                  {above && <span className="text-[13px] font-semibold text-muted">reto</span>}
                  <span className="ml-auto text-[14px] text-muted">con {topic.partner.name}</span>
                </span>
                <span className="text-[18px] font-extrabold">{topic.title}</span>
                <span className="text-[15px] text-muted">{topic.goal}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ───────────────────────── Micrófono ─────────────────────────

// Graba con Whisper (servidor local) o usa el reconocimiento del navegador.
function useVoiceInput({ status, settings, onText, onInterim, onError }) {
  const [state, setState] = useState("idle"); // idle | recording | transcribing
  const recorderRef = useRef(null);
  const recognitionRef = useRef(null);
  // Al descartar (salir, terminar) se ignora lo grabado y cualquier resultado pendiente
  const discardRef = useRef(false);

  const engine = useMemo(() => {
    if (settings.voiceInput === "off") return null;
    const whisperOk = status.mode === "server" && status.stt && recordingSupported();
    if (settings.voiceInput === "whisper" || settings.voiceInput === "auto") {
      if (whisperOk) return "whisper";
    }
    if (settings.voiceInput !== "whisper" && browserRecognitionAvailable()) return "browser";
    return null;
  }, [settings.voiceInput, status.mode, status.stt]);

  const start = async () => {
    stopAudio();
    discardRef.current = false;
    if (engine === "whisper") {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        const chunks = [];
        recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        recorder.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          if (discardRef.current) return;
          const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
          setState("transcribing");
          try {
            const text = await transcribe(status.base, blob);
            if (discardRef.current) return;
            if (text) onText(text);
            else onError("No te he oído. Acércate al micro y prueba otra vez.");
          } catch (error) {
            if (!discardRef.current) onError(`Whisper: ${error.message}`);
          } finally {
            if (!discardRef.current) setState("idle");
          }
        };
        recorder.start();
        recorderRef.current = recorder;
        setState("recording");
      } catch {
        onError("No tengo permiso para usar el micrófono. Actívalo en el navegador.");
      }
    } else if (engine === "browser") {
      let latest = "";
      recognitionRef.current = startBrowserRecognition({
        onResult: (text) => {
          latest = text;
          onInterim(text);
        },
        onError: (code) => {
          if (code !== "no-speech" && code !== "aborted") onError(`Micrófono: ${code}`);
        },
        onEnd: () => {
          recognitionRef.current = null;
          if (discardRef.current) return;
          setState("idle");
          if (latest.trim()) onText(latest.trim());
        },
      });
      setState("recording");
    }
  };

  const stop = () => {
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
    recorderRef.current = null;
    recognitionRef.current?.stop();
  };

  // Para sin enviar nada (salir, terminar la conversación)
  const discard = useCallback(() => {
    discardRef.current = true;
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
    recorderRef.current = null;
    recognitionRef.current?.abort?.();
    recognitionRef.current = null;
  }, []);

  useEffect(() => discard, [discard]);

  return { engine, state, start, stop, discard };
}

// ───────────────────────── Conversación ─────────────────────────

// Respuesta del tutor como mini-lección: la frase en inglés y, debajo, qué significa,
// la expresión clave con un truco para usarla tú y una pista para contestar.
function PartnerTurn({ message, partner, gloss, latest, streaming, onReplay, onExplain, onUseStarter }) {
  // La explicación de la última respuesta se ve abierta; las anteriores se pliegan solas
  const [open, setOpen] = useState(true);
  useEffect(() => {
    if (!latest) setOpen(false);
  }, [latest]);
  return (
    <li className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-start gap-3 p-4">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-extrabold text-ground"
          aria-hidden="true"
        >
          {partner.name.slice(0, 1)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold uppercase tracking-wide text-muted">{partner.name}</p>
          <p className="mt-0.5 text-[19px] font-semibold leading-snug text-ink">
            {message.content || <span className="text-muted">…</span>}
          </p>
        </div>
        {message.content && (
          <button
            type="button"
            onClick={onReplay}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sunken hover:bg-line"
            aria-label="Escuchar otra vez"
          >
            <Icon name="play" size={16} filled />
          </button>
        )}
      </div>

      {gloss?.loading && (
        <p className="border-t border-line bg-sunken/60 px-4 py-3 text-[14px] text-muted">Preparando la explicación…</p>
      )}
      {gloss?.error && (
        <p className="border-t border-line bg-sunken/60 px-4 py-3 text-[14px] text-muted">
          No pude preparar la explicación.{" "}
          <button type="button" className="link" onClick={onExplain}>
            Reintentar
          </button>
        </p>
      )}
      {!gloss && message.content && !streaming && (
        <div className="border-t border-line px-4 py-2">
          <button type="button" className="link text-[14px]" onClick={onExplain}>
            Explícamelo
          </button>
        </div>
      )}
      {gloss?.data && (
        <div className="border-t border-line bg-sunken/60 px-4 py-3">
          <button
            type="button"
            className="flex w-full items-center gap-2 text-left text-[14px] font-bold text-muted"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
          >
            <Icon name="translate" size={18} />
            <span className="flex-1">{open ? "Lo que te dice" : "Ver explicación"}</span>
            <Icon name={open ? "close" : "arrowRight"} size={16} />
          </button>
          {open && (
            <div className="mt-2 grid gap-3">
              {gloss.data.translation && <p className="text-[16px] italic text-ink/90">«{gloss.data.translation}»</p>}
              {gloss.data.keys.map((k) => (
                <div key={k.en} className="rounded-xl bg-surface p-3">
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="flex items-center gap-1.5 font-extrabold text-brand-ink">
                      <Icon name="bulb" size={16} /> {k.en}
                    </span>
                    <span className="text-[15px] text-muted">= {k.es}</span>
                  </p>
                  {k.tip && <p className="mt-1 text-[15px]">{k.tip}</p>}
                  {k.example && (
                    <p className="mt-1 flex items-start gap-2 text-[15px] text-ink/80">
                      <span className="flex-1">
                        <span className="font-semibold">Úsalo tú:</span> {k.example}
                      </span>
                      <TutorSpeakButton text={k.example} />
                    </p>
                  )}
                </div>
              ))}
              {(gloss.data.answer || gloss.data.starter) && (
                <div className="flex flex-wrap items-center gap-2 text-[15px]">
                  <span className="font-semibold">Para responder:</span>
                  {gloss.data.answer && <span>{gloss.data.answer}</span>}
                  {gloss.data.starter && (
                    <button
                      type="button"
                      className="rounded-full bg-brand-soft px-3 py-1 text-[14px] font-bold text-brand-ink hover:opacity-80"
                      onClick={() => onUseStarter(gloss.data.starter)}
                      title="Empezar la respuesta con esto"
                    >
                      {gloss.data.starter}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </li>
  );
}

function LearnerTurn({ message }) {
  return (
    <li className="flex justify-end">
      <div className="max-w-[85%] rounded-2xl bg-brand-soft px-4 py-3">
        <p className="text-[13px] font-bold uppercase tracking-wide text-brand-ink">
          Tú {message.spoken && <span className="font-semibold normal-case tracking-normal text-muted">· por voz</span>}
        </p>
        <p className="mt-0.5 text-[17px] leading-snug text-ink">{message.content}</p>
      </div>
    </li>
  );
}

function Conversation({ topic, level, settings, status, onFinish, onExit }) {
  const [history, setHistory] = useState([]); // [{ role, content, spoken? }]
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [hint, setHint] = useState(null); // { loading } | { translation, suggestions }
  const [glosses, setGlosses] = useState({}); // índice del mensaje → { loading } | { data } | { error }
  const abortRef = useRef(null);
  const glossAbortRef = useRef(new Set());
  const startedAt = useRef(Date.now());
  const listRef = useRef(null);
  const historyRef = useRef(history);
  historyRef.current = history;

  const system = useMemo(() => conversationSystemPrompt(topic, level), [topic, level]);

  const speak = useCallback(
    (text) => {
      if (!settings.voiceOutput || !text) return;
      speakReply(text, {
        base: status.mode === "server" ? status.base : null,
        tts: status.tts,
        voice: topic.partner.voice,
        token: `talk-${text}`,
      });
    },
    [settings.voiceOutput, status.mode, status.base, status.tts, topic.partner.voice],
  );

  // Explica una respuesta del tutor sin bloquear la conversación
  const explain = useCallback(
    async (index, list) => {
      const target = list[index];
      if (!target?.content) return;
      const controller = new AbortController();
      glossAbortRef.current.add(controller);
      setGlosses((g) => ({ ...g, [index]: { loading: true } }));
      try {
        const raw = await chatJson({
          base: status.base,
          model: settings.model,
          messages: glossMessages(topic, level, list, index),
          schema: GLOSS_SCHEMA,
          signal: controller.signal,
          temperature: 0.3,
        });
        setGlosses((g) => ({ ...g, [index]: { data: cleanGloss(raw) } }));
      } catch (err) {
        if (err.name !== "AbortError") setGlosses((g) => ({ ...g, [index]: { error: true } }));
      } finally {
        glossAbortRef.current.delete(controller);
      }
    },
    [status.base, settings.model, topic, level],
  );

  const ask = useCallback(
    async (nextHistory) => {
      setBusy(true);
      setError(null);
      setHint(null);
      const controller = new AbortController();
      abortRef.current = controller;
      setHistory([...nextHistory, { role: "assistant", content: "" }]);
      try {
        const reply = await chatStream({
          base: status.base,
          model: settings.model,
          signal: controller.signal,
          messages: [
            { role: "system", content: system },
            { role: "user", content: START_TOKEN },
            ...nextHistory.map(({ role, content }) => ({ role, content })),
          ],
          onToken: (text) =>
            setHistory([...nextHistory, { role: "assistant", content: text }]),
        });
        const finalHistory = [...nextHistory, { role: "assistant", content: reply }];
        setHistory(finalHistory);
        if (!controller.signal.aborted) {
          speak(reply);
          if (settings.explain !== false) explain(nextHistory.length, finalHistory);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(`No pude hablar con la IA: ${err.message}`);
          setHistory(nextHistory);
        }
      } finally {
        // Solo si nadie ha empezado otra respuesta mientras tanto
        if (abortRef.current === controller) {
          setBusy(false);
          abortRef.current = null;
        }
      }
    },
    [status.base, settings.model, settings.explain, system, speak, explain],
  );

  // El tutor abre la conversación. Al salir se corta la respuesta y su voz.
  useEffect(() => {
    ask([]);
    const pendingGlosses = glossAbortRef.current;
    return () => {
      abortRef.current?.abort();
      pendingGlosses.forEach((c) => c.abort());
      stopAudio();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    listRef.current?.scrollTo?.({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [history, hint]);

  const send = (text, { spoken = false } = {}) => {
    const clean = text.trim();
    if (!clean || busy) return;
    setDraft("");
    ask([...historyRef.current, { role: "user", content: clean, spoken }]);
  };

  const voice = useVoiceInput({
    status,
    settings,
    onText: (text) => send(text, { spoken: true }),
    onInterim: setDraft,
    onError: setError,
  });

  const askHint = async () => {
    if (busy || !history.length) return;
    setHint({ loading: true });
    try {
      const data = await chatJson({
        base: status.base,
        model: settings.model,
        messages: hintMessages(topic, level, history),
        schema: HINT_SCHEMA,
        temperature: 0.6,
      });
      setHint({
        translation: data.translation || "",
        suggestions: (data.suggestions || []).filter((s) => s?.en).slice(0, 3),
      });
    } catch (err) {
      setHint(null);
      setError(`No pude preparar la ayuda: ${err.message}`);
    }
  };

  const learnerTurns = history.filter((m) => m.role === "user").length;

  const finish = () => {
    abortRef.current?.abort();
    stopAudio();
    voice.discard();
    onFinish({
      history: history.filter((m) => m.content),
      seconds: Math.round((Date.now() - startedAt.current) / 1000),
    });
  };

  const lastPartner = [...history].reverse().find((m) => m.role === "assistant" && m.content);

  return (
    <div className="card flex flex-col overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-line p-4 sm:px-6">
        <LevelPill level={level} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-extrabold">{topic.title}</p>
          <p className="truncate text-[14px] text-muted">Hablas con {topic.partner.name}</p>
        </div>
        <button type="button" className="btn-quiet min-h-[40px] px-4 text-[15px]" onClick={onExit}>
          Salir
        </button>
        <button
          type="button"
          className="btn-primary min-h-[40px] px-4 text-[15px]"
          onClick={finish}
          disabled={learnerTurns < 1}
          title={learnerTurns < 1 ? "Di algo primero" : "Terminar y ver correcciones"}
        >
          <Icon name="check" size={18} strokeWidth={2.5} /> Terminar y corregir
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto border-b border-line bg-sunken/50 px-4 py-3 sm:flex-wrap sm:px-6">
        <span className="label mr-1 shrink-0 self-center">Para empezar:</span>
        {topic.useful.map((piece) => (
          <span key={piece} className="shrink-0 whitespace-nowrap rounded-full bg-surface px-3 py-1 text-[14px] font-semibold">
            {piece}
          </span>
        ))}
      </div>

      <ul ref={listRef} className="grid max-h-[65vh] min-h-[16rem] content-start gap-4 overflow-y-auto p-4 sm:p-6" aria-live="polite">
        {history.map((message, index) =>
          message.role === "user" ? (
            <LearnerTurn key={index} message={message} />
          ) : (
            <PartnerTurn
              key={index}
              message={message}
              partner={topic.partner}
              gloss={glosses[index]}
              latest={index >= history.length - 1}
              streaming={busy && index === history.length - 1}
              onReplay={() => speak(message.content)}
              onExplain={() => explain(index, history)}
              onUseStarter={(starter) => setDraft(starter.replace(/\s*(\.\.\.|…)\s*$/, " "))}
            />
          ),
        )}
      </ul>

      {hint && (
        <div className="mx-4 mb-3 rounded-2xl border border-line p-4 sm:mx-6">
          {hint.loading ? (
            <p className="text-muted">Preparando ayuda…</p>
          ) : (
            <>
              {hint.translation && (
                <p className="text-[15px]">
                  <span className="font-bold">Te ha dicho:</span> {hint.translation}
                </p>
              )}
              <p className="label mt-3">Podrías responder (toca para usarla):</p>
              <ul className="mt-2 grid gap-2">
                {hint.suggestions.map((s) => (
                  <li key={s.en}>
                    <button
                      type="button"
                      className="w-full rounded-xl bg-sunken px-3 py-2 text-left hover:bg-line"
                      onClick={() => {
                        setDraft(s.en);
                        setHint(null);
                      }}
                    >
                      <span className="block font-semibold">{s.en}</span>
                      <span className="block text-[14px] text-muted">{s.es}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[13px] text-muted">Mejor aún: dilo con tus palabras.</p>
            </>
          )}
        </div>
      )}

      {error && (
        <p className="mx-4 mb-3 rounded-xl bg-bad-soft px-4 py-3 text-[15px] text-bad sm:mx-6" role="alert">
          {error}
        </p>
      )}

      <form
        className="flex items-end gap-2 border-t border-line p-3 sm:p-4"
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
      >
        {voice.engine && (
          <button
            type="button"
            onClick={voice.state === "recording" ? voice.stop : voice.start}
            disabled={busy || voice.state === "transcribing"}
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
              voice.state === "recording" ? "animate-pulse bg-bad text-white" : "bg-ink text-ground"
            } disabled:opacity-40`}
            aria-label={voice.state === "recording" ? "Parar y enviar" : "Hablar"}
            title={voice.state === "recording" ? "Parar y enviar" : "Pulsa y habla en inglés"}
          >
            <Icon name={voice.state === "recording" ? "stop" : "speak"} size={22} />
          </button>
        )}
        <textarea
          className="input min-h-[48px] flex-1 resize-none py-2.5"
          rows={1}
          value={draft}
          placeholder={
            voice.state === "recording"
              ? "Te escucho… pulsa el cuadrado al terminar"
              : voice.state === "transcribing"
                ? "Pasando tu voz a texto…"
                : "Escribe en inglés…"
          }
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(draft);
            }
          }}
        />
        {busy ? (
          <button
            type="button"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sunken"
            onClick={() => abortRef.current?.abort()}
            aria-label="Parar respuesta"
          >
            <Icon name="stop" size={20} />
          </button>
        ) : (
          <button
            type="submit"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-white disabled:opacity-40"
            disabled={!draft.trim()}
            aria-label="Enviar"
          >
            <Icon name="send" size={20} />
          </button>
        )}
      </form>
      <div className="flex flex-wrap gap-4 px-4 pb-4 text-[14px] sm:px-6">
        <button type="button" className="link" onClick={askHint} disabled={busy || !lastPartner}>
          ¿Qué digo? (ayuda)
        </button>
        <span className="hidden text-muted sm:inline">Si te atascas, escribe en español y te ayuda.</span>
        {lastPartner && (
          <button type="button" className="link" onClick={() => speak(lastPartner.content)}>
            Repetir audio
          </button>
        )}
        {status.mode === "direct" && settings.voiceOutput && (
          <span className="text-muted">Voz del navegador (arranca el servidor para la voz Kokoro)</span>
        )}
      </div>
    </div>
  );
}

// ───────────────────────── Corrección ─────────────────────────

function Feedback({ topic, level, result, onAgain, onPick }) {
  const { feedback, added, error, loading, history } = result;
  if (loading) {
    return (
      <div className="card p-6">
        <p className="label">Corrigiendo</p>
        <p className="mt-2 text-[20px] font-extrabold">Tu tutor está revisando lo que has dicho…</p>
        <p className="mt-2 text-muted">Con modelos grandes puede tardar un poco.</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="card p-6">
        <p className="text-bad">{error}</p>
        <div className="mt-4 flex gap-3">
          <button type="button" className="btn-ink" onClick={result.retry}>
            Reintentar corrección
          </button>
          <button type="button" className="btn-quiet" onClick={onPick}>
            Elegir otro tema
          </button>
        </div>
      </div>
    );
  }
  const turns = history.filter((m) => m.role === "user").length;
  return (
    <div className="grid gap-6">
      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <LevelPill level={level} />
          <span className="label">
            {topic.title} · {turns} intervenciones
          </span>
        </div>
        <p className="mt-3 text-[18px]">{feedback.summary}</p>
        {feedback.strengths.length > 0 && (
          <ul className="mt-4 grid gap-2">
            {feedback.strengths.map((s) => (
              <li key={s} className="flex gap-2 text-[16px]">
                <Icon name="check" size={20} className="mt-0.5 text-ok" strokeWidth={2.5} /> {s}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="text-[22px] font-extrabold">
          {feedback.corrections.length ? "Para decirlo mejor" : "Sin errores importantes"}
        </h2>
        {feedback.corrections.length > 0 ? (
          <>
            <p className="mt-1 text-muted">
              {added} {added === 1 ? "frase pasa" : "frases pasan"} a tus repasos: te las pediré en «Tu sesión de hoy».
            </p>
            <ul className="mt-4 grid gap-3">
              {feedback.corrections.map((c) => (
                <li key={c.corrected} className="card p-4">
                  <span className="rounded-full bg-sunken px-2.5 py-1 text-[12px] font-bold text-muted">
                    {CORRECTION_TYPES[c.type]}
                  </span>
                  <p className="mt-3 text-[16px] text-bad line-through decoration-2">{c.original}</p>
                  <p className="mt-1 flex items-start gap-2 text-[19px] font-bold text-ink">
                    <span className="flex-1">{c.corrected}</span>
                    <TutorSpeakButton text={c.corrected} />
                  </p>
                  {c.spanish && <p className="text-[14px] text-muted">{c.spanish}</p>}
                  {c.explanation && <p className="mt-2 text-[15px]">{c.explanation}</p>}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-1 text-muted">Lo que dijiste se entendía bien. Prueba un tema de nivel más alto.</p>
        )}
      </section>

      {feedback.better.length > 0 && (
        <section>
          <h2 className="text-[22px] font-extrabold">Para sonar más natural</h2>
          <ul className="mt-4 grid gap-2">
            {feedback.better.map((b) => (
              <li key={b.en} className="flex items-start gap-3 rounded-2xl bg-brand-soft p-4">
                <div className="flex-1">
                  <p className="font-bold text-brand-ink">{b.en}</p>
                  <p className="text-[14px] text-muted">{b.es}</p>
                </div>
                <TutorSpeakButton text={b.en} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {feedback.next && (
        <p className="rounded-2xl border border-line p-4">
          <span className="font-bold">Para la próxima:</span> {feedback.next}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn-primary" onClick={onAgain}>
          <Icon name="refresh" size={20} /> Otra vez este tema
        </button>
        <button type="button" className="btn-quiet" onClick={onPick}>
          Elegir otro tema
        </button>
        <Link to="/" className="btn-quiet">
          Ir a mi sesión de hoy
        </Link>
      </div>
    </div>
  );
}

// ───────────────────────── Pantalla ─────────────────────────

export default function Talk() {
  const [settings, setSettingsState] = useState(loadSettings);
  const [status, recheck] = useTutorConnection(settings);
  const [showSettings, setShowSettings] = useState(false);
  const [phase, setPhase] = useState("pick"); // pick | talk | feedback
  const [topic, setTopic] = useState(null);
  const [result, setResult] = useState(null);
  const [round, setRound] = useState(0);
  const progress = useProgress();

  const setSettings = (next) => {
    setSettingsState(next);
    saveSettings(next);
  };

  // Elige el modelo en cuanto sabemos cuáles hay
  useEffect(() => {
    if (!status.models?.length) return;
    const model = pickModel(status.models, settings.model);
    if (model && model !== settings.model) setSettings({ ...settings, model });
  }, [status.models]); // eslint-disable-line react-hooks/exhaustive-deps

  const voiceTarget = useMemo(
    () => ({ base: status.mode === "server" ? status.base : null, tts: Boolean(status.tts) }),
    [status.mode, status.base, status.tts],
  );

  const ready = (status.mode === "server" || status.mode === "direct") && status.ollama && settings.model;

  const start = (t) => {
    setTopic(t);
    setResult(null);
    setRound((r) => r + 1);
    setPhase("talk");
  };

  const correct = async ({ history, seconds }) => {
    const spoken = history.some((m) => m.spoken);
    const run = async () => {
      setResult({ loading: true, history });
      try {
        const raw = await chatJson({
          base: status.base,
          model: settings.model,
          messages: feedbackMessages(topic, settings.level, history, { spoken }),
          schema: FEEDBACK_SCHEMA,
        });
        const feedback = cleanFeedback(raw);
        const pieces = saveTalkSession({
          topicId: topic.id,
          level: settings.level,
          model: settings.model,
          turns: history.filter((m) => m.role === "user").length,
          seconds,
          feedback,
        });
        // Cada corrección cuenta como un fallo: entra ya en el repaso espaciado
        pieces.forEach((piece) =>
          progress.recordAnswer(piece.id, {
            isCorrect: false,
            source: "conversation",
            given: piece.original,
            expected: piece.english,
          }),
        );
        setResult({ feedback, added: pieces.length, history });
      } catch (err) {
        setResult({ error: `No pude corregir la conversación: ${err.message}`, history, retry: run });
      }
    };
    setPhase("feedback");
    await run();
  };

  return (
    <div>
      <Navigation />
      <TutorVoiceContext.Provider value={voiceTarget}>
      <main className="page">
        <PageHeader
          title="Hablar"
          lead="Conversaciones de verdad sobre tu vida, a tu nivel, con un tutor que corre en tu ordenador. Habla o escribe; al terminar te corrige con calma y lo que falles pasa a tus repasos."
        />

        {status.mode === "checking" && phase === "pick" ? (
          <p className="text-muted">Buscando tu tutor local…</p>
        ) : !ready && phase === "pick" ? (
          <>
            <SetupHelp status={status} onRetry={recheck} />
            <button type="button" className="link mt-4" onClick={() => setShowSettings((v) => !v)}>
              Ajustes de conexión
            </button>
            {showSettings && (
              <SettingsPanel
                settings={settings}
                onChange={setSettings}
                status={status}
                onRetry={recheck}
                onClose={() => setShowSettings(false)}
              />
            )}
            {status.ollama && !settings.model && (
              <p className="mt-4 text-muted">
                Ollama está encendido pero no tiene modelos de chat. Descarga uno con <code>ollama pull gemma3:12b</code>.
              </p>
            )}
          </>
        ) : (
          <>
            <StatusBar status={status} settings={settings} onOpenSettings={() => setShowSettings((v) => !v)} />
            {showSettings && (
              <SettingsPanel
                settings={settings}
                onChange={setSettings}
                status={status}
                onRetry={recheck}
                onClose={() => setShowSettings(false)}
              />
            )}
            <div className="mt-6">
              {phase === "pick" && (
                <TopicPicker
                  level={settings.level}
                  onLevel={(level) => setSettings({ ...settings, level })}
                  onStart={start}
                />
              )}
              {phase === "talk" && topic && (
                <Conversation
                  key={round}
                  topic={topic}
                  level={settings.level}
                  settings={settings}
                  status={status}
                  onFinish={correct}
                  onExit={() => {
                    stopAudio();
                    setPhase("pick");
                  }}
                />
              )}
              {phase === "feedback" && topic && result && (
                <Feedback
                  topic={topic}
                  level={settings.level}
                  result={result}
                  onAgain={() => start(topic)}
                  onPick={() => setPhase("pick")}
                />
              )}
            </div>
          </>
        )}
      </main>
      </TutorVoiceContext.Provider>
    </div>
  );
}
