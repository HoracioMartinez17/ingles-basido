// VIEW: Tarjeta del modo repaso (flashcard): frase, pronunciación y significado al destapar.
import { useFavorites } from "../context/FavoritesContext";
import AudioPlayer from "./AudioPlayer";
import Icon from "./ui/Icon";

export default function StudyCard({ phrase, showMeaning, reviewInfo, onToggleMeaning }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isFav = isFavorite(phrase.id);

  return (
    <div className="card relative flex min-h-[22rem] flex-col items-center justify-center px-5 py-10 text-center sm:px-10">
      <button
        type="button"
        onClick={() => toggleFavorite(phrase)}
        className={`absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full hover:bg-sunken ${
          isFav ? "text-a2" : "text-muted/50"
        }`}
        aria-pressed={isFav}
        aria-label={isFav ? "Quitar de favoritos" : "Añadir a favoritos"}
      >
        <Icon name="star" filled={isFav} />
      </button>

      <h2 className="text-[30px] font-extrabold leading-tight sm:text-[40px]">{phrase.english}</h2>
      {phrase.pronunciation && (
        <p className="mt-3 flex items-center gap-2 text-[17px] text-muted">
          <Icon name="speak" size={18} /> {phrase.pronunciation}
        </p>
      )}
      {phrase.audio && (
        <div className="mt-5">
          <AudioPlayer audioUrl={phrase.audio} phraseText={phrase.english} />
        </div>
      )}

      {showMeaning ? (
        <div className="mt-8 w-full max-w-md border-t border-line pt-6">
          <p className="label">Significa</p>
          <p className="mt-1 text-[22px] font-bold text-a1">{phrase.spanish}</p>
          {phrase.tip && (
            <p className="mt-4 flex gap-2 rounded-xl bg-a2-soft px-3 py-2 text-left text-[15px]">
              <Icon name="bulb" size={18} className="mt-0.5 text-warn" />
              {phrase.tip}
            </p>
          )}
        </div>
      ) : (
        <button type="button" onClick={onToggleMeaning} className="btn-ink mt-8">
          <Icon name="eye" size={20} /> Mostrar significado
        </button>
      )}

      {reviewInfo?.lastGrade ? (
        <p className="mt-6 text-[13px] text-muted">Última respuesta: {reviewInfo.lastGrade}</p>
      ) : null}
    </div>
  );
}
