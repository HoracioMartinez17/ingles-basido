// SCREEN: Pantalla de lista de todas las frases con paginación
import { useState, useMemo } from "react";
import Navigation from "../components/Navigation";
import PhraseCard from "../components/PhraseCard";
import phrases from "../data/phrases";
import Icon from "../components/ui/Icon";
import PageHeader from "../components/ui/PageHeader";

const ITEMS_PER_PAGE = 20;

export default function Phrases() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPhrases = useMemo(
    () =>
      phrases.filter(
        (phrase) =>
          phrase.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
          phrase.spanish.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    [searchTerm],
  );

  const totalPages = Math.ceil(filteredPhrases.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedPhrases = filteredPhrases.slice(startIndex, endIndex);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  return (
    <div>
      <Navigation />
      <main className="page">
        <PageHeader
          title="Frases"
          lead="Todo el vocabulario del curso, con pronunciación y audio. Marca con la estrella las que quieras tener a mano."
        />

        <div className="relative mb-4">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <label htmlFor="phrase-search" className="sr-only">Buscar frases</label>
          <input
            id="phrase-search"
            type="search"
            placeholder="Busca en inglés o en español"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="input pl-12"
          />
        </div>

        <p className="mb-5 text-[15px] text-muted">
          {filteredPhrases.length === 0
            ? "Ninguna frase"
            : `${startIndex + 1}–${Math.min(endIndex, filteredPhrases.length)} de ${filteredPhrases.length} frases`}
          {totalPages > 1 && ` · página ${currentPage} de ${totalPages}`}
        </p>

        {paginatedPhrases.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2">
            {paginatedPhrases.map((phrase) => (
              <PhraseCard key={phrase.id} phrase={phrase} />
            ))}
          </div>
        ) : (
          <div className="card p-8 text-center">
            <p className="font-bold">No hay frases con «{searchTerm}»</p>
            <p className="mt-1 text-muted">Prueba con otra palabra, en inglés o en español.</p>
          </div>
        )}

        {totalPages > 1 && (
          <nav className="mt-8 flex flex-wrap items-center justify-center gap-2" aria-label="Páginas">
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="btn-quiet px-4"
              aria-label="Página anterior"
            >
              <Icon name="arrowLeft" size={20} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                type="button"
                key={page}
                onClick={() => handlePageChange(page)}
                aria-current={currentPage === page ? "page" : undefined}
                className={`h-11 w-11 rounded-full font-bold ${
                  currentPage === page ? "bg-ink text-ground" : "text-ink hover:bg-sunken"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="btn-quiet px-4"
              aria-label="Página siguiente"
            >
              <Icon name="arrowRight" size={20} />
            </button>
          </nav>
        )}
      </main>
    </div>
  );
}
