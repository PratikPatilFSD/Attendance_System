const db = require("../config/db");

exports.markStudentAttendance = (data) => {
  return db.query(
    `INSERT INTO student_attendance
     (student_id, subject_id, attendance_date, status)
     VALUES ($1, $2, $3, $4)`,
    [data.student_id, data.subject_id, data.attendance_date, data.status]
  );
};

exports.markTeacherAttendance = (data) => {
  return db.query(
    `INSERT INTO teacher_attendance
     (teacher_id, attendance_date, status)
     VALUES ($1, $2, $3)`,
    [data.teacher_id, data.attendance_date, data.status]
  );
};

exports.markStaffAttendance = (data) => {
  return db.query(
    `INSERT INTO staff_attendance
     (staff_id, attendance_date, status)
     VALUES ($1, $2, $3)`,
    [data.staff_id, data.attendance_date, data.status]
  );
};
