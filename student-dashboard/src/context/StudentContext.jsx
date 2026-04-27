import { createContext, useEffect, useState } from "react";

export const StudentContext = createContext();

function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(students.length === 0);

  useEffect(() => {
    if (students.length === 0) {
      setTimeout(() => {
        fetch("https://dummyjson.com/users?limit=8")
          .then((res) => res.json())
          .then((data) => {
            const formattedStudents = data.users.map((user) => ({
              name: `${user.firstName} ${user.lastName}`,
              id: String(user.id),
              avatar: user.image,
              gpa: Number((Math.random() * (4.0 - 2.5) + 2.5).toFixed(1)),
              major: user.company.department,
              courses: ["React", "JavaScript", "CSS"],
            }));

            setStudents(formattedStudents);
            setLoading(false);
          });
      }, 1500);
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    setStudents((prevStudents) => [...prevStudents, student]);
  };

  const removeStudent = (id) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );

    setFavorites((prevFavorites) =>
      prevFavorites.filter((favoriteId) => favoriteId !== id)
    );
  };

  const toggleFavorite = (id) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(id)
        ? prevFavorites.filter((favoriteId) => favoriteId !== id)
        : [...prevFavorites, id]
    );
  };

  const filteredStudents = students.filter((student) => {
    const query = searchQuery.toLowerCase();

    return (
      student.name.toLowerCase().includes(query) ||
      student.major.toLowerCase().includes(query)
    );
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "gpa") return b.gpa - a.gpa;
    return 0;
  });

  return (
    <StudentContext.Provider
      value={{
        students,
        sortedStudents,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        favorites,
        toggleFavorite,
        addStudent,
        removeStudent,
        loading,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;