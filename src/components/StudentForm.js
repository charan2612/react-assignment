import React, { useState, useEffect } from "react";

function StudentForm({ addStudent, updateStudent, editing }) {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: ""
  });

  useEffect(() => {
    if (editing) setStudent(editing);
  }, [editing]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!student.name || !student.email || !student.age) {
      alert("All fields required");
      return;
    }

    if (!validateEmail(student.email)) {
      alert("Invalid email format");
      return;
    }

    if (editing) updateStudent(student);
    else addStudent(student);

    setStudent({ name: "", email: "", age: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
      />

      <input
        name="age"
        placeholder="Age"
        value={student.age}
        onChange={handleChange}
      />

      <button type="submit">
        {editing ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
}

export default StudentForm;