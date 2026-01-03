const subjectService = require("../services/subjectService");

exports.createSubject = async (req, res) => {
  await subjectService.addSubject(req.body);
  res.send("Subject created");
};
