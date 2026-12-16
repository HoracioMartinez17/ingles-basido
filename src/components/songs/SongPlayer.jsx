// VIEW: Vídeo de YouTube de la canción con velocidad y estado de la sincronización.
import { useState } from "react";
import Icon from "../ui/Icon";
import { formatTime } from "../../lib/songStore";

const RATES = [0.75, 1];

export default function SongPlayer({ song, yt, synced, big, onToggleSize, onSync, onEdit }) {
  const [rate, setRate] = useState(1);

  if (!song.youtubeId) {
    return (
      <div className="card p-5">
        <p className="font-bold">Sin vídeo</p>
        <p className="mt-1 text-[15px] text-muted">
          Pon la canción en tu reproductor favorito o añade el enlace de YouTube para escucharla aquí, repetir
          líneas en bucle y que los huecos se paren solos.
        </p>
        <button type="button" className="btn-quiet mt-4" onClick={onEdit}>
          <Icon name="plus" size={20} /> Añadir enlace
        </button>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="relative aspect-video w-full bg-ink">
        <div ref={yt.mountRef} className="absolute inset-0 [&>iframe]:h-full [&>iframe]:w-full" />
      </div>
      {yt.error ? (
        <p className="p-4 text-[15px] font-semibold text-bad" role="alert">
          {yt.error}
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-2 p-3">
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-ground disabled:opacity-40"
            onClick={yt.controls.toggle}
            disabled={!yt.ready}
            aria-label={yt.playing ? "Pausa" : "Reproducir"}
          >
            <Icon name={yt.playing ? "pause" : "play"} size={18} filled={!yt.playing} strokeWidth={yt.playing ? 3 : 2} />
          </button>
          <span className="w-12 text-[14px] font-semibold tabular-nums text-muted">{formatTime(yt.time)}</span>
          <div className="flex gap-1" role="group" aria-label="Velocidad">
            {RATES.map((r) => (
              <button
                key={r}
                type="button"
                className={`chip min-h-[36px] px-3 ${rate === r ? "chip-on" : ""}`}
                aria-pressed={rate === r}
                onClick={() => {
                  setRate(r);
                  yt.controls.setRate(r);
                }}
              >
                {r === 1 ? "Normal" : "Lenta"}
              </button>
            ))}
          </div>
          <button type="button" className="chip ml-auto hidden min-h-[36px] px-3 lg:inline-flex" onClick={onToggleSize}>
            {big ? "Vídeo al lado" : "Vídeo grande"}
          </button>
          <button type="button" className="link text-[14px]" onClick={onSync}>
            {synced ? "Ajustar sincronía" : "Sincronizar letra"}
          </button>
        </div>
      )}
    </div>
  );
}
