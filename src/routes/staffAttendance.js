const express = require("express");
const router = express.Router();
const staffController = require("../controllers/staffController");

router.post("/", staffController.markAttendance);

module.exports = router;
