// =============================================================
// Components/Notecard.jsx
//
// WEEK 1 — Displays a single note as a card
// WEEK 2 — Added onDelete and onEdit props
//
// Props:
//   note     — { id, title, body, category, updatedAt }
//   onDelete — called with note.id when Delete is clicked
//   onEdit   — called with the note object when Edit is clicked
// =============================================================

// Category badge colours — matches your existing categoryColors object
const categoryColors = {
  Personal: "bg-blue-100 text-blue-700",
  Work: "bg-green-100 text-green-700",
  Study: "bg-purple-100 text-purple-700",
};

// Small coloured dot next to the badge text
const categoryDots = {
  Personal: "bg-blue-400",
  Work: "bg-green-400",
  Study: "bg-purple-400",
};

function Notecard({ note, onDelete, onEdit }) {
  // Get the colour class for this note's category
  const badgeClass = categoryColors[note.category] || "bg-gray-100 text-gray-600";
  const dotClass = categoryDots[note.category] || "bg-gray-400";

  // Format the date nicely: "1 Jul 2025"
  const formattedDate = new Date(note.updatedAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    // Card wrapper — white card with border and subtle hover shadow
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition duration-300 flex flex-col gap-3 border border-gray-100">

      {/* ── Top row: category badge + date ── */}
      <div className="flex items-center justify-between">

        {/* Category badge with a coloured dot */}
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium mb-3 ${badgeClass}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`}></span>
          {note.category}
        </span>

        {/* Last updated date */}
        <span className="text-xs text-gray-400 mb-3">{formattedDate}</span>
      </div>

      {/* ── Note title ── */}
      <h2 className="font-semibold text-gray-800 text-base leading-snug">
        {note.title}
      </h2>

      {/* ── Note body preview — line-clamp-3 cuts off at 3 lines ── */}
      {note.body ? (
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
          {note.body}
        </p>
      ) : (
        <p className="text-sm text-gray-300 italic">No content yet.</p>
      )}

      {/* ── Action buttons — pushed to the bottom with mt-auto ── */}
      <div className="flex items-center gap-3 mt-auto pt-3 border-t border-gray-100">
        {/* Edit button */}
        <button
          onClick={() => onEdit(note)}
          className="text-xs text-gray-400 hover:text-blue-600 font-medium transition-colors"
        >
          Edit
        </button>

        {/* Delete button */}
        <button
          onClick={() => onDelete(note.id)}
          className="text-xs text-gray-400 hover:text-red-500 font-medium transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Notecard;
