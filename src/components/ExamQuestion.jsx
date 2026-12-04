// VIEW: Una pregunta del examen: frase en inglés y opciones en español.
import Icon from "./ui/Icon";

export default function ExamQuestion({ phrase, options, selectedAnswer, answered, onAnswer }) {
  const isCorrect = selectedAnswer === phrase.spanish;

  return (
    <div className="card p-5 sm:p-8">
      <p className="label">¿Qué significa?</p>
      <h2 className="mt-2 text-[28px] font-extrabold leading-tight sm:text-[34px]">{phrase.english}</h2>

      <div className="mt-6 grid gap-3">
        {options.map((option, index) => {
          const chosen = selectedAnswer === option;
          const right = answered && option === phrase.spanish;
          const wrong = chosen && !isCorrect;
          return (
            <button
              type="button"
              key={index}
              onClick={() => onAnswer(option)}
              disabled={answered}
              className={`flex min-h-[56px] items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-[16px] font-semibold transition-colors ${
                right
                  ? "border-ok bg-ok-soft"
                  : wrong
                    ? "border-bad bg-bad-soft"
                    : answered
                      ? "border-line text-muted"
                      : "border-line hover:border-ink/40"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[14px] font-extrabold ${
                  right ? "bg-ok text-white" : wrong ? "bg-bad text-white" : "bg-sunken text-ink"
                }`}
              >
                {right ? <Icon name="check" size={18} strokeWidth={3} /> : wrong ? <Icon name="close" size={16} strokeWidth={3} /> : String.fromCharCode(65 + index)}
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {answered && (
        <p className={`mt-5 text-[18px] font-extrabold ${isCorrect ? "text-ok" : "text-bad"}`}>
          {isCorrect ? "¡Correcto!" : "No era esa. Irá a tus repasos."}
        </p>
      )}
    </div>
  );
}
