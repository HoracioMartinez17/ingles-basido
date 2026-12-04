// SCREEN: Mini curso de conversación por piezas
import Navigation from "../components/Navigation";
import CourseBlock from "../components/CourseBlock";
import conversationCourse from "../data/conversationCourse";
import Icon from "../components/ui/Icon";
import PageHeader from "../components/ui/PageHeader";
import TopicScene from "../components/illustrations/TopicScene";

export default function ConversationCourse() {
  return (
    <div>
      <Navigation />
      <main className="page">
        <PageHeader
          title="Conversación sin bloquearte"
          lead="Piezas pequeñas para cuando te sacan del guion: pedir que repitan, ganar tiempo, ofrecer una alternativa y cerrar con naturalidad."
          art={<div className="aspect-[16/10] overflow-hidden rounded-xl2"><TopicScene topic="opinions" /></div>}
        />

        <div className="grid gap-6">
          {conversationCourse.map((lesson, i) => (
            <section key={lesson.id} className="rounded-xl2 bg-sunken p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-[16px] font-extrabold text-ground">
                  {i + 1}
                </span>
                <div>
                  <h2 className="text-[22px] font-extrabold">{lesson.title}</h2>
                  <p className="mt-1 text-ink/80">{lesson.description}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {lesson.blocks.map((block) => (
                  <CourseBlock key={block.label} block={block} />
                ))}
              </div>

              <p className="mt-4 flex gap-2 text-[15px]">
                <Icon name="target" size={18} className="mt-0.5 text-brand" />
                <span>
                  <strong>Cuándo usarlo:</strong> {lesson.useCase}
                </span>
              </p>
            </section>
          ))}
        </div>

        <section className="mt-8 flex gap-3 rounded-xl2 bg-a2-soft p-5">
          <Icon name="bulb" className="mt-0.5 text-warn" />
          <div>
            <h3 className="text-[18px] font-bold">Cómo practicarlo</h3>
            <p className="mt-1 text-[15px]">
              Empieza por dominar tres piezas: pedir repetición, ganar tiempo y ofrecer una alternativa.
              Cuando te salgan solas, podrás construir frases nuevas sin quedarte en blanco.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
