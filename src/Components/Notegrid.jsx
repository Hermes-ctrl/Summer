import NoteCard from "./NoteCard";

export default function NoteGrid({ notes, onDelete }) {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center gap-1 rounded-lg border border-dashed border-line py-16 text-center">
        <p className="font-display text-lg text-ink">No notes match</p>
        <p className="font-sans text-sm text-ink-soft">
          Try a different search term.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
}
