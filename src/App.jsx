import { useEffect, useMemo, useState } from "react";
import SearchBar from "./components/SearchBar";
import NewNoteButton from "./components/NewNoteButton";
import NoteGrid from "./components/NoteGrid";
import NewNoteModal from "./components/NewNoteModal";
import { initialNotes } from "./data/notes";

export default function App() {
  const [notes, setNotes] = useState(initialNotes);
  const [query, setQuery] = useState("");
  const [isModalOpen, setModalOpen] = useState(false);

  // Live search: filter by title as the user types (also matches body/category).
  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(q) ||
        note.body.toLowerCase().includes(q) ||
        note.category.toLowerCase().includes(q)
    );
  }, [notes, query]);

  // Log the note count to the console any time the notes list changes.
  useEffect(() => {
    console.log(`Note count: ${notes.length}`);
  }, [notes]);

  const handleAddNote = ({ title, body, category }) => {
    const newNote = {
      id: crypto.randomUUID(),
      title,
      body,
      category,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setNotes((prev) => [newNote, ...prev]);
    setModalOpen(false);
  };

  const handleDeleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  return (
    <div className="bg-grain min-h-screen">
      <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8">
        <header className="mb-8 flex flex-col gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
              Notewise
            </p>
            <h1 className="mt-1 font-display text-3xl font-medium text-ink sm:text-4xl">
              Your notes, at a glance
            </h1>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <SearchBar value={query} onChange={setQuery} />
            <NewNoteButton onClick={() => setModalOpen(true)} />
          </div>
        </header>

        <main>
          <NoteGrid notes={filteredNotes} onDelete={handleDeleteNote} />
        </main>
      </div>

      <NewNoteModal
        open={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleAddNote}
      />
    </div>
  );
}
