// VIEW: Una pieza del mini curso de conversación.
import SpeakButton from "./SpeakButton";

export default function CourseBlock({ block }) {
  return (
    <div className="h-full rounded-2xl bg-surface p-4">
      <p className="text-[13px] font-bold text-brand">{block.label}</p>
      <div className="mt-1 flex items-start justify-between gap-2">
        <p className="font-bold leading-snug">{block.english}</p>
        <SpeakButton text={block.english} />
      </div>
      <p className="mt-1 text-[15px] text-ink/75">{block.spanish}</p>
      {block.pronunciation && <p className="mt-1 text-[13px] text-muted">{block.pronunciation}</p>}
    </div>
  );
}
