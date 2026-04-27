import CourseTag from "./CourseTag";
import StatBadge from "./StateBadge";

function StudentCard({ name, id, avatar, gpa, major, courses }) {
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
    </div>
  );
}

export default StudentCard;