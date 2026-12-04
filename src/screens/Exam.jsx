// SCREEN: Pantalla del modo examen (preguntas múltiples)
import { useEffect, useState } from "react";
import Navigation from "../components/Navigation";
import ExamQuestion from "../components/ExamQuestion";
import { useExam } from "../hooks/useExam";
import phrases from "../data/phrases";
import { Link } from "react-router-dom";
import Icon from "../components/ui/Icon";

export default function Exam() {
  const exam = useExam(phrases);
  const [examFinished, setExamFinished] = useState(false);
  const [results, setResults] = useState(null);

  const handleFinish = () => {
    const finalResults = exam.finishExam();
    setResults(finalResults);
    setExamFinished(true);
  };

  if (!exam.examPhrase) {
    return (
      <div>
        <Navigation />
        <main className="page">
          <p className="text-muted">Preparando el examen…</p>
        </main>
      </div>
    );
  }

  if (examFinished && results) {
    const failed = results.total - results.correct;
    return (
      <div>
        <Navigation />
        <main className="page">
          <section className="overflow-hidden rounded-xl2 bg-ink text-ground">
            <div className="grid items-center gap-6 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-8">
              <div>
                <p className="font-semibold opacity-70">Examen terminado</p>
                <p className="mt-1 text-[64px] font-extrabold leading-none tabular-nums sm:text-[80px]">
                  {results.percentage}%
                </p>
                <p className="mt-2 text-[17px] opacity-85">
                  {results.correct} de {results.total} respuestas correctas.
                  {failed > 0 &&
                    (failed === 1
                      ? " La que fallaste ya está en tus repasos."
                      : ` Las ${failed} que fallaste ya están en tus repasos.`)}
                </p>
              </div>
              <div className="flex max-w-[15rem] flex-wrap gap-1" aria-hidden="true">
                {results.answers.map((a, i) => (
                  <span key={i} className={`h-3.5 w-3.5 rounded-[4px] ${a.isCorrect ? "bg-a1" : "bg-b1"}`} />
                ))}
              </div>
            </div>
          </section>

          <h2 className="mt-10 text-[22px] font-extrabold">Tus respuestas</h2>
          <ol className="mt-4 divide-y divide-line rounded-xl2 border border-line bg-surface">
            {results.answers.map((answer, index) => (
              <li key={index} className="flex gap-3 p-4">
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white ${
                    answer.isCorrect ? "bg-ok" : "bg-bad"
                  }`}
                >
                  <Icon name={answer.isCorrect ? "check" : "close"} size={16} strokeWidth={3} />
                </span>
                <div>
                  <p className="font-bold">{phrases.find((p) => p.id === answer.phraseId)?.english}</p>
                  <p className="text-[15px] text-ink/80">{answer.correct}</p>
                  {!answer.isCorrect && (
                    <p className="text-[14px] text-bad">Elegiste: {answer.selected}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => window.location.reload()} className="btn-primary">
              <Icon name="refresh" size={20} /> Otro examen
            </button>
            <Link to="/" className="btn-quiet">
              Volver a hoy
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Navigation />
      <main className="page">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="page-title">Examen</h1>
            <p className="mt-1 text-muted">
              Pregunta {exam.currentIndex + 1} de {exam.totalQuestions}
            </p>
          </div>
          <p className="rounded-full bg-ok-soft px-4 py-2 font-bold tabular-nums text-ok">
            {exam.correctCount} aciertos
          </p>
        </div>

        <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-ink transition-all"
            style={{ width: `${((exam.currentIndex + 1) / exam.totalQuestions) * 100}%` }}
          />
        </div>

        <ExamQuestion
          phrase={exam.examPhrase}
          options={exam.options}
          selectedAnswer={exam.selectedAnswer}
          answered={exam.answered}
          onAnswer={exam.handleAnswer}
        />

        <div className="mt-6 flex justify-end">
          {exam.answered && !exam.isExamFinished && (
            <button type="button" onClick={exam.nextQuestion} className="btn-ink w-full sm:w-auto">
              Siguiente <Icon name="arrowRight" size={20} />
            </button>
          )}
          {exam.isExamFinished && exam.answered && (
            <button type="button" onClick={handleFinish} className="btn-primary w-full sm:w-auto">
              <Icon name="flag" size={20} /> Ver resultado
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
