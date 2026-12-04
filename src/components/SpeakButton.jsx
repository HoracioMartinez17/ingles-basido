// VIEW: Botón pequeño de "escuchar" para una línea en inglés (diálogos, piezas, ejemplos).
import { useEffect, useId, useState } from "react";
import Icon from "./ui/Icon";
import { getRate, play, stop, subscribe, subscribeRate } from "../lib/player";

export function usePlayingToken() {
  const [token, setToken] = useState(null);
  useEffect(() => subscribe(setToken), []);
  return token;
}

export function usePlaybackRate() {
  const [rate, setRateState] = useState(getRate);
  useEffect(() => subscribeRate(setRateState), []);
  return rate;
}

export default function SpeakButton({ text, speaker, url, className = "", label }) {
  const token = useId();
  const playing = usePlayingToken() === token;
  if (!text) return null;
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        if (playing) stop();
        else play(text, { speaker, url, token });
      }}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink/10 text-current transition-colors hover:bg-ink/20 ${className}`}
      aria-label={playing ? "Parar" : label || `Escuchar: ${text}`}
    >
      <Icon name={playing ? "pause" : "play"} size={15} filled={!playing} strokeWidth={playing ? 3 : 2} />
    </button>
  );
}
