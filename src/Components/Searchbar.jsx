function SearchBar() {
  return (
    <input
      type="text"
      placeholder="Search notes..."
      className="w-full md:w-96 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}

export default SearchBar;