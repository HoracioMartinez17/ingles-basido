// CONTROLLER: Sesión de repaso tipo Anki sobre un mazo.
// El progreso (SRS, errores, dominio) vive en ProgressContext y es global:
// una frase fallada en el examen aparece aquí como pendiente.
import { useEffect, useMemo, useState } from "react";
import { useProgress } from "../context/ProgressContext";

export function useSpacedRepetition(phrases) {
  const { getCard, reviewItem, resetProgress: resetItems } = useProgress();
  const [showMeaning, setShowMeaning] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const orderedCards = useMemo(() => {
    if (!phrases?.length) return [];
    return phrases
      .map((phrase) => ({ phrase, card: getCard(phrase.id) }))
      .sort((a, b) => a.card.dueAt - b.card.dueAt || a.phrase.id - b.phrase.id);
  }, [phrases, getCard]);

  const dueCards = useMemo(() => {
    const now = Date.now();
    return orderedCards.filter((item) => item.card.dueAt <= now);
  }, [orderedCards]);

  useEffect(() => {
    if (!orderedCards.length) return;
    const currentExists = orderedCards.some((item) => item.phrase.id === currentId);
    if (!currentExists) {
      setCurrentId((dueCards[0] || orderedCards[0]).phrase.id);
    }
  }, [orderedCards, dueCards, currentId]);

  const currentItem = orderedCards.find((item) => item.phrase.id === currentId) || null;
  const currentIndex = Math.max(
    0,
    orderedCards.findIndex((item) => item.phrase.id === currentId),
  );

  const gradePhrase = (grade) => {
    if (!currentItem) return;
    const gradedId = currentItem.phrase.id;
    reviewItem(gradedId, grade, { source: "study" });
    setShowMeaning(false);

    const nextCard =
      dueCards.find((item) => item.phrase.id !== gradedId) ||
      orderedCards.find((item) => item.phrase.id !== gradedId) ||
      currentItem;
    setCurrentId(nextCard.phrase.id);
  };

  const nextPhrase = () => {
    if (!orderedCards.length) return;
    setShowMeaning(false);
    setCurrentId(orderedCards[(currentIndex + 1) % orderedCards.length].phrase.id);
  };

  const previousPhrase = () => {
    if (!orderedCards.length) return;
    setShowMeaning(false);
    const prevIndex = (currentIndex - 1 + orderedCards.length) % orderedCards.length;
    setCurrentId(orderedCards[prevIndex].phrase.id);
  };

  const restart = () => {
    if (!orderedCards.length) return;
    setCurrentId((dueCards[0] || orderedCards[0]).phrase.id);
    setShowMeaning(false);
  };

  // Borra solo el progreso de las frases de este mazo.
  const resetProgress = () => {
    resetItems(phrases.map((phrase) => phrase.id));
    setCurrentId(phrases[0]?.id ?? null);
    setShowMeaning(false);
  };

  return {
    currentIndex,
    totalPhrases: orderedCards.length,
    studyPhrase: currentItem?.phrase || null,
    studyCard: currentItem?.card || null,
    showMeaning,
    setShowMeaning,
    nextPhrase,
    previousPhrase,
    restart,
    resetProgress,
    dueCount: dueCards.length,
    gradePhrase,
    currentState: currentItem,
  };
}
