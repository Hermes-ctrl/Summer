// =============================================================
// Components/Searchbar.jsx
//
// WEEK 1 — Search bar layout
// WEEK 2 — Made into a controlled input (live filtering)
//
// A "controlled input" means React owns the value.
// Every keystroke → onChange → parent state updates → notes re-filter.
//
// Props:
//   value    — current search text (from parent useState)
//   onChange — updates parent state on every keystroke
// =============================================================

function Searchbar({ value, onChange }) {
  return (
    <div className="relative flex-1">
      {/* Search icon — decorative, positioned inside the input */}
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm select-none pointer-events-none">
        🔍
      </span>

      {/*
        CONTROLLED INPUT:
        value={value}           → React sets what's displayed
        onChange={...}          → called on every keystroke
        Together these keep the input and parent state in sync.
      */}
      <input
        type="text"
        placeholder="Search notes by title..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-blue-400 bg-white"
      />
    </div>
  );
}

export default Searchbar;
