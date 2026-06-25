const categoryColors = {
  Personal: "bg-blue-100 text-blue-700",
  Work: "bg-green-100 text-green-700",
  Study: "bg-purple-100 text-purple-700",
};

function NoteCard({ note }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition duration-300">
      <span
        className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${categoryColors[note.category]}`}
      >
        {note.category}
      </span>

      <h2 className="text-xl font-semibold text-gray-800">
        {note.title}
      </h2>

      <p className="text-gray-600 mt-2">
        {note.content}
      </p>
    </div>
  );
}

export default NoteCard;