
function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search by name or major..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  );
}

export default SearchBar;