// SCREEN: "Mi ruta". El temario A1 → A2 → B1 dibujado como líneas de metro:
// cada unidad es una estación, con su ilustración, sus capacidades y su estado.
import { useMemo } from "react";
import { Link } from "react-router-dom";
import Navigation from "../components/Navigation";
import Icon from "../components/ui/Icon";
import LevelPill, { LEVEL_BG, LEVEL_SOFT } from "../components/ui/LevelPill";
import TopicScene from "../components/illustrations/TopicScene";
import { levels, topics, units } from "../data/curriculum";
import { useProgress } from "../context/ProgressContext";
import { MISSIONS_DONE_KEY } from "../hooks/useDailySession";

const LINE_BORDER = { A1: "border-a1", A2: "border-a2", B1: "border-b1" };

function readDone() {
  try {
    return JSON.parse(window.localStorage.getItem(MISSIONS_DONE_KEY) || "[]");
  } catch {
    return [];
  }
}

export default function Path() {
  const { getCanDoMastery } = useProgress();
  const done = useMemo(() => new Set(readDone()), []);

  const unitState = (unit) => {
    const missionsDone = unit.missions.filter((m) => done.has(m.id)).length;
    const canDoAchieved = unit.canDo.filter((_, i) => getCanDoMastery(`${unit.id}-cd${i + 1}`).achieved).length;
    return { missionsDone, canDoAchieved, complete: missionsDone === unit.missions.length };
  };
  const nextUnitId = units.find((u) => !unitState(u).complete)?.id;

  const totals = levels.map((level) => {
    const list = units.filter((u) => u.level === level.id);
    return { id: level.id, total: list.length, complete: list.filter((u) => unitState(u).complete).length };
  });

  return (
    <div>
      <Navigation />
      <main className="page">
        <header className="mb-10">
          <h1 className="page-title">Mi ruta hasta el B1</h1>
          <p className="page-lead">
            Cada estación es una situación real, de la sala del restaurante a contar tu fin de semana.
            Avanzas completando su misión en la sesión de hoy.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-2 sm:max-w-lg">
            {totals.map((t) => (
              <div key={t.id} className={`rounded-2xl p-3 ${LEVEL_SOFT[t.id]}`}>
                <LevelPill level={t.id} />
                <p className="mt-2 text-[22px] font-extrabold leading-none">
                  {t.complete}
                  <span className="text-[15px] font-semibold text-muted">/{t.total}</span>
                </p>
                <p className="text-[13px] text-muted">estaciones</p>
              </div>
            ))}
          </div>
        </header>

        {levels.map((level) => (
          <section key={level.id} className="mb-12">
            <div className="mb-5 flex items-start gap-3">
              <span className={`mt-1 h-8 w-8 shrink-0 rounded-full ${LEVEL_BG[level.id]}`} aria-hidden="true" />
              <div>
                <h2 className="text-[24px] font-extrabold">{level.name}</h2>
                <p className="mt-1 max-w-2xl text-muted">{level.goal}</p>
              </div>
            </div>

            <ol className={`ml-[15px] border-l-[6px] ${LINE_BORDER[level.id]} pl-6 sm:pl-8`}>
              {units
                .filter((u) => u.level === level.id)
                .map((unit) => {
                  const state = unitState(unit);
                  const topic = topics.find((t) => t.id === unit.topic);
                  const isNext = unit.id === nextUnitId;
                  return (
                    <li key={unit.id} className="relative pb-5 last:pb-0">
                      <span
                        className={`absolute -left-[calc(1.5rem+15px)] top-6 flex h-6 w-6 items-center justify-center rounded-full border-[5px] sm:-left-[calc(2rem+15px)] ${
                          state.complete
                            ? `${LINE_BORDER[level.id]} ${LEVEL_BG[level.id]} text-white`
                            : `${LINE_BORDER[level.id]} bg-ground`
                        }`}
                        aria-hidden="true"
                      />
                      <article
                        className={`card grid grid-cols-[88px_minmax(0,1fr)] overflow-hidden sm:grid-cols-[240px_minmax(0,1fr)] ${
                          isNext ? "border-2 border-ink" : ""
                        }`}
                      >
                        <div className="h-full min-h-[104px]">
                          <TopicScene topic={unit.topic} />
                        </div>
                        <div className="p-4">
                          <p className="text-[13px] font-semibold text-muted">{topic?.name}</p>
                          <h3 className="mt-0.5 text-[18px] font-bold leading-snug">{unit.title}</h3>
                          <ul className="mt-2 hidden space-y-1 text-[14px] text-muted sm:block">
                            {unit.canDo.map((text) => (
                              <li key={text} className="flex gap-2">
                                <Icon name="check" size={16} className="mt-1 text-muted/60" />
                                {text}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px]">
                            {state.complete ? (
                              <span className="flex items-center gap-1 font-bold text-ok">
                                <Icon name="check" size={16} strokeWidth={3} /> Completada
                              </span>
                            ) : isNext ? (
                              <Link to="/" className="flex items-center gap-1 font-bold text-brand">
                                Tu próxima misión <Icon name="arrowRight" size={16} />
                              </Link>
                            ) : (
                              <span className="text-muted">
                                {unit.missions.length} {unit.missions.length === 1 ? "misión" : "misiones"}
                              </span>
                            )}
                            <span className="text-muted">
                              {state.canDoAchieved}/{unit.canDo.length} «Puedo…»
                            </span>
                          </p>
                        </div>
                      </article>
                    </li>
                  );
                })}
            </ol>
          </section>
        ))}
      </main>
    </div>
  );
}
