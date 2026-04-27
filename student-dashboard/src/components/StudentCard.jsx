import { useContext } from "react";
import CourseTag from "./CourseTag";
import StatBadge from "./StateBadge";
import { StudentContext } from "../context/StudentContext";

function StudentCard({ name, id, avatar, gpa, major, courses }) {
  const { favorites, toggleFavorite, removeStudent } =
    useContext(StudentContext);

  const isFavorite = favorites.includes(id);

  return (
    <div className="student-card">
      <img src={avatar} alt={name} className="student-avatar" />

      <h2>{name}</h2>
      <p>ID: {id}</p>
      <p>Major: {major}</p>

      <div className="stats">
        <StatBadge label="GPA" value={gpa} />
      </div>

      <div className="courses">
        {courses.map((course, index) => (
          <CourseTag key={index} courseName={course} color="blue" />
        ))}
      </div>

      <button
        className={isFavorite ? "favorite active" : "favorite"}
        onClick={() => toggleFavorite(id)}
      >
        {isFavorite ? "★ Favorite" : "☆ Add Favorite"}
      </button>

      <button className="remove-btn" onClick={() => removeStudent(id)}>
        Remove Student
      </button>
    </div>
  );
}

export default StudentCard;