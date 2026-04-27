import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { StudentContext } from "../context/StudentContext";

function DashboardHeader() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { favorites } = useContext(StudentContext);

  return (
    <header className="dashboard-header">
      <h1>Student Dashboard</h1>
      <p>Manage student data efficiently</p>

      <nav>
        <a href="#">Home</a>
        <a href="#">Students</a>
        <a href="#">Settings</a>
      </nav>

      <h3>Total Favorites: {favorites.length}</h3>

      <button onClick={toggleTheme} className="theme-btn">
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </header>
  );
}

export default DashboardHeader;