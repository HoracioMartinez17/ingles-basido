// SCREEN: Pantalla de favoritos
import { useFavorites } from "../context/FavoritesContext";
import Navigation from "../components/Navigation";
import PhraseCard from "../components/PhraseCard";
import { Link } from "react-router-dom";
import Icon from "../components/ui/Icon";
import PageHeader from "../components/ui/PageHeader";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div>
      <Navigation />
      <main className="page">
        <PageHeader
          title="Favoritos"
          lead={
            favorites.length
              ? `${favorites.length} ${favorites.length === 1 ? "frase guardada" : "frases guardadas"} para tener a mano.`
              : "Las frases que marques con la estrella aparecerán aquí."
          }
        />
        {favorites.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2">
            {favorites.map((phrase) => (
              <PhraseCard key={phrase.id} phrase={phrase} />
            ))}
          </div>
        ) : (
          <div className="card flex flex-col items-center p-10 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-a2-soft text-a2">
              <Icon name="star" size={30} filled />
            </span>
            <p className="mt-4 text-[18px] font-bold">Aún no tienes favoritos</p>
            <p className="mt-1 max-w-sm text-muted">
              Toca la estrella de cualquier frase para guardarla aquí.
            </p>
            <Link to="/phrases" className="btn-ink mt-6">
              Ver todas las frases
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
