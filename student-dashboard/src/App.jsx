import { useEffect, useState } from "react";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";

function App() {
  const [students, setStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      fetch("https://dummyjson.com/users?limit=8")
        .then((res) => res.json())
        .then((data) => {
          const formattedStudents = data.users.map((user) => ({
            name: `${user.firstName} ${user.lastName}`,
            id: user.id,
            avatar: user.image,
            gpa: Number((Math.random() * (4.0 - 2.5) + 2.5).toFixed(1)),
            major: user.company.department,
            courses: ["React", "JavaScript", "CSS"],
          }));

          setStudents(formattedStudents);
          setLoading(false);
        });
    }, 1500);
  }, []);

  const filteredStudents = students.filter((student) => {
    const query = searchQuery.toLowerCase();

    return (
      student.name.toLowerCase().includes(query) ||
      student.major.toLowerCase().includes(query)
    );
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    if (sortBy === "gpa") {
      return b.gpa - a.gpa;
    }

    return 0;
  });

  useEffect(() => {
    document.title = `Dashboard — ${sortedStudents.length} Students`;
  }, [sortedStudents.length]);

  const handleFavoriteChange = (isFavorite) => {
    setFavoriteCount((prevCount) =>
      isFavorite ? prevCount + 1 : prevCount - 1
    );
  };

  return (
    <div className="app">
      <DashboardHeader favoriteCount={favoriteCount} />

      <main className="dashboard">
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <SortControls sortBy={sortBy} setSortBy={setSortBy} />

        {loading ? (
          <p className="loading">Loading students...</p>
        ) : (
          <div className="student-list">
            {sortedStudents.map((student) => (
              <StudentCard
                key={student.id}
                {...student}
                onFavoriteChange={handleFavoriteChange}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;