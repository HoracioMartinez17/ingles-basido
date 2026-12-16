// VIEW: Paso 4. Cantar con ella (shadowing): una línea en bucle, más lenta si hace falta,
// y grabarte para comparar. Con Whisper (o el micro del navegador) se ve qué palabras se
// entendieron; no es una nota de pronunciación, solo si se te entiende.
import { useEffect, useRef, useState } from "react";
import Icon from "../ui/Icon";
import { SpeakText, StepDone } from "./common";
import { LineText } from "./LyricsStep";
import { lineEnd, normalizeWord, tokenize } from "../../lib/songStore";
import {
  browserRecognitionAvailable,
  recordingSupported,
  startBrowserRecognition,
  transcribe,
} from "../../lib/tutor";

const ready = (yt) => yt.ready && !yt.error;

function firstUsefulLine(song) {
  const withExpression = song.lines.findIndex((l) =>
    (song.expressions || []).some((e) => l.en.toLowerCase().includes(e.english.toLowerCase())),
  );
  return withExpression >= 0 ? withExpression : 0;
}

function WordMatch({ line, heard }) {
  const said = new Set(tokenize(heard).filter((t) => t.word).map((t) => normalizeWord(t.text)));
  const words = tokenize(line).filter((t) => t.word);
  const hits = words.filter((t) => said.has(normalizeWord(t.text))).length;
  return (
    <div className="mt-3 rounded-2xl bg-sunken p-4">
      <p className="label">Se entendió: «{heard || "…"}»</p>
      <p className="mt-2 text-[18px] leading-relaxed">
        {words.map((t, i) => (
          <span key={i} className={`mr-1.5 ${said.has(normalizeWord(t.text)) ? "font-bold text-ok" : "text-muted line-through decoration-bad/60"}`}>
            {t.text}
          </span>
        ))}
      </p>
      <p className="mt-2 text-[14px] text-muted">
        {hits}/{words.length} palabras reconocidas. Las tachadas no se oyeron claras: escúchalas otra vez y repite.
      </p>
    </div>
  );
}

