const router = require("express").Router();
const Exam = require("../models/Exam");
const User = require("../models/User");
const { auth, adminOnly } = require("../middleware/auth");
const { wrap } = require("../utils");

// Public: used by the landing page timetable
router.get("/", wrap(async (req, res) => res.json(await Exam.find().sort({ date: 1 }))));

router.post("/", auth, adminOnly, wrap(async (req, res) => {
  const { code, name, date, time } = req.body;
  if (!/^[A-Za-z0-9-]+$/.test(code || "") || !name || !/^\d{4}-\d{2}-\d{2}$/.test(date || "") || !time)
    return res.status(400).json({ message: "Enter a valid code (letters and numbers), name, date and time" });
  if (await Exam.findOne({ code: code.toUpperCase() }))
    return res.status(400).json({ message: code.toUpperCase() + " already exists" });
  res.status(201).json(await Exam.create({ code, name, date, time }));
}));

router.delete("/:id", auth, adminOnly, wrap(async (req, res) => {
  await Exam.findByIdAndDelete(req.params.id);
  await User.updateMany({}, { $pull: { exams: req.params.id } });
  res.json({ ok: true });
}));

module.exports = router;
