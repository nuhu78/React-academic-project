
function SortControls({ sortBy, setSortBy }) {
  return (
    <div className="sort-controls">
      <button onClick={() => setSortBy("default")}>Default</button>
      <button onClick={() => setSortBy("name")}>Name A-Z</button>
      <button onClick={() => setSortBy("gpa")}>GPA High-Low</button>
    </div>
  );
}

export default SortControls;