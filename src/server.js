const express = require("express");

const studentRoutes = require("./routes/studentAttendance");
const teacherRoutes = require("./routes/teacherAttendance");
const staffRoutes = require("./routes/staffAttendance");
const subjectRoutes = require("./routes/subjectRoutes");

const app = express();

app.use(express.json());

app.use("/attendance/student", studentRoutes);
app.use("/attendance/teacher", teacherRoutes);
app.use("/attendance/staff", staffRoutes);
app.use("/subject", subjectRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

console.log(studentRoutes);

