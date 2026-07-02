import { Plus } from "lucide-react";

export default function NewNoteButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand px-4 py-2.5 font-sans text-sm font-medium text-paper-raised shadow-sm transition hover:bg-brand-dark active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-brand/30 focus:ring-offset-2 focus:ring-offset-paper"
    >
      <Plus className="h-4 w-4" strokeWidth={2.5} />
      New note
    </button>
  );
}
