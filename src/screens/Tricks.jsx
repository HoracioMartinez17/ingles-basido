// SCREEN: Pantalla de trucos gramaticales de aprendizaje rápido
import { useState, useMemo } from "react";
import Navigation from "../components/Navigation";
import TrickCard from "../components/TrickCard";
import tricks from "../data/tricks";
import Icon from "../components/ui/Icon";
import PageHeader from "../components/ui/PageHeader";

export default function Tricks() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { id: "all", label: "Todos" },
    { id: "grammar", label: "Tiempos verbales" },
    { id: "service", label: "Servicio al cliente" },
    { id: "hotel", label: "Hotel" },
  ];

  const filteredTricks = useMemo(
    () =>
      tricks
        .filter((trick) =>
          selectedCategory === "all" ? true : trick.category === selectedCategory,
        )
        .filter(
          (trick) =>
            trick.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            trick.explanation.toLowerCase().includes(searchTerm.toLowerCase()),
        ),
    [selectedCategory, searchTerm],
  );

  return (
    <div>
      <Navigation />
      <main className="page">
        <PageHeader
          title="Trucos"
          lead="Patrones que los nativos usan sin pensar. Aprende uno, úsalo en tu próxima frase y pasa al siguiente."
        />

        <div className="relative mb-4">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <label htmlFor="trick-search" className="sr-only">Buscar trucos</label>
          <input
            id="trick-search"
            type="search"
            placeholder="Buscar trucos"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-12"
          />
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              aria-pressed={selectedCategory === cat.id}
              className={`chip ${selectedCategory === cat.id ? "chip-on" : ""}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {filteredTricks.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {filteredTricks.map((trick) => (
              <TrickCard key={trick.id} trick={trick} />
            ))}
          </div>
        ) : (
          <div className="card p-10 text-center">
            <p className="font-bold">No hay trucos con esa búsqueda.</p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
              }}
              className="btn-quiet mt-4"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
