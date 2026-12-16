// SCREEN: "Tu sesión de hoy". Una sesión guiada en lugar de un menú de opciones.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "../components/Navigation";
import AudioPlayer from "../components/AudioPlayer";
import SpeakButton, { usePlaybackRate, usePlayingToken } from "../components/SpeakButton";
import { SPEED_OPTIONS, play, playSequence, setRate, stop } from "../lib/player";
import Icon from "../components/ui/Icon";
import LevelPill from "../components/ui/LevelPill";
import TopicScene from "../components/illustrations/TopicScene";
import RouteHero from "../components/illustrations/RouteHero";
import SessionDone from "../components/illustrations/SessionDone";
import { useDailySession } from "../hooks/useDailySession";
import { getUnitById, topics } from "../data/curriculum";

function formatDate(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const text = new Date(y, m - 1, d).toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const STEP_ICON = { review: "refresh", mission: "headphones", production: "pencil" };

// Pasos como estaciones de una línea: hecho, actual o por llegar
function StepLine({ steps, currentStepId, onSelect }) {
  return (
    <ol className="relative grid grid-cols-3 gap-2">
      <span className="absolute left-[16.6%] right-[16.6%] top-[22px] h-1.5 rounded-full bg-line" aria-hidden="true" />
      <span
        className="absolute left-[16.6%] top-[22px] h-1.5 rounded-full bg-ink transition-all"
        style={{
          width: `${(Math.max(0, steps.findIndex((s) => s.id === currentStepId)) / (steps.length - 1)) * 66.8}%`,
        }}
        aria-hidden="true"
      />
      {steps.map((step) => {
        const active = step.id === currentStepId;
        return (
          <li key={step.id} className="relative">
            <button
              type="button"
              onClick={() => !step.done && onSelect(step.id)}
              disabled={step.done}
              aria-current={active ? "step" : undefined}
              className="group flex w-full flex-col items-center text-center"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full border-[5px] transition-colors ${
                  step.done
                    ? "border-ink bg-ink text-ground"
                    : active
                      ? "border-brand bg-surface text-brand"
                      : "border-line bg-surface text-muted group-hover:border-ink/40"
                }`}
              >
                <Icon name={step.done ? "check" : STEP_ICON[step.id] || "spark"} size={20} strokeWidth={2.5} />
              </span>
              <span className={`mt-2 text-[15px] font-bold leading-tight ${active ? "text-ink" : "text-muted"}`}>
                {step.title}
              </span>
              <span className="text-[13px] text-muted">
                {step.done ? "Hecho" : `${step.minutes} min`}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function StepHeading({ kicker, title, children }) {
  return (
    <div className="mb-6">
      <p className="label">{kicker}</p>
      <h2 className="mt-1 text-[26px] font-extrabold sm:text-[30px]">{title}</h2>
      {children}
    </div>
  );
}

function ProgressDots({ total, index }) {
  return (
    <div className="flex gap-1.5" aria-label={`${index + 1} de ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`h-1.5 flex-1 rounded-full ${i < index ? "bg-ink" : i === index ? "bg-brand" : "bg-line"}`}
        />
      ))}
    </div>
  );
}

function ReviewStep({ review }) {
  const { current, items, index, revealed, reveal, grade } = review;
  if (!current) return null;

  return (
    <div>
      <ProgressDots total={items.length} index={index} />
      <p className="mt-6 label">¿Cómo se dice en inglés? Dilo en voz alta antes de mirar.</p>
      <p className="mt-2 text-[28px] font-extrabold leading-tight sm:text-[34px]">{current.spanish}</p>

      {revealed ? (
        <>
          <div className="mt-6 rounded-2xl bg-brand-soft p-5">
            <p className="text-[22px] font-bold text-brand-ink">{current.english}</p>
            {current.source === "talk" && current.tip && (
              <p className="mt-2 text-[15px] text-ink/80">
                <span className="font-bold">De tus conversaciones:</span> {current.tip}
              </p>
            )}
            {current.pronunciation && (
              <p className="mt-1 flex items-center gap-2 text-muted">
                <Icon name="speak" size={18} /> {current.pronunciation}
              </p>
            )}
            <div className="mt-4">
              <AudioPlayer audioUrl={current.audio} phraseText={current.english} speaker={current.speaker} />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:flex">
            <button type="button" className="btn-quiet" onClick={() => grade(false)}>
              No me salía
            </button>
            <button type="button" className="btn-primary" onClick={() => grade(true)}>
              <Icon name="check" size={20} strokeWidth={2.5} /> Lo sabía
            </button>
          </div>
        </>
      ) : (
        <button type="button" className="btn-ink mt-8 w-full sm:w-auto" onClick={reveal}>
          <Icon name="eye" size={20} /> Mostrar respuesta
        </button>
      )}
    </div>
  );
}

function Avatar({ speaker, isLearner }) {
  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold ${
        isLearner ? "bg-brand text-white" : "bg-ink text-ground"
      }`}
      aria-hidden="true"
    >
      {isLearner ? "Tú" : speaker.slice(0, 1)}
    </span>
  );
}

const DIALOGUE_TOKEN = "dialogue-all";

function Dialogue({ lines }) {
  const [showSpanish, setShowSpanish] = useState(false);
  const [showText, setShowText] = useState(true);
  const [activeLine, setActiveLine] = useState(null);
  const playing = usePlayingToken();
  const rate = usePlaybackRate();
  const playingAll = playing === DIALOGUE_TOKEN;

  // Para al salir de la pantalla
  useEffect(() => () => stop(), []);

  const playAll = () => {
    if (playingAll) {
      stop();
      return;
    }
    playSequence(
      lines.map((line) => ({ text: line.en, speaker: line.speaker })),
      { token: DIALOGUE_TOKEN, onLine: setActiveLine },
    );
  };

  return (
    <div className="mt-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-[18px] font-bold">
          <Icon name="headphones" /> Escucha la situación
        </h3>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="chip" onClick={() => setShowText((v) => !v)}>
            {showText ? "Solo escuchar" : "Ver el texto"}
          </button>
          {showText && (
            <button type="button" className="chip" onClick={() => setShowSpanish((v) => !v)}>
              {showSpanish ? "Ocultar español" : "Ver en español"}
            </button>
          )}
        </div>
      </div>
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <button type="button" className="btn-ink flex-1 sm:flex-none" onClick={playAll}>
          <Icon name={playingAll ? "pause" : "play"} size={18} filled={!playingAll} strokeWidth={playingAll ? 3 : 2} />
          {playingAll ? "Parar" : "Escuchar el diálogo"}
        </button>
        <button
          type="button"
          className="chip tabular-nums"
          onClick={() => setRate(SPEED_OPTIONS[(SPEED_OPTIONS.indexOf(rate) + 1) % SPEED_OPTIONS.length])}
          aria-label={`Velocidad ${rate}×. Cambiar velocidad`}
        >
          {rate}×
        </button>
      </div>
      <ul className="space-y-3">
        {lines.map((line, i) => (
          <li key={i} className={`flex items-end gap-2.5 ${line.isLearner ? "flex-row-reverse" : ""}`}>
            <Avatar speaker={line.speaker} isLearner={line.isLearner} />
            <div
              className={`flex max-w-[80%] items-start gap-2 rounded-2xl px-4 py-2.5 transition-shadow ${
                line.isLearner
                  ? "rounded-br-md bg-brand text-white dark:text-ground"
                  : "rounded-bl-md bg-sunken text-ink"
              } ${activeLine === i ? "ring-2 ring-ink/60 ring-offset-2 ring-offset-surface" : ""}`}
            >
              <div className="flex-1">
                <p className={`text-[12px] font-bold ${line.isLearner ? "opacity-80" : "text-muted"}`}>
                  {line.speaker}
                </p>
                {showText ? (
                  <>
                    <p className="text-[16px] leading-snug">{line.en}</p>
                    {showSpanish && <p className="mt-1 text-[14px] opacity-75">{line.es}</p>}
                  </>
                ) : (
                  <p className="text-[16px] leading-snug opacity-60" aria-label="Texto oculto">
                    ···
                  </p>
                )}
              </div>
              <SpeakButton text={line.en} speaker={line.speaker} label={`Escuchar a ${line.speaker}`} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function topicOf(mission) {
  return (mission?.unitId && getUnitById(mission.unitId)?.topic) || "customer-care";
}

function MissionStep({ mission: missionApi }) {
  const { mission, complete, showPiece } = missionApi;
  if (!mission) return null;

  const shown = new Set(missionApi.shown);
  const allShown = mission.lines.every((_, i) => shown.has(i));
  const topicId = topicOf(mission);
  const topic = topics.find((t) => t.id === topicId);

  return (
    <div>
      <div className="-mx-5 -mt-5 mb-6 overflow-hidden sm:-mx-8 sm:-mt-8">
        <div className="relative h-44 sm:h-56">
          <TopicScene topic={topicId} label={topic?.name} fit="meet" />
          <div className="absolute left-4 top-4 flex gap-2 sm:left-6 sm:top-6">
            <LevelPill level={mission.level} />
            {topic && (
              <span className="inline-flex h-7 items-center rounded-full bg-white/90 px-3 text-[13px] font-bold text-[#14171c]">
                {topic.name}
              </span>
            )}
          </div>
        </div>
      </div>

      <p className="label">Paso 2 de 3 · Misión</p>
      <h2 className="mt-1 text-[28px] font-extrabold sm:text-[34px]">{mission.title}</h2>
      <p className="mt-3 text-[17px] text-ink/85">{mission.situation}</p>

      {mission.canDo?.length > 0 && (
        <div className="mt-6 rounded-2xl border border-line p-4">
          <p className="font-bold">Al terminar podrás</p>
          <ul className="mt-2 space-y-1.5">
            {mission.canDo.map((item) => (
              <li key={item.id} className="flex gap-2 text-[15px]">
                <Icon name="check" size={18} className="mt-0.5 text-a1" strokeWidth={2.5} />
                {item.text.replace(/^Puedo /, "")}
              </li>
            ))}
          </ul>
        </div>
      )}

      {mission.dialogue?.length > 0 && <Dialogue lines={mission.dialogue} />}

      <h3 className="mt-10 text-[18px] font-bold">Ahora tú: piensa cómo lo dirías y destapa cada pieza</h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {mission.lines.map((line, i) => {
          const open = shown.has(i);
          return (
            <li key={i}>
              {open ? (
                <div className="h-full w-full rounded-2xl border-2 border-brand bg-brand-soft p-4">
                  {line.label && <p className="text-[13px] font-semibold text-muted">{line.label}</p>}
                  <p className="mt-0.5 font-semibold">{line.spanish}</p>
                  <div className="mt-2 flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[18px] font-bold text-brand-ink">{line.english}</p>
                      {line.pronunciation && <p className="text-[14px] text-muted">{line.pronunciation}</p>}
                    </div>
                    <SpeakButton text={line.english} speaker={line.speaker} className="text-brand-ink" />
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    showPiece(i);
                    play(line.english, { speaker: line.speaker, token: `piece-${i}` });
                  }}
                  className="h-full w-full rounded-2xl border-2 border-line p-4 text-left transition-colors hover:border-ink/40"
                >
                  {line.label && <p className="text-[13px] font-semibold text-muted">{line.label}</p>}
                  <p className="mt-0.5 font-semibold">{line.spanish}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-[15px] font-bold text-brand">
                    <Icon name="eye" size={18} /> Ver y escuchar en inglés
                  </p>
                </button>
              )}
            </li>
          );
        })}
      </ul>

      {mission.goal && (
        <div className="mt-6 flex gap-3 rounded-2xl bg-a2-soft p-4 text-[15px]">
          <Icon name="bulb" className="text-warn" />
          <p>{mission.goal}</p>
        </div>
      )}

      <div className="mt-8">
        <button
          type="button"
          className="btn-primary w-full sm:w-auto"
          onClick={complete}
          disabled={!allShown}
        >
          {allShown ? "Misión entendida, a practicar" : `Destapa las piezas (${shown.size}/${mission.lines.length})`}
          {allShown && <Icon name="arrowRight" size={20} />}
        </button>
      </div>
    </div>
  );
}

const VERDICT_STYLE = {
  correct: { label: "¡Correcto!", box: "bg-ok-soft border-ok", icon: "check", tone: "text-ok" },
  almost: { label: "Casi: revisa la ortografía", box: "bg-warn-soft border-warn", icon: "pencil", tone: "text-warn" },
  wrong: { label: "Todavía no. Irá a tus repasos", box: "bg-bad-soft border-bad", icon: "refresh", tone: "text-bad" },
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
      <ProgressDots total={items.length} index={index} />
      <p className="mt-6 label">Escríbelo entero en inglés</p>
      <p className="mt-2 text-[26px] font-extrabold leading-tight sm:text-[32px]">{current.prompt}</p>

      <form onSubmit={onSubmit} className="mt-6">
        <label htmlFor="production-answer" className="sr-only">
          Tu respuesta en inglés
        </label>
        <input
          id="production-answer"
          autoFocus
          type="text"
          value={shownText}
          onChange={(e) => setText(e.target.value)}
          readOnly={!!lastCheck}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Escribe en inglés…"
          className="input py-4 text-[19px]"
        />

        {current.hint && !lastCheck && (
          <div className="mt-3">
            {showHint ? (
              <p className="flex gap-2 text-[15px] text-muted">
                <Icon name="bulb" size={18} className="mt-0.5" /> {current.hint}
              </p>
            ) : (
              <button type="button" className="link text-[15px]" onClick={() => setShowHint(true)}>
                Necesito una pista
              </button>
            )}
          </div>
        )}
      </form>

      {lastCheck && (
        <div className={`mt-5 rounded-2xl border-l-[6px] p-5 ${style.box}`}>
          <p className={`flex items-center gap-2 text-[18px] font-extrabold ${style.tone}`}>
            <Icon name={style.icon} strokeWidth={2.5} /> {style.label}
          </p>
          {lastCheck.verdict !== "correct" && (
            <>
              <p className="mt-3">
                Respuesta: <strong>{lastCheck.expected}</strong>
              </p>
              <p className="mt-3 flex flex-wrap gap-1.5">
                {lastCheck.words.map((w, i) => (
                  <span
                    key={i}
                    className={`rounded-md px-2 py-0.5 ${w.ok ? "bg-surface" : "bg-bad font-bold text-white dark:text-ground"}`}
                  >
                    {w.word}
                  </span>
                ))}
              </p>
              <p className="mt-2 text-[13px] text-muted">Marcadas, las palabras que faltan o están mal escritas.</p>
            </>
          )}
          <div className="mt-4">
            <AudioPlayer audioUrl={current.audio} phraseText={lastCheck.expected} speaker={current.speaker} />
          </div>
        </div>
      )}

      <button
        type="button"
        className={`${lastCheck ? "btn-ink" : "btn-primary"} mt-6 w-full sm:w-auto`}
        onClick={advance}
        disabled={!lastCheck && !text.trim()}
      >
        {lastCheck ? "Siguiente" : "Comprobar"}
        <Icon name="arrowRight" size={20} />
      </button>
    </div>
  );
}

function SessionComplete({ summary, onRestart }) {
  const stats = [
    {
      label: "Repasos",
      value: summary.reviewed ? `${summary.reviewKnown}/${summary.reviewed}` : "0",
      note: summary.reviewed ? "recordadas" : "nada pendiente",
    },
    { label: "Misión", value: summary.missionTitle || "—", note: "completada", wide: true },
    { label: "Escritura", value: `${summary.productionCorrect}/${summary.produced}`, note: "frases bien" },
  ];
  return (
    <div>
      <div className="-mx-5 -mt-5 mb-6 flex h-44 justify-center overflow-hidden bg-[#dbf3e6] sm:-mx-8 sm:-mt-8 sm:h-56">
        <SessionDone />
      </div>
      <h2 className="text-[30px] font-extrabold">Sesión de hoy completada</h2>
      <p className="mt-2 text-muted">
        Lo que has fallado volverá en tus próximos repasos. Mañana tendrás una sesión nueva.
      </p>
      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
        {stats.map((s) => (
          <div key={s.label} className={`rounded-2xl bg-sunken p-4 ${s.wide ? "col-span-2 sm:col-span-1" : ""}`}>
            <dt className="label">{s.label}</dt>
            <dd className="mt-1 text-[22px] font-extrabold leading-tight">{s.value}</dd>
            <dd className="text-[13px] text-muted">{s.note}</dd>
          </div>
        ))}
      </dl>
      <button type="button" className="btn-quiet mt-6" onClick={onRestart}>
        <Icon name="refresh" size={20} /> Hacer otra ronda ahora
      </button>
    </div>
  );
}

const TOOLS = [
  { to: "/hablar", icon: "speak", label: "Hablar con el tutor", text: "Conversación libre con tu IA local" },
  { to: "/canciones", icon: "music", label: "Aprender con canciones", text: "Huecos, cantar y expresiones de tus canciones" },
  { to: "/ruta", icon: "route", label: "Mi ruta", text: "Todas las misiones A1 → B1" },
  { to: "/study", icon: "cards", label: "Repasar", text: "Tarjetas por mazos" },
  { to: "/conversation-course", icon: "chat", label: "Conversación", text: "Piezas para no bloquearte" },
  { to: "/exam", icon: "target", label: "Examen", text: "Ponte a prueba" },
];

export default function Home() {
  const session = useDailySession();
  const { steps, currentStepId, isComplete } = session;
  const level = session.mission?.mission?.level || "A1";

  return (
    <div>
      <Navigation />
      <main className="page">
        <header className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <div>
            <p className="font-semibold text-muted">{formatDate(session.date)}</p>
            <h1 className="page-title mt-1">Tu sesión de hoy</h1>
            <p className="page-lead">
              Unos {session.summary.totalMinutes} minutos: repasa, vive una situación nueva y demuestra
              que puedes escribirla.
            </p>
          </div>
          <div className="aspect-[470/220] w-full overflow-hidden rounded-xl2 border border-line">
            <RouteHero level={level} />
          </div>
        </header>

        <div className="mt-8">
          <StepLine steps={steps} currentStepId={isComplete ? null : currentStepId} onSelect={session.goToStep} />
        </div>

        <section className="card mt-8 overflow-hidden p-5 sm:p-8">
          {isComplete ? (
            <SessionComplete summary={session.summary} onRestart={session.restartToday} />
          ) : currentStepId === "review" ? (
            <>
              <StepHeading kicker="Paso 1 de 3" title={steps[0].title} />
              <ReviewStep review={session.review} />
            </>
          ) : currentStepId === "mission" ? (
            <MissionStep key={session.mission.mission?.id} mission={session.mission} />
          ) : (
            <>
              <StepHeading kicker="Paso 3 de 3" title={steps[2].title} />
              <ProductionStep key={session.production.current?.key} production={session.production} />
            </>
          )}
        </section>

        <section className="mt-12">
          <h2 className="text-[22px] font-extrabold">Más práctica</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {TOOLS.map((tool) => (
              <li key={tool.to}>
                <Link to={tool.to} className="card flex items-center gap-4 p-4 transition-colors hover:border-ink/40">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sunken">
                    <Icon name={tool.icon} />
                  </span>
                  <span className="flex-1">
                    <span className="block font-bold">{tool.label}</span>
                    <span className="block text-[15px] text-muted">{tool.text}</span>
                  </span>
                  <Icon name="arrowRight" size={20} className="text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
