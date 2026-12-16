// VIEW: Sincronizar la letra con el vídeo a golpe de botón (o barra espaciadora):
// pulsas justo cuando empieza cada línea. Con eso funcionan el bucle y la pausa automática.
import { useEffect, useState } from "react";
import Icon from "../ui/Icon";
import { formatTime } from "../../lib/songStore";

const REACTION = 0.25; // se pulsa un pelín tarde: se adelanta un cuarto de segundo

export default function SyncPanel({ song, update, yt, onClose }) {
  const firstMissing = song.lines.findIndex((l) => l.t == null);
  const [index, setIndex] = useState(firstMissing >= 0 ? firstMissing : 0);
  const done = index >= song.lines.length;

  const mark = () => {
    if (done) return;
    const t = Math.max(0, Math.round((yt.controls.getTime() - REACTION) * 100) / 100);
    const i = index;
    update((s) => ({ ...s, lines: s.lines.map((l, j) => (j === i ? { ...l, t } : l)) }));
    setIndex(i + 1);
  };

  const undo = () => {
    if (index === 0) return;
    const prev = index - 1;
    const back = song.lines[prev - 1]?.t ?? 0;
    setIndex(prev);
    yt.controls.seek(Math.max(0, back - 1));
  };

  const restart = () => {
    setIndex(0);
    yt.controls.seek(0);
  };

  useEffect(() => {
    const onKey = (event) => {
      if (event.code !== "Space" || /INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement?.tagName || "")) return;
      event.preventDefault();
      mark();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-bold">Sincronizar letra</p>
        <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-sunken" onClick={onClose} aria-label="Cerrar">
          <Icon name="close" size={18} />
        </button>
      </div>
      <p className="mt-1 text-[14px] text-muted">
        Dale a reproducir y pulsa el botón (o la barra espaciadora) justo cuando empiece cada línea.
      </p>
      {done ? (
        <p className="mt-4 rounded-xl bg-ok-soft p-3 font-semibold text-ok">¡Hecho! Ya puedes repetir líneas en bucle.</p>
      ) : (
        <>
          {index > 0 && <p className="mt-3 truncate text-[14px] text-muted">{song.lines[index - 1].en}</p>}
          <button type="button" className="btn-primary mt-2 h-auto w-full whitespace-normal py-3 text-left" onClick={mark} disabled={!yt.ready}>
            <span className="flex-1">
              <span className="block text-[13px] font-semibold opacity-80">
                Línea {index + 1} de {song.lines.length} · empieza ya
              </span>
              {song.lines[index].en}
            </span>
          </button>
          {song.lines[index + 1] && <p className="mt-2 truncate text-[14px] text-muted">{song.lines[index + 1].en}</p>}
        </>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="chip" onClick={undo} disabled={index === 0}>
          Deshacer
        </button>
        <button type="button" className="chip" onClick={restart}>
          Desde el principio
        </button>
        <span className="ml-auto self-center text-[13px] tabular-nums text-muted">{formatTime(yt.time)}</span>
      </div>
    </div>
  );
}
