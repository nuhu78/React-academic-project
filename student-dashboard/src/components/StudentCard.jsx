import { useState } from "react";
import CourseTag from "./CourseTag";
import StatBadge from "./StateBadge";

function StudentCard({ name, id, avatar, gpa, major, courses, onFavoriteChange }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = () => {
    const newValue = !isFavorite;
    setIsFavorite(newValue);
    onFavoriteChange(newValue);
  };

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
        onClick={handleFavorite}
      >
        {isFavorite ? "★ Favorite" : "☆ Add Favorite"}
      </button>
    </div>
  );
}

export default StudentCard;