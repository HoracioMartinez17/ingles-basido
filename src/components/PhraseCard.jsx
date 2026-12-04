// VIEW: Una frase del vocabulario: inglés, español, pronunciación, truco y audio.
import { useFavorites } from "../context/FavoritesContext";
import AudioPlayer from "./AudioPlayer";
import Icon from "./ui/Icon";

export default function PhraseCard({ phrase }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(phrase.id);

  return (
    <article className="card p-5">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <h2 className="text-[19px] font-bold leading-snug">{phrase.english}</h2>
          <p className="mt-1 text-ink/80">{phrase.spanish}</p>
          {phrase.pronunciation && (
            <p className="mt-1 flex items-center gap-1.5 text-[14px] text-muted">
              <Icon name="speak" size={16} /> {phrase.pronunciation}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => toggleFavorite(phrase)}
          className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-sunken ${
            isFav ? "text-a2" : "text-muted/50"
          }`}
          aria-pressed={isFav}
          aria-label={isFav ? "Quitar de favoritos" : "Añadir a favoritos"}
        >
          <Icon name="star" filled={isFav} />
        </button>
      </div>

      {phrase.tip && (
        <p className="mt-3 flex gap-2 rounded-xl bg-a2-soft px-3 py-2 text-[14px]">
          <Icon name="bulb" size={18} className="mt-0.5 text-warn" />
          {phrase.tip}
        </p>
      )}

      {phrase.audio && (
        <div className="mt-4">
          <AudioPlayer audioUrl={phrase.audio} phraseText={phrase.english} />
        </div>
      )}
    </article>
  );
}
