const attendanceService = require("../services/attendanceService");

exports.markAttendance = async (req, res) => {
  const data = req.body;

  await attendanceService.markStudentAttendance(data);

  res.send("Student attendance marked");
};
