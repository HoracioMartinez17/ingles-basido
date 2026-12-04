// SCREEN: Repasar: flashcards con repetición espaciada por mazos
import { useEffect, useMemo, useState } from "react";
import Navigation from "../components/Navigation";
import StudyCard from "../components/StudyCard";
import { useSpacedRepetition } from "../hooks/useSpacedRepetition";
import phrases from "../data/phrases";
import studyDecks from "../data/studyDecks";
import Icon from "../components/ui/Icon";
import PageHeader from "../components/ui/PageHeader";

const DECK_STORAGE_KEY = "english-waiter-selected-deck";
const ADVANCED_SUBDECK_STORAGE_KEY = "english-waiter-selected-advanced-subdeck";

export default function Study() {
  const [selectedDeckId, setSelectedDeckId] = useState("basics");
  const [selectedAdvancedSubdeckId, setSelectedAdvancedSubdeckId] = useState("service");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const storedDeckId = window.localStorage.getItem(DECK_STORAGE_KEY);
    if (storedDeckId) {
      setSelectedDeckId(storedDeckId);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(DECK_STORAGE_KEY, selectedDeckId);
  }, [selectedDeckId]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedSubdeckId = window.localStorage.getItem(ADVANCED_SUBDECK_STORAGE_KEY);
    if (storedSubdeckId) {
      setSelectedAdvancedSubdeckId(storedSubdeckId);
    }
  }, []);

  const activeDeck = useMemo(
    () => studyDecks.find((deck) => deck.id === selectedDeckId) || studyDecks[0],
    [selectedDeckId],
  );

  useEffect(() => {
    if (selectedDeckId !== "advanced") return;

    const availableSubdecks = activeDeck?.subdecks || [];
    if (!availableSubdecks.length) return;

    const subdeckExists = availableSubdecks.some(
      (subdeck) => subdeck.id === selectedAdvancedSubdeckId,
    );

    if (!subdeckExists) {
      setSelectedAdvancedSubdeckId(
        activeDeck.defaultSubdeckId || availableSubdecks[0].id,
      );
    }
  }, [activeDeck, selectedDeckId, selectedAdvancedSubdeckId]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (selectedDeckId !== "advanced") return;
    window.localStorage.setItem(ADVANCED_SUBDECK_STORAGE_KEY, selectedAdvancedSubdeckId);
  }, [selectedDeckId, selectedAdvancedSubdeckId]);

  const deckPhrases = useMemo(
    () =>
      phrases.filter((phrase) => {
        if (selectedDeckId === "basics") {
          return !phrase.deck;
        }

        if (selectedDeckId === "advanced") {
          if (phrase.deck !== "advanced") return false;
          if (selectedAdvancedSubdeckId === "general")
            return !phrase.subdeck || phrase.subdeck === "general";
          return phrase.subdeck === selectedAdvancedSubdeckId;
        }

        return phrase.deck === selectedDeckId;
      }),
    [selectedDeckId, selectedAdvancedSubdeckId],
  );

  const study = useSpacedRepetition(deckPhrases);

  if (!study.studyPhrase) {
    return (
      <div>
        <Navigation />
        <main className="page">
          <p className="text-muted">Cargando tarjetas…</p>
        </main>
      </div>
    );
  }

  const GRADES = [
    { grade: 2, en: "Again", es: "Repetir pronto", cls: "bg-bad-soft text-bad" },
    { grade: 3, en: "Hard", es: "Me costó", cls: "bg-warn-soft text-warn" },
    { grade: 4, en: "Good", es: "Bien", cls: "bg-ok-soft text-ok" },
    { grade: 5, en: "Easy", es: "Muy fácil", cls: "bg-brand-soft text-brand-ink" },
  ];

  return (
    <div>
      <Navigation />
      <main className="page">
        <PageHeader
          title="Repasar"
          lead="Tarjetas con repetición espaciada: vuelven más a menudo las que te cuestan. Lo que falles en el examen o en la sesión aparece aquí."
        />

        <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {studyDecks.map((deck) => (
            <button
              type="button"
              key={deck.id}
              onClick={() => setSelectedDeckId(deck.id)}
              aria-pressed={selectedDeckId === deck.id}
              title={deck.description}
              className={`chip shrink-0 ${selectedDeckId === deck.id ? "chip-on" : ""}`}
            >
              {deck.name}
            </button>
          ))}
        </div>

        {selectedDeckId === "advanced" && activeDeck?.subdecks?.length ? (
          <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {activeDeck.subdecks.map((subdeck) => (
              <button
                type="button"
                key={subdeck.id}
                onClick={() => setSelectedAdvancedSubdeckId(subdeck.id)}
                aria-pressed={selectedAdvancedSubdeckId === subdeck.id}
                className={`h-9 shrink-0 rounded-full px-3 text-[14px] font-semibold ${
                  selectedAdvancedSubdeckId === subdeck.id
                    ? "bg-brand-soft text-brand-ink"
                    : "text-muted hover:bg-sunken"
                }`}
              >
                {subdeck.name}
              </button>
            ))}
          </div>
        ) : null}

        <dl className="mb-6 grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-brand-soft p-4">
            <dt className="text-[13px] font-semibold text-brand-ink">Para hoy</dt>
            <dd className="text-[26px] font-extrabold leading-tight tabular-nums">{study.dueCount}</dd>
          </div>
          <div className="rounded-2xl bg-sunken p-4">
            <dt className="text-[13px] font-semibold text-muted">En el mazo</dt>
            <dd className="text-[26px] font-extrabold leading-tight tabular-nums">{study.totalPhrases}</dd>
          </div>
          <div className="rounded-2xl bg-sunken p-4">
            <dt className="text-[13px] font-semibold text-muted">Intervalo</dt>
            <dd className="text-[26px] font-extrabold leading-tight tabular-nums">
              {study.studyCard?.interval ?? 0}
              <span className="text-[15px] font-semibold text-muted"> d</span>
            </dd>
          </div>
        </dl>

        <StudyCard
          phrase={study.studyPhrase}
          showMeaning={study.showMeaning}
          reviewInfo={study.studyCard}
          onToggleMeaning={() => study.setShowMeaning(!study.showMeaning)}
        />

        <div className="mt-6">
          <p className="mb-3 font-bold">¿Qué tal la recordaste?</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {GRADES.map((g) => (
              <button
                type="button"
                key={g.grade}
                onClick={() => study.gradePhrase(g.grade)}
                className={`rounded-2xl px-4 py-3 text-left transition-opacity hover:opacity-80 ${g.cls}`}
              >
                <span className="block text-[17px] font-extrabold">{g.en}</span>
                <span className="block text-[13px] font-semibold opacity-80">{g.es}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={study.previousPhrase}
            disabled={study.currentIndex === 0}
            className="btn-quiet px-4"
            aria-label="Tarjeta anterior"
          >
            <Icon name="arrowLeft" size={20} />
          </button>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-ink transition-all"
              style={{ width: `${(study.currentIndex / Math.max(study.totalPhrases - 1, 1)) * 100}%` }}
            />
          </div>
          <button type="button" onClick={study.nextPhrase} className="btn-quiet px-4" aria-label="Tarjeta siguiente">
            <Icon name="arrowRight" size={20} />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[14px] text-muted">
          <span>
            Próximo repaso:{" "}
            {study.studyCard?.dueAt ? new Date(study.studyCard.dueAt).toLocaleDateString("es-ES") : "ahora"} ·{" "}
            {study.studyCard?.repetitions ?? 0} repeticiones
          </span>
          <span className="flex gap-4">
            <button type="button" onClick={study.restart} className="link">
              Volver a hoy
            </button>
            <button type="button" onClick={study.resetProgress} className="font-semibold hover:text-bad">
              Borrar progreso del mazo
            </button>
          </span>
        </div>
      </main>
    </div>
  );
}
