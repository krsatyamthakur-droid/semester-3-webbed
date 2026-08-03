import React from "react";
import { Link } from "react-router-dom";

// Example 2: a list page that links to a dynamic route "/students/:id"
const students = [
  { id: 1, name: "Rahul Singh", course: "B.Tech AI And DS" },
  { id: 2, name: "Rakesh Sharma", course: "B.Tech IT" },
  { id: 3, name: "Ritesh", course: "B.Tech CSE" },
];

const Students = () => {
  return (
    <div>
      <h2>Students</h2>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            <Link to={`/students/${student.id}`}>{student.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export { students };
export default Students;
