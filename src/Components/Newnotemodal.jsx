import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { CATEGORIES } from "../data/notes";

const EMPTY_FORM = { title: "", body: "", category: "Personal" };

export default function NewNoteModal({ open, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const titleRef = useRef(null);

  // Reset the form each time the modal opens, and focus the title field.
  useEffect(() => {
    if (open) {
      setForm(EMPTY_FORM);
      // wait a tick so the input has mounted/is visible before focusing
      const id = requestAnimationFrame(() => titleRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [open]);

  // Let Escape close the modal.
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const canSave = form.title.trim().length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSave) return;
    onSave({
      title: form.title.trim(),
      body: form.body.trim(),
      category: form.category,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/30 px-4 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-note-heading"
        className="w-full max-w-md rounded-lg border border-line bg-paper-raised p-6 shadow-[0_20px_50px_rgba(33,38,46,0.25)]"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2
            id="new-note-heading"
            className="font-display text-xl font-medium text-ink"
          >
            New note
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1 text-ink-faint transition hover:bg-paper hover:text-ink focus:outline-none focus:ring-2 focus:ring-brand/30"
          >
            <X className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="note-title"
              className="font-mono text-[11px] uppercase tracking-wide text-ink-faint"
            >
              Title
            </label>
            <input
              id="note-title"
              ref={titleRef}
              type="text"
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              placeholder="Give it a name…"
              required
              className="rounded-md border border-line bg-paper px-3 py-2 font-sans text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="note-body"
              className="font-mono text-[11px] uppercase tracking-wide text-ink-faint"
            >
              Note
            </label>
            <textarea
              id="note-body"
              value={form.body}
              onChange={(e) =>
                setForm((f) => ({ ...f, body: e.target.value }))
              }
              placeholder="Write something…"
              rows={4}
              className="resize-none rounded-md border border-line bg-paper px-3 py-2 font-sans text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wide text-ink-faint">
              Category
            </span>
            <div className="flex gap-2">
              {Object.values(CATEGORIES).map((cat) => {
                const active = form.category === cat.label;
                return (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() =>
                      setForm((f) => ({ ...f, category: cat.label }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wide transition ${
                      active
                        ? `${cat.soft} ${cat.text} ring-1 ring-inset ring-current`
                        : "bg-paper text-ink-faint hover:text-ink"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${cat.bg}`} />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 font-sans text-sm font-medium text-ink-soft transition hover:text-ink focus:outline-none focus:ring-2 focus:ring-brand/20"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSave}
              className="rounded-full bg-brand px-4 py-2 font-sans text-sm font-medium text-paper-raised shadow-sm transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:ring-offset-2 focus:ring-offset-paper-raised"
            >
              Save note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
