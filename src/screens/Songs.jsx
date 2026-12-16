// SCREEN: Aprender con canciones. Biblioteca de tus canciones y el método en 5 pasos.
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navigation from "../components/Navigation";
import PageHeader from "../components/ui/PageHeader";
import Icon from "../components/ui/Icon";
import SongScene from "../components/illustrations/SongScene";
import SongForm from "../components/songs/SongForm";
import { METHOD_STEPS, listSongs, practiceDays, saveSong, todayKey } from "../lib/songStore";

function SongRow({ song }) {
  const days = practiceDays(song);
  const today = song.days?.[todayKey()] || {};
  const doneToday = METHOD_STEPS.filter((s) => today[s.id]).length;
  return (
    <Link to={`/canciones/${song.id}`} className="card flex items-center gap-4 p-4 transition-colors hover:border-ink/40">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-a2-soft text-ink">
        <Icon name="music" />
      </span>
      <span className="flex-1">
        <span className="block font-bold">{song.title}</span>
        <span className="block text-[15px] text-muted">
          {[
            song.artist,
            days.length ? `${days.length} ${days.length === 1 ? "día" : "días"} practicada` : "Sin empezar",
            song.expressions?.length ? `${song.expressions.length} expresiones` : null,
            doneToday ? `hoy ${doneToday}/5` : null,
          ]
            .filter(Boolean)
            .join(" · ")}
        </span>
      </span>
      <Icon name="arrowRight" size={20} className="text-muted" />
    </Link>
  );
}

export default function Songs() {
  const navigate = useNavigate();
  const [songs] = useState(listSongs);
  const [adding, setAdding] = useState(false);
  const [saveError, setSaveError] = useState(null);

  const save = (song) => {
    if (!saveSong(song)) {
      setSaveError("No se pudo guardar: el almacenamiento del navegador está lleno o bloqueado.");
      return;
    }
    navigate(`/canciones/${song.id}`);
  };

  return (
    <div>
      <Navigation />
      <main className="page">
        <PageHeader
          title="Aprender con canciones"
          lead="Elige una canción que te guste, pega su letra y conviértela en práctica: escuchar, completar huecos, cantar y quedarte con sus expresiones."
          art={
            <div className="aspect-[320/200] overflow-hidden rounded-xl2 border border-line">
              <SongScene />
            </div>
          }
        />

        <section aria-labelledby="mis-canciones">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="mis-canciones" className="text-[22px] font-extrabold">
              Tus canciones
            </h2>
            {!adding && (
              <button type="button" className="btn-primary" onClick={() => setAdding(true)}>
                <Icon name="plus" size={20} /> Añadir canción
              </button>
            )}
          </div>

          {adding && (
            <div className="mt-4">
              <SongForm onSave={save} onCancel={() => setAdding(false)} />
              {saveError && <p className="mt-3 text-[15px] font-semibold text-bad">{saveError}</p>}
            </div>
          )}

          {songs.length > 0 ? (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {songs.map((song) => (
                <li key={song.id}>
                  <SongRow song={song} />
                </li>
              ))}
            </ul>
          ) : (
            !adding && (
              <div className="card mt-4 p-5 text-muted sm:p-6">
                <p className="font-bold text-ink">Aún no tienes canciones.</p>
                <p className="mt-1">
                  Busca la letra de una canción que te guste (mejor si es lenta y clara), cópiala y pégala aquí. Si
                  añades el enlace de YouTube, sonará dentro de la app.
                </p>
              </div>
            )
          )}
          <p className="mt-3 flex items-center gap-2 text-[14px] text-muted">
            <Icon name="lock" size={16} /> Las letras se guardan solo en este navegador. No se suben a ningún sitio.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="metodo">
          <h2 id="metodo" className="text-[22px] font-extrabold">
            El método, en 5 pasos
          </h2>
          <p className="mt-1 max-w-2xl text-muted">
            Una canción da para varios días. Repite la misma 3 a 5 días seguidos: cada vez entenderás más sin
            mirar la letra, y las expresiones pasan a tus repasos de «Hoy».
          </p>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {METHOD_STEPS.map((step, i) => (
              <li key={step.id} className="card flex gap-3 p-4 lg:block">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-[14px] font-extrabold text-ground">
                  {i + 1}
                </span>
                <span className="block lg:mt-3">
                  <span className="block font-bold">{step.title}</span>
                  <span className="block text-[15px] text-muted">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
