// VIEW: Añadir o editar una canción. La letra se pega a mano y se queda en este navegador.
import { useState } from "react";
import Icon from "../ui/Icon";
import {
  lyricsToText,
  newSongId,
  parseLyrics,
  parseYouTubeId,
  translationToText,
} from "../../lib/songStore";

export default function SongForm({ song, onSave, onCancel }) {
  const [title, setTitle] = useState(song?.title || "");
  const [artist, setArtist] = useState(song?.artist || "");
  const [link, setLink] = useState(song?.youtubeId ? `https://youtu.be/${song.youtubeId}` : "");
  const [lyrics, setLyrics] = useState(song ? lyricsToText(song.lines) : "");
  const [translation, setTranslation] = useState(song ? translationToText(song.lines) : "");
  const [showTranslation, setShowTranslation] = useState(Boolean(song && translationToText(song.lines)));
  const [error, setError] = useState(null);

  const youtubeId = parseYouTubeId(link);
  const parsed = parseLyrics(lyrics, showTranslation ? translation : "");

  const submit = (event) => {
    event.preventDefault();
    if (!title.trim()) return setError("Ponle un título a la canción.");
    if (link.trim() && !youtubeId) return setError("Ese enlace no parece de YouTube. Puedes dejarlo vacío.");
    if (parsed.lines.length < 2) return setError("Pega la letra en inglés (al menos un par de líneas).");
    // Al editar se conservan expresiones, notas y días; la gramática se recalcula si cambia la letra
    const sameLyrics = song && song.lines.map((l) => l.en).join("\n") === parsed.lines.map((l) => l.en).join("\n");
    onSave({
      id: song?.id || newSongId(),
      createdAt: song?.createdAt || Date.now(),
      expressions: song?.expressions || [],
      grammar: sameLyrics ? song?.grammar || [] : [],
      days: song?.days || {},
      title: title.trim(),
      artist: artist.trim(),
      youtubeId: youtubeId || null,
      lines: parsed.lines,
    });
  };

  return (
    <form onSubmit={submit} className="card grid gap-5 p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="label">Canción</span>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="The Winner Takes It All" />
        </label>
        <label className="grid gap-1">
          <span className="label">Artista (opcional)</span>
          <input className="input" value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="ABBA" />
        </label>
      </div>
      <label className="grid gap-1">
        <span className="label">Enlace de YouTube (opcional)</span>
        <input
          className="input"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=…"
          inputMode="url"
        />
        <span className="text-[13px] text-muted">
          {link.trim()
            ? youtubeId
              ? "Vídeo encontrado: sonará aquí mismo."
              : "No reconozco ese enlace."
            : "Con el vídeo puedes escuchar, sincronizar la letra y repetir líneas en bucle."}
        </span>
      </label>
      <label className="grid gap-1">
        <span className="label">Letra en inglés</span>
        <textarea
          className="input min-h-[220px] font-mono text-[15px] leading-relaxed"
          value={lyrics}
          onChange={(e) => setLyrics(e.target.value)}
          placeholder={"Pega aquí la letra, una línea por verso.\nSi la copias en formato LRC ([00:12.30] …) ya vendrá sincronizada."}
          spellCheck={false}
        />
        <span className="text-[13px] text-muted">
          {parsed.lines.length
            ? `${parsed.lines.length} líneas${parsed.lines.some((l) => l.t != null) ? " · con tiempos" : ""}. Se guarda solo en este navegador.`
            : "Se guarda solo en este navegador: no se sube a ningún sitio."}
        </span>
      </label>

      {showTranslation ? (
        <label className="grid gap-1">
          <span className="label">Traducción al español (opcional, una línea por cada verso)</span>
          <textarea
            className="input min-h-[160px] text-[15px] leading-relaxed"
            value={translation}
            onChange={(e) => setTranslation(e.target.value)}
            placeholder="La misma cantidad de líneas que la letra en inglés."
          />
          {parsed.spanishMismatch && (
            <span className="text-[13px] text-warn">
              La traducción no tiene las mismas líneas que la letra: algunas no cuadrarán.
            </span>
          )}
        </label>
      ) : (
        <button type="button" className="link justify-self-start" onClick={() => setShowTranslation(true)}>
          Añadir también la traducción (opcional)
        </button>
      )}

      {error && (
        <p className="rounded-xl bg-bad-soft px-4 py-3 text-[15px] font-semibold text-bad" role="alert">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn-primary">
          <Icon name="check" size={20} /> {song ? "Guardar cambios" : "Guardar canción"}
        </button>
        {onCancel && (
          <button type="button" className="btn-quiet" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
