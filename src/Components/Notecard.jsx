import { X } from "lucide-react";
import { CATEGORIES } from "../data/notes";

export default function NoteCard({ note, onDelete }) {
  const cat = CATEGORIES[note.category];

  return (
    <article
      className="group relative flex h-full flex-col rounded-lg border border-line bg-paper-raised p-5 pt-6 shadow-[0_1px_2px_rgba(33,38,46,0.04)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(33,38,46,0.08)]"
    >
      {/* punch hole, card-catalog signature */}
      <span
        aria-hidden="true"
        className="absolute left-5 top-0 h-3 w-3 -translate-y-1/2 rounded-full bg-paper ring-1 ring-inset ring-line"
      />

      {onDelete && (
        <button
          type="button"
          onClick={() => onDelete(note.id)}
          aria-label={`Delete "${note.title}"`}
          className="absolute right-3 top-3 rounded-full p-1 text-ink-faint opacity-0 transition hover:bg-paper hover:text-ink group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-brand/30"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2.5} />
        </button>
      )}

      <div className="mb-3 flex items-center justify-between gap-3 pr-5">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full ${cat.soft} px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wide ${cat.text}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${cat.bg}`} />
          {cat.label}
        </span>
        <time
          dateTime={note.updatedAt}
          className="font-mono text-[11px] text-ink-faint"
        >
          {formatDate(note.updatedAt)}
        </time>
      </div>

      <h3 className="font-display text-lg font-medium leading-snug text-ink">
        {note.title}
      </h3>

      <div className="my-3 border-t border-dashed border-line" />

      <p className="line-clamp-4 flex-1 font-sans text-sm leading-relaxed text-ink-soft">
        {note.body}
      </p>
    </article>
  );
}

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
