import { useState, useEffect } from "react";

function NewNoteModal({ noteToEdit, onSave, onClose }) {

  // ── Controlled input state ──────────────────────────────────
  // Each form field has its own useState variable.
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("Personal");
  const [titleError, setTitleError] = useState(false);

  // ── useEffect: pre-fill the form when editing ───────────────
  // This runs whenever noteToEdit changes.
  // If noteToEdit is a real note → fill the fields.
  // If noteToEdit is null (new note) → clear the fields.
  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title);
      setBody(noteToEdit.body || "");
      setCategory(noteToEdit.category || "Personal");
    } else {
      setTitle("");
      setBody("");
      setCategory("Personal");
    }
  }, [noteToEdit]);

  // ── Handle form submit ──────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop the browser from refreshing the page

    // Validate — title must not be empty
    if (!title.trim()) {
      setTitleError(true);
      return;
    }

    // Pass the form data up to App.jsx
    onSave({ title: title.trim(), body: body.trim(), category });

    // Reset the form (ready for the next note)
    setTitle("");
    setBody("");
    setCategory("Personal");
    setTitleError(false);
  };

  return (
    // Dark backdrop — clicking it closes the modal
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 px-4"
      onClick={onClose}
    >
      {/* Modal box — stopPropagation prevents backdrop click from firing */}
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-gray-800">
            {noteToEdit ? "Edit Note" : "New Note"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Title — required field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setTitleError(false); // Clear error as user types
              }}
              placeholder="Give your note a title"
              className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400 ${
                titleError ? "border-red-400 bg-red-50" : "border-gray-300"
              }`}
            />
            {titleError && (
              <p className="text-xs text-red-500 mt-1">Title is required.</p>
            )}
          </div>

          {/* Body */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Content
            </label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your note here..."
              rows={5}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400 resize-none"
            />
          </div>

          {/* Category dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400 bg-white"
            >
              <option value="Personal">Personal</option>
              <option value="Work">Work</option>
              <option value="Study">Study</option>
            </select>
          </div>

          {/* Action buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-500 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              {noteToEdit ? "Save Changes" : "Add Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NewNoteModal;
