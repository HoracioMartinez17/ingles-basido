// VIEW: Reproductor de audio compacto: reproducir y velocidad
import { useEffect, useState, useRef } from "react";
import Icon from "./ui/Icon";

export default function AudioPlayer({ audioUrl, phraseText }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(0.85);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const audioRef = useRef(null);

  const normalizedAudioUrl =
    audioUrl && audioUrl.startsWith("./audio/")
      ? audioUrl.replace("./audio/", "/audio/")
      : audioUrl;

  const SPEED_OPTIONS = [0.75, 0.85, 1, 1.15, 1.25];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const handlePlayPause = async () => {
    if (!normalizedAudioUrl) return;

    try {
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
      } else {
        setIsLoading(true);
        if (
          audioRef.current?.src !==
          new URL(normalizedAudioUrl, window.location.origin).href
        ) {
          audioRef.current.src = normalizedAudioUrl;
        }
        if (audioRef.current) {
          audioRef.current.playbackRate = playbackRate;
        }
        await audioRef.current?.play();
        setIsPlaying(true);
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error reproduciendo audio:", error);
      setIsLoading(false);
      setIsPlaying(false);
    }
  };

  const handleAudioEnd = () => {
    setIsPlaying(false);
  };

  return (
    <div className="flex w-fit items-center gap-1 rounded-full bg-sunken p-1">
      <button
        type="button"
        onClick={handlePlayPause}
        disabled={!normalizedAudioUrl || isLoading}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-ground transition-opacity disabled:opacity-40"
        aria-label={normalizedAudioUrl ? (isPlaying ? "Pausar" : "Escuchar") : "Sin audio"}
      >
        {isLoading ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-ground border-t-transparent" />
        ) : (
          <Icon name={isPlaying ? "pause" : "play"} size={18} filled={!isPlaying} strokeWidth={isPlaying ? 3 : 2} />
        )}
      </button>

      <div className="relative">
        <button
          type="button"
          onClick={() => setShowSpeedMenu(!showSpeedMenu)}
          disabled={!normalizedAudioUrl}
          className="h-11 rounded-full px-3 text-[14px] font-bold tabular-nums text-ink hover:bg-line disabled:opacity-40"
          aria-label="Cambiar velocidad"
          aria-expanded={showSpeedMenu}
        >
          {playbackRate}×
        </button>
        {showSpeedMenu && (
          <div className="absolute left-0 top-12 z-10 grid w-20 gap-1 rounded-2xl border border-line bg-surface p-1 shadow-lift">
            {SPEED_OPTIONS.map((speed) => (
              <button
                type="button"
                key={speed}
                onClick={() => {
                  setPlaybackRate(speed);
                  setShowSpeedMenu(false);
                }}
                className={`h-9 rounded-xl px-3 text-[14px] font-bold tabular-nums ${
                  playbackRate === speed ? "bg-ink text-ground" : "text-ink hover:bg-sunken"
                }`}
              >
                {speed}×
              </button>
            ))}
          </div>
        )}
      </div>

      <audio
        ref={audioRef}
        preload="none"
        onLoadedMetadata={() => {
          if (audioRef.current) {
            audioRef.current.playbackRate = playbackRate;
          }
        }}
        onEnded={handleAudioEnd}
        onError={() => {
          console.error("Error cargando el audio:", normalizedAudioUrl);
          setIsPlaying(false);
          setIsLoading(false);
        }}
      />
    </div>
  );
}
