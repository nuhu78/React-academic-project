import { useContext, useEffect, useState } from "react";
import { StudentContext } from "../context/StudentContext";

function AddStudentForm() {
  const { students, addStudent } = useContext(StudentContext);

  const [formData, setFormData] = useState({
    name: "",
    id: "",
    major: "",
    gpa: "",
    courses: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [success]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!formData.id.trim()) {
      newErrors.id = "Student ID is required.";
    } else if (!/^\d+$/.test(formData.id)) {
      newErrors.id = "Student ID must be numeric.";
    } else if (students.some((student) => student.id === formData.id)) {
      newErrors.id = "Student ID must be unique.";
    }

    if (!formData.major.trim()) {
      newErrors.major = "Major is required.";
    }

    const gpaNumber = Number(formData.gpa);

    if (!formData.gpa.trim()) {
      newErrors.gpa = "GPA is required.";
    } else if (gpaNumber < 0 || gpaNumber > 4) {
      newErrors.gpa = "GPA must be between 0 and 4.0.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const newStudent = {
      name: formData.name,
      id: formData.id,
      avatar: `https://i.pravatar.cc/100?u=${formData.id}`,
      gpa: Number(formData.gpa),
      major: formData.major,
      courses: formData.courses
        .split(",")
        .map((course) => course.trim())
        .filter(Boolean),
    };

    addStudent(newStudent);

    setFormData({
      name: "",
      id: "",
      major: "",
      gpa: "",
      courses: "",
    });

    setSuccess(true);
  };

  return (
    <form className="add-student-form" onSubmit={handleSubmit}>
      <h2>Add New Student</h2>

      {success && <p className="success">Student added successfully!</p>}

      <input
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
      />
      {errors.name && <small>{errors.name}</small>}

      <input
        name="id"
        placeholder="Student ID"
        value={formData.id}
        onChange={handleChange}
      />
      {errors.id && <small>{errors.id}</small>}

      <input
        name="major"
        placeholder="Major"
        value={formData.major}
        onChange={handleChange}
      />
      {errors.major && <small>{errors.major}</small>}

      <input
        name="gpa"
        placeholder="GPA"
        value={formData.gpa}
        onChange={handleChange}
      />
      {errors.gpa && <small>{errors.gpa}</small>}

      <input
        name="courses"
        placeholder="Courses: React, JavaScript, CSS"
        value={formData.courses}
        onChange={handleChange}
      />

      <button type="submit">Add Student</button>
    </form>
  );
}

export default AddStudentForm;