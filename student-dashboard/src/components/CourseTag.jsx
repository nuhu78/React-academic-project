function CourseTag({ courseName, color }) {
  return <span className={`course-tag ${color}`}>{courseName}</span>;
}

export default CourseTag;