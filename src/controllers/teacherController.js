const attendanceService = require("../services/attendanceService");

exports.markAttendance = async (req, res) => {
  await attendanceService.markTeacherAttendance(req.body);
  res.send("Teacher attendance marked");
};
