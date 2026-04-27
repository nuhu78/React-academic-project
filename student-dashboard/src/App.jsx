import { useContext, useEffect } from "react";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import AddStudentForm from "./components/AddStudentForm";
import { StudentContext } from "./context/StudentContext";
import { ThemeContext } from "./context/ThemeContext";

function App() {
  const { sortedStudents, loading } = useContext(StudentContext);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    document.title = `Dashboard — ${sortedStudents.length} Students`;
  }, [sortedStudents.length]);

  return (
    <div className={`app ${theme}`}>
      <DashboardHeader />

      <main className="dashboard">
        <AddStudentForm />

        <SearchBar />

        <SortControls />

        {loading ? (
          <p className="loading">Loading students...</p>
        ) : (
          <div className="student-list">
            {sortedStudents.map((student) => (
              <StudentCard key={student.id} {...student} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;