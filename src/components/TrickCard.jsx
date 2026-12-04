// VIEW: Un truco gramatical: explicación, ejemplos en contexto y consejo final.
import Icon from "./ui/Icon";
import SpeakButton from "./SpeakButton";

const CATEGORY = { grammar: "Tiempos verbales", service: "Servicio al cliente", hotel: "Hotel" };

export default function TrickCard({ trick }) {
  return (
    <article className="card p-5 sm:p-6">
      <p className="text-[13px] font-semibold text-muted">{CATEGORY[trick.category] || "Truco"}</p>
      <h3 className="mt-1 text-[22px] font-extrabold">{trick.title}</h3>
      <p className="mt-3 text-[16px] text-ink/85">{trick.explanation}</p>

      <ul className="mt-5 divide-y divide-line rounded-2xl bg-sunken">
        {trick.examples.map((example, index) => (
          <li key={index} className="flex items-start gap-3 p-4">
            <div className="flex-1">
              <p className="font-bold">{example.english}</p>
              <p className="text-[15px] text-ink/75">{example.spanish}</p>
              {example.pronunciation && (
                <p className="mt-1 text-[13px] text-muted">{example.pronunciation}</p>
              )}
            </div>
            <SpeakButton text={example.english} />
          </li>
        ))}
      </ul>

      {trick.tips && (
        <p className="mt-4 flex gap-2 text-[15px]">
          <Icon name="bulb" size={18} className="mt-0.5 text-warn" />
          {trick.tips}
        </p>
      )}
    </article>
  );
}
