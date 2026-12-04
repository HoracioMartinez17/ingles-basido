// SCREEN: "Tu sesión de hoy". Una sesión guiada en lugar de un menú de opciones.
import { useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "../components/Navigation";
import AudioPlayer from "../components/AudioPlayer";
import { useDailySession } from "../hooks/useDailySession";

const card =
  "bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-100 dark:border-slate-700";
const primaryBtn =
  "px-5 py-3 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors";
const secondaryBtn =
  "px-5 py-3 rounded-lg font-semibold bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors";

function formatDate(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const text = new Date(y, m - 1, d).toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function StepList({ steps, currentStepId, onSelect }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-3 mb-6">
      {steps.map((step, i) => {
        const active = step.id === currentStepId;
        return (
          <li key={step.id}>
            <button
              type="button"
              onClick={() => !step.done && onSelect(step.id)}
              disabled={step.done}
              className={`w-full text-left p-4 rounded-xl border-2 transition-colors ${
                active
                  ? "border-blue-500 bg-blue-50 dark:bg-slate-700"
                  : step.done
                    ? "border-green-300 bg-green-50 dark:bg-slate-800 dark:border-green-700"
                    : "border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-300"
              }`}
            >
              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                <span>Paso {i + 1}</span>
                <span>{step.done ? "✓ Hecho" : `${step.minutes} min`}</span>
              </div>
              <div className="font-bold text-gray-800 dark:text-gray-100 mt-1">
                {step.title}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                {step.description}
              </div>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function ReviewStep({ review }) {
  const { current, items, index, revealed, reveal, grade } = review;
  if (!current) return null;

  return (
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Tarjeta {index + 1} de {items.length}. Intenta decirlo en voz alta antes de mirar.
      </p>
      <p className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400">
        ¿Cómo se dice en inglés?
      </p>
      <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-1 mb-6">
        {current.spanish}
      </p>

      {revealed ? (
        <>
          <div className="p-4 rounded-lg bg-blue-50 dark:bg-slate-700 mb-6">
            <p className="text-xl font-semibold text-blue-900 dark:text-blue-100">
              {current.english}
            </p>
            {current.pronunciation && (
              <p className="text-gray-600 dark:text-gray-300 mt-1">
                🗣️ {current.pronunciation}
              </p>
            )}
            {current.audio && (
              <div className="mt-3">
                <AudioPlayer audioUrl={current.audio} phraseText={current.english} />
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" className={secondaryBtn} onClick={() => grade(false)}>
              ✗ No me salía
            </button>
            <button type="button" className={primaryBtn} onClick={() => grade(true)}>
              ✓ Lo sabía
            </button>
          </div>
        </>
      ) : (
        <button type="button" className={primaryBtn} onClick={reveal}>
          Mostrar respuesta
        </button>
      )}
    </div>
  );
}

function Dialogue({ lines }) {
  const [showSpanish, setShowSpanish] = useState(false);
  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-2">
        <p className="font-semibold text-gray-800 dark:text-gray-100">
          Lee el diálogo en inglés
        </p>
        <button
          type="button"
          className="text-sm text-blue-600 dark:text-blue-300 hover:underline"
          onClick={() => setShowSpanish((v) => !v)}
        >
          {showSpanish ? "Ocultar traducción" : "Ver traducción"}
        </button>
      </div>
      <ul className="space-y-2">
        {lines.map((line, i) => (
          <li
            key={i}
            className={`p-3 rounded-lg ${
              line.isLearner
                ? "bg-blue-50 dark:bg-slate-700 ml-6"
                : "bg-gray-50 dark:bg-slate-900 mr-6"
            }`}
          >
            <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
              {line.speaker}
            </span>
            <p className="text-gray-800 dark:text-gray-100">{line.en}</p>
            {showSpanish && (
              <p className="text-sm text-gray-500 dark:text-gray-400">{line.es}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function MissionStep({ mission: missionApi }) {
  const { mission, complete, showPiece } = missionApi;
  if (!mission) return null;

  const shown = new Set(missionApi.shown);
  const allShown = mission.lines.every((_, i) => shown.has(i));

  return (
    <div>
      {mission.level && (
        <span className="inline-block mb-2 px-2 py-0.5 text-xs font-bold rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100">
          Nivel {mission.level}
        </span>
      )}
      <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
        {mission.emoji ? `${mission.emoji} ` : ""}
        {mission.title}
      </h3>
      <p className="text-gray-700 dark:text-gray-300 mt-2">{mission.situation}</p>

      {mission.canDo?.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
            Al terminar:
          </p>
          <ul className="text-sm text-gray-700 dark:text-gray-200 list-disc ml-5">
            {mission.canDo.map((item) => (
              <li key={item.id}>{item.text}</li>
            ))}
          </ul>
        </div>
      )}

      {mission.dialogue?.length > 0 && <Dialogue lines={mission.dialogue} />}

      <p className="mt-6 mb-3 font-semibold text-gray-800 dark:text-gray-100">
        Ahora, desde el español: piensa cómo lo dirías tú y destapa cada pieza:
      </p>
      <ul className="space-y-3">
        {mission.lines.map((line, i) => (
          <li
            key={i}
            className="p-4 rounded-lg border border-gray-200 dark:border-slate-600"
          >
            {line.label && (
              <p className="text-sm text-gray-500 dark:text-gray-400">{line.label}</p>
            )}
            <p className="font-medium text-gray-800 dark:text-gray-100">{line.spanish}</p>
            {shown.has(i) ? (
              <div className="mt-2">
                <p className="text-lg font-semibold text-blue-800 dark:text-blue-200">
                  {line.english}
                </p>
                {line.pronunciation && (
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    🗣️ {line.pronunciation}
                  </p>
                )}
              </div>
            ) : (
              <button
                type="button"
                className="mt-2 text-blue-600 dark:text-blue-300 font-semibold hover:underline"
                onClick={() => showPiece(i)}
              >
                Ver en inglés
              </button>
            )}
          </li>
        ))}
      </ul>

      {mission.goal && (
        <p className="mt-6 p-4 rounded-lg bg-yellow-50 dark:bg-slate-700 text-gray-700 dark:text-gray-200">
          💡 {mission.goal}
        </p>
      )}

      <button
        type="button"
        className={`${primaryBtn} mt-6`}
        onClick={complete}
        disabled={!allShown}
        title={allShown ? "" : "Destapa todas las piezas primero"}
      >
        Misión entendida, a practicar
      </button>
    </div>
  );
}

const VERDICT_STYLE = {
  correct: {
    label: "✓ ¡Correcto!",
    box: "bg-green-50 border-green-300 dark:bg-green-900/30 dark:border-green-700",
  },
  almost: {
    label: "≈ Casi: revisa la ortografía",
    box: "bg-yellow-50 border-yellow-300 dark:bg-yellow-900/30 dark:border-yellow-700",
  },
  wrong: {
    label: "✗ Todavía no. Irá a tus repasos",
    box: "bg-red-50 border-red-300 dark:bg-red-900/30 dark:border-red-700",
  },
};

function ProductionStep({ production }) {
  const { current, items, index, lastCheck, submit, next } = production;
  const [text, setText] = useState("");
  const [showHint, setShowHint] = useState(false);
  if (!current) return null;

  const shownText = lastCheck ? lastCheck.given : text;

  const advance = () => {
    if (lastCheck) next();
    else if (text.trim()) submit(text);
  };
  const onSubmit = (event) => {
    event.preventDefault();
    advance();
  };

  const style = lastCheck && VERDICT_STYLE[lastCheck.verdict];

  return (
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        Frase {index + 1} de {items.length}. Escríbela entera en inglés.
      </p>
      <p className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
        {current.prompt}
      </p>

      <form onSubmit={onSubmit}>
      <input
        autoFocus
        type="text"
        value={shownText}
        onChange={(e) => setText(e.target.value)}
        readOnly={!!lastCheck}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder="Escribe en inglés…"
        className="w-full p-4 text-lg rounded-lg border-2 border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-blue-500"
      />

      {current.hint && !lastCheck && (
        <div className="mt-2">
          {showHint ? (
            <p className="text-sm text-gray-600 dark:text-gray-300">💡 {current.hint}</p>
          ) : (
            <button
              type="button"
              className="text-sm text-blue-600 dark:text-blue-300 hover:underline"
              onClick={() => setShowHint(true)}
            >
              Necesito una pista
            </button>
          )}
        </div>
      )}

      </form>

      {lastCheck && (
        <div className={`mt-4 p-4 rounded-lg border-2 ${style.box}`}>
          <p className="font-bold text-gray-800 dark:text-gray-100">{style.label}</p>
          {lastCheck.verdict !== "correct" && (
            <>
              <p className="mt-2 text-gray-700 dark:text-gray-200">
                Respuesta: <strong>{lastCheck.expected}</strong>
              </p>
              <p className="mt-2 flex flex-wrap gap-1">
                {lastCheck.words.map((w, i) => (
                  <span
                    key={i}
                    className={`px-1.5 rounded ${
                      w.ok
                        ? "text-gray-700 dark:text-gray-200"
                        : "bg-red-200 dark:bg-red-800 text-red-900 dark:text-red-100 font-semibold"
                    }`}
                  >
                    {w.word}
                  </span>
                ))}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                En rojo, las palabras que faltan o están mal escritas.
              </p>
            </>
          )}
          {current.audio && (
            <div className="mt-3">
              <AudioPlayer audioUrl={current.audio} phraseText={lastCheck.expected} />
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        className={`${primaryBtn} mt-4`}
        onClick={advance}
        disabled={!lastCheck && !text.trim()}
      >
        {lastCheck ? "Siguiente" : "Comprobar"}
      </button>
    </div>
  );
}

function SessionComplete({ summary, onRestart }) {
  return (
    <div className="text-center py-6">
      <p className="text-5xl mb-3">🎉</p>
      <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
        Sesión de hoy completada
      </h3>
      <div className="grid sm:grid-cols-3 gap-4 mt-6 text-left">
        <div className="p-4 rounded-lg bg-gray-50 dark:bg-slate-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">Repasos</p>
          <p className="text-xl font-bold text-gray-800 dark:text-gray-100">
            {summary.reviewed
              ? `${summary.reviewKnown} de ${summary.reviewed} recordadas`
              : "Nada pendiente"}
          </p>
        </div>
        <div className="p-4 rounded-lg bg-gray-50 dark:bg-slate-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">Misión</p>
          <p className="text-xl font-bold text-gray-800 dark:text-gray-100">
            {summary.missionTitle || "—"}
          </p>
        </div>
        <div className="p-4 rounded-lg bg-gray-50 dark:bg-slate-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">Escritura</p>
          <p className="text-xl font-bold text-gray-800 dark:text-gray-100">
            {summary.productionCorrect} de {summary.produced} bien
          </p>
        </div>
      </div>
      <p className="mt-6 text-gray-600 dark:text-gray-300">
        Lo que has fallado volverá en tus próximos repasos. Mañana tendrás una sesión nueva.
      </p>
      <button type="button" className={`${secondaryBtn} mt-6`} onClick={onRestart}>
        Hacer otra ronda ahora
      </button>
    </div>
  );
}

const TOOLS = [
  { to: "/study", label: "🎓 Flashcards", text: "Repaso libre por mazos" },
  { to: "/conversation-course", label: "🧠 Conversación", text: "Bloques para no bloquearte" },
  { to: "/phrases", label: "📚 Frases", text: "Todo el vocabulario" },
  { to: "/exam", label: "✏️ Examen", text: "Ponte a prueba" },
  { to: "/favorites", label: "⭐ Favoritos", text: "Tus frases marcadas" },
];

export default function Home() {
  const session = useDailySession();
  const { steps, currentStepId, isComplete } = session;
  const doneCount = steps.filter((s) => s.done).length;
  const percent = Math.round((doneCount / steps.length) * 100);

  return (
    <div>
      <Navigation />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-6 sm:p-8 mb-6 shadow-lg">
          <p className="opacity-90">{formatDate(session.date)}</p>
          <h1 className="text-3xl sm:text-4xl font-bold mt-1">Tu sesión de hoy</h1>
          <p className="opacity-90 mt-2">
            Unos {session.summary.totalMinutes} minutos: repasa, aprende una situación nueva
            y demuestra que puedes escribirla.
          </p>
          <div className="mt-5 h-2 rounded-full bg-white/30 overflow-hidden">
            <div
              className="h-full bg-white transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="text-sm opacity-90 mt-2">
            {doneCount} de {steps.length} pasos
          </p>
        </header>

        <StepList
          steps={steps}
          currentStepId={currentStepId}
          onSelect={session.goToStep}
        />

        <section className={`${card} p-6 sm:p-8`}>
          {isComplete ? (
            <SessionComplete summary={session.summary} onRestart={session.restartToday} />
          ) : currentStepId === "review" ? (
            <ReviewStep review={session.review} />
          ) : currentStepId === "mission" ? (
            <MissionStep key={session.mission.mission?.id} mission={session.mission} />
          ) : (
            <ProductionStep
              key={session.production.current?.key}
              production={session.production}
            />
          )}
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-3">
            Más herramientas
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {TOOLS.map((tool) => (
              <Link
                key={tool.to}
                to={tool.to}
                className={`${card} p-4 hover:shadow-lg transition-shadow`}
              >
                <p className="font-semibold text-gray-800 dark:text-gray-100">{tool.label}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">{tool.text}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
