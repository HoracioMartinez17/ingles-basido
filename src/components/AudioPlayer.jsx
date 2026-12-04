// VIEW: Reproductor de audio compacto: reproducir y velocidad.
// Usa el MP3 indicado, o el generado para el texto (src/data/audioManifest.json),
// o la voz del navegador si todavía no hay archivo.
import { useId, useState } from "react";
import Icon from "./ui/Icon";
import { play, stop } from "../lib/player";
import { usePlayingToken } from "./SpeakButton";

const SPEED_OPTIONS = [0.75, 0.85, 1, 1.15, 1.25];

export default function AudioPlayer({ audioUrl, phraseText, speaker }) {
  const token = useId();
  const isPlaying = usePlayingToken() === token;
  const [playbackRate, setPlaybackRate] = useState(0.85);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);

  const url =
    audioUrl && audioUrl.startsWith("./audio/") ? audioUrl.replace("./audio/", "/audio/") : audioUrl;
  const canPlay = Boolean(url || phraseText);

  const handlePlayPause = () => {
    if (!canPlay) return;
    if (isPlaying) stop();
    else play(phraseText, { url, speaker, rate: playbackRate, token });
  };

  return (
    <div className="flex w-fit items-center gap-1 rounded-full bg-sunken p-1">
      <button
        type="button"
        onClick={handlePlayPause}
        disabled={!canPlay}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-ground transition-opacity disabled:opacity-40"
        aria-label={canPlay ? (isPlaying ? "Pausar" : "Escuchar") : "Sin audio"}
      >
        <Icon name={isPlaying ? "pause" : "play"} size={18} filled={!isPlaying} strokeWidth={isPlaying ? 3 : 2} />
      </button>

      <div className="relative">
        <button
          type="button"
          onClick={() => setShowSpeedMenu(!showSpeedMenu)}
          disabled={!canPlay}
          className="h-11 rounded-full px-3 text-[14px] font-bold tabular-nums text-ink hover:bg-line disabled:opacity-40"
          aria-label="Cambiar velocidad"
        >
          {playbackRate}×
        </button>
        {showSpeedMenu && (
          <div className="absolute left-0 top-12 z-10 flex gap-1 rounded-full border border-line bg-surface p-1 shadow-lift">
            {SPEED_OPTIONS.map((speed) => (
              <button
                type="button"
                key={speed}
                onClick={() => {
                  setPlaybackRate(speed);
                  setShowSpeedMenu(false);
                }}
                className={`h-9 rounded-full px-3 text-[13px] font-bold tabular-nums ${
                  playbackRate === speed ? "bg-ink text-ground" : "text-ink hover:bg-sunken"
                }`}
              >
                {speed}×
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
