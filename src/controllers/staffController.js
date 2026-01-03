const attendanceService = require("../services/attendanceService");

exports.markAttendance = async (req, res) => {
  await attendanceService.markStaffAttendance(req.body);
  res.send("Staff attendance marked");
};
