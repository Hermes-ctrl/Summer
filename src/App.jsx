import SearchBar from "./components/SearchBar";
import NewNoteButton from "./components/NewNoteButton";
import NoteGrid from "./components/NoteGrid";
import { notes } from "./data/notes";

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <h1 className="text-4xl font-bold text-slate-800">
            📝 Notes App
          </h1>

          <NewNoteButton />
        </div>

        {/* Search */}
        <div className="mb-8">
          <SearchBar />
        </div>

        {/* Notes */}
        <NoteGrid notes={notes} />
      </div>
    </div>
  );
}

export default App;