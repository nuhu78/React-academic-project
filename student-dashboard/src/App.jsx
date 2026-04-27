import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";

function App() {
  const students = [
    {
      name: "John Doe",
      id: "101",
      avatar: "https://i.pravatar.cc/100?img=1",
      gpa: 3.8,
      major: "Computer Science",
      courses: ["React", "DSA", "AI"],
    },
    {
      name: "Jane Smith",
      id: "102",
      avatar: "https://i.pravatar.cc/100?img=2",
      gpa: 3.6,
      major: "Software Engineering",
      courses: ["Node", "DBMS", "Cloud"],
    },
    {
      name: "Alex Brown",
      id: "103",
      avatar: "https://i.pravatar.cc/100?img=3",
      gpa: 3.9,
      major: "Data Science",
      courses: ["Python", "ML", "Statistics"],
    },
    {
      name: "Sara Khan",
      id: "104",
      avatar: "https://i.pravatar.cc/100?img=4",
      gpa: 3.7,
      major: "Cyber Security",
      courses: ["Networking", "Linux", "Security"],
    },
  ];

  return (
    <div className="app">
      <DashboardHeader />

      <main className="dashboard">
        <div className="student-list">
          {students.map((student) => (
            <StudentCard key={student.id} {...student} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;