const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { auth, adminOnly } = require("../middleware/auth");
const { wrap } = require("../utils");

router.use(auth, adminOnly); // every route below is admin only

router.get("/", wrap(async (req, res) =>
  res.json(await User.find({ role: "student" }).select("-password").sort({ createdAt: -1 }))));

router.post("/", wrap(async (req, res) => {
  const { name, place, username, password, exams = [] } = req.body;
  const u = String(username || "").trim().toUpperCase();
  if (!name || !place || String(password || "").length < 4)
    return res.status(400).json({ message: "Enter name, place, username and a password of at least 4 characters" });
  if (!/^[A-Z0-9._-]+$/.test(u))
    return res.status(400).json({ message: "Username can have only letters, numbers, dot, dash and underscore" });
  if (await User.findOne({ username: u }))
    return res.status(400).json({ message: "This username is already used" });
  const s = await User.create({ name, place, username: u, password: await bcrypt.hash(String(password), 10), exams });
  res.status(201).json({ ...s.toObject(), password: undefined });
}));

router.put("/:id/exams", wrap(async (req, res) => {
  const s = await User.findOneAndUpdate({ _id: req.params.id, role: "student" }, { exams: req.body.exams || [] }, { new: true }).select("-password");
  if (!s) return res.status(404).json({ message: "Student not found" });
  res.json(s);
}));

router.put("/:id/photo", wrap(async (req, res) => {
  const photo = String(req.body.photo || "");
  if (!photo.startsWith("data:image/")) return res.status(400).json({ message: "Invalid image" });
  const s = await User.findOneAndUpdate({ _id: req.params.id, role: "student" }, { photo }, { new: true }).select("-password");
  if (!s) return res.status(404).json({ message: "Student not found" });
  res.json(s);
}));

router.put("/:id/password", wrap(async (req, res) => {
  const pw = String(req.body.password || "");
  if (pw.length < 4) return res.status(400).json({ message: "Password must be at least 4 characters" });
  const s = await User.findOneAndUpdate({ _id: req.params.id, role: "student" }, { password: await bcrypt.hash(pw, 10) });
  if (!s) return res.status(404).json({ message: "Student not found" });
  res.json({ ok: true });
}));

router.delete("/:id", wrap(async (req, res) => {
  await User.deleteOne({ _id: req.params.id, role: "student" });
  res.json({ ok: true });
}));

module.exports = router;