export default function SingStep({ song, complete, yt, setTick, ai, synced, onNext }) {
  const [index, setIndex] = useState(() => firstUsefulLine(song));
  const [looping, setLooping] = useState(false);
  const [recording, setRecording] = useState(false);
  const [take, setTake] = useState(null); // { url, heard, pending }
  const [error, setError] = useState(null);
  const recorderRef = useRef(null);
  const recognitionRef = useRef(null);
  // Cada grabación (y cada cambio de línea o salida del paso) tiene su número:
  // los resultados que llegan tarde de una grabación anterior se descartan.
  const takeRef = useRef(0);

  const line = song.lines[index];
  const start = line?.t;
  // La última línea acaba con el vídeo
  const end = lineEnd(song.lines, index) ?? (start != null && ready(yt) ? yt.controls.getDuration() : null);
  const canLoop = synced && song.youtubeId && start != null && end != null;

  useEffect(() => {
    if (!looping || !canLoop) {
      setTick(null);
      return undefined;
    }
    setTick((time) => {
      // Al final del vídeo YouTube se detiene: se vuelve un poco antes de que acabe
      const limit = lineEnd(song.lines, index) == null ? end - 0.5 : end + 0.15;
      if (time >= limit || time < start - 1) yt.controls.seek(start);
    });
    return () => setTick(null);
  }, [looping, canLoop, start, end, setTick, yt.controls, song.lines, index]);

  useEffect(
    () => () => {
      takeRef.current += 1;
      recorderRef.current?.state === "recording" && recorderRef.current.stop();
      recognitionRef.current?.stop();
    },
    [],
  );

  const choose = (i) => {
    if (recording) stopRecording();
    takeRef.current += 1;
    setIndex(i);
    setTake(null);
    const l = song.lines[i];
    if (looping && l?.t != null) yt.controls.seek(l.t);
  };

  const toggleLoop = () => {
    if (looping) {
      setLooping(false);
      yt.controls.pause();
    } else {
      setLooping(true);
      yt.controls.seek(start);
    }
  };

  const startRecording = async () => {
    setError(null);
    setTake(null);
    recognitionRef.current = null;
    takeRef.current += 1;
    const take = takeRef.current;
    const current = () => take === takeRef.current;
    let stream = null;
    try {
      if (looping) {
        setLooping(false);
        yt.controls.pause();
      }
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Se salió del paso o se cambió de línea mientras se pedía permiso: soltar el micro
      if (!current()) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      const recorder = new MediaRecorder(stream);
      const chunks = [];
      let browserHeard = null;
      const useWhisper = ai.voice.stt;
      if (!useWhisper && browserRecognitionAvailable()) {
        recognitionRef.current = startBrowserRecognition({
          onResult: (text) => {
            browserHeard = text;
          },
          onEnd: (text) => {
            browserHeard = text || browserHeard;
            if (current()) setTake((t) => (t ? { ...t, heard: browserHeard || "", pending: false } : t));
          },
          onError: () => {},
        });
      }
      recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        if (!current()) return;
        const url = URL.createObjectURL(blob);
        const canCheck = useWhisper || Boolean(recognitionRef.current);
        setTake({ url, heard: browserHeard, pending: canCheck && browserHeard == null });
        if (useWhisper) {
          try {
            const heard = await transcribe(ai.voice.base, blob);
            if (current()) setTake({ url, heard, pending: false });
          } catch (err) {
            if (!current()) return;
            setTake({ url, heard: null, pending: false });
            setError(`Whisper: ${err.message}`);
          }
        }
      };
      recorder.start();
      recorderRef.current = recorder;
      setRecording(true);
    } catch {
      stream?.getTracks().forEach((track) => track.stop());
      recognitionRef.current?.stop();
      if (current()) setError("No se pudo usar el micrófono. Revisa los permisos del navegador.");
    }
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
    recognitionRef.current?.stop();
    setRecording(false);
  };

  if (!line) return null;


  return (
    <div>
      <p className="text-[17px]">
        Elige una línea, escúchala en bucle y cántala encima, a la vez que la canción. Cuando te salga, grábate
        y compara.
      </p>

      <div className="mt-4 flex items-center gap-2">
        <button type="button" className="chip" onClick={() => choose(Math.max(0, index - 1))} disabled={index === 0} aria-label="Línea anterior">
          <Icon name="arrowLeft" size={16} />
        </button>
        <select className="input py-2 text-[15px]" value={index} onChange={(e) => choose(Number(e.target.value))} aria-label="Línea para practicar">
          {song.lines.map((l, i) => (
            <option key={i} value={i}>
              {i + 1}. {l.en}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="chip"
          onClick={() => choose(Math.min(song.lines.length - 1, index + 1))}
          disabled={index === song.lines.length - 1}
          aria-label="Línea siguiente"
        >
          <Icon name="arrowRight" size={16} />
        </button>
      </div>

      <div className="mt-4 rounded-2xl border-2 border-ink/10 p-5">
        <p className="text-[24px] font-bold leading-snug">
          <LineText text={line.en} expressions={song.expressions} />
        </p>
        {line.es && <p className="mt-1 text-muted">{line.es}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {canLoop ? (
            <button type="button" className={looping ? "btn-ink" : "btn-quiet"} onClick={toggleLoop}>
              <Icon name={looping ? "stop" : "loop"} size={20} /> {looping ? "Parar bucle" : "Línea en bucle"}
            </button>
          ) : (
            song.youtubeId && (
              <p className="self-center text-[14px] text-muted">
                Sincroniza la letra (junto al vídeo) para repetir esta línea en bucle.
              </p>
            )
          )}
          <span className="inline-flex items-center gap-2 text-[15px] text-muted">
            <SpeakText text={line.en} voice={ai.voice} label="Escuchar la línea con la voz del tutor" /> Voz del tutor, sin música
          </span>
        </div>
        {looping && <p className="mt-2 text-[14px] text-muted">Pon «Lenta» en el reproductor si va muy rápido.</p>}
      </div>

      {recordingSupported() && (
        <div className="mt-4">
          {recording ? (
            <button type="button" className="btn bg-bad text-white hover:bg-bad/85" onClick={stopRecording}>
              <Icon name="stop" size={20} /> Parar y comparar
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={startRecording}>
              <Icon name="speak" size={20} /> Grábate cantándola
            </button>
          )}
          {error && <p className="mt-2 text-[14px] font-semibold text-bad">{error}</p>}
          {take && (
            <div className="mt-3">
              <audio controls src={take.url} className="w-full max-w-md" aria-label="Tu grabación" />
              {take.pending ? (
                <p className="mt-2 text-[14px] text-muted">Escuchando lo que dijiste…</p>
              ) : (
                take.heard != null && <WordMatch line={line.en} heard={take.heard} />
              )}
            </div>
          )}
        </div>
      )}

      <div className="mt-6">
        <StepDone
          onClick={() => {
            complete("sing");
            onNext();
          }}
        >
          Cantada: a por las expresiones
        </StepDone>
      </div>
    </div>
  );
}
