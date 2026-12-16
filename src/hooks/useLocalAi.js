// HOOK: IA local (la misma que usa "Hablar") para pantallas que solo necesitan texto.
// Si no está encendida, la pantalla sigue funcionando sin ella.
import { useCallback, useEffect, useMemo, useState } from "react";
import { chatJson, detectTutor, loadSettings, pickModel } from "../lib/tutor";

export function useLocalAi() {
  const settings = useMemo(() => loadSettings(), []);
  const [status, setStatus] = useState({ mode: "checking", models: [] });

  const check = useCallback(async () => {
    setStatus((s) => ({ ...s, mode: "checking" }));
    setStatus(await detectTutor(settings));
  }, [settings]);

  useEffect(() => {
    check();
  }, [check]);

  const model = pickModel(status.models || [], settings.model);
  const ready = (status.mode === "server" || status.mode === "direct") && status.ollama && Boolean(model);

  const ask = useCallback(
    (messages, schema, options = {}) => chatJson({ base: status.base, model, messages, schema, ...options }),
    [status.base, model],
  );

  return {
    status,
    ready,
    model,
    level: settings.level || "A2",
    check,
    ask,
    voice: { base: status.mode === "server" ? status.base : null, tts: Boolean(status.tts), stt: Boolean(status.stt) },
  };
}
