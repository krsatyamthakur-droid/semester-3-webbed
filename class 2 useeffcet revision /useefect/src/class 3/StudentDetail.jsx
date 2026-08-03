import React from "react";
import { useParams, Link } from "react-router-dom";
import { students } from "./Students";

// Example 3: reading the ":id" part of the URL with useParams()
const StudentDetail = () => {
  const { id } = useParams();
  const student = students.find((s) => s.id === Number(id));

  if (!student) {
    return (
      <div>
        <h2>Student not found</h2>
        <Link to="/students">Back to list</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>{student.name}</h2>
      <p>Roll no: {student.id}</p>
      <p>Course: {student.course}</p>
      <Link to="/students">Back to list</Link>
    </div>
  );
};

export default StudentDetail;
