
import react from "react";
function StudentList() {
  return (
    <div>
      <h1>Student Details</h1>

      <StudentCard
        name="Rahul Singh"
        rollNo="101"
        course="B.Tech AI And DS"
      />
      <StudentCard
        name="Rakesh Sharma"
        rollNo="134302"
        course="B.Tech IT"
      />
      <StudentCard
        name="Ritesh"
        rollNo="103342"
        course="B.Tech CSE"
      />

    </div>
  );
}

export default StudentList;