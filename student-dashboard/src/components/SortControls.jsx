import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function SortControls() {
  const { sortBy, setSortBy } = useContext(StudentContext);

  return (
    <div className="sort-controls">
      <button onClick={() => setSortBy("default")}>Default</button>
      <button onClick={() => setSortBy("name")}>Name A-Z</button>
      <button onClick={() => setSortBy("gpa")}>GPA High-Low</button>
    </div>
  );
}

export default SortControls;