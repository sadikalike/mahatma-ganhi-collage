const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const User = require("../models/User");
const { auth } = require("../middleware/auth");
const { wrap, seatAndVenue } = require("../utils");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  message: { message: "Too many attempts. Try again after some time." },
});

// POST /api/auth/login
router.post("/login", loginLimiter, wrap(async (req, res) => {
  console.log("Frontend ಕಳಿಸಿದ ಡೇಟಾ:", req.body); 
  
  const username = String(req.body.username || "").trim();
  const password = String(req.body.password || "");
  
  const user = await User.findOne({ 
    username: { $regex: new RegExp(`^${username}$`, "i") } 
  });

  console.log("ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಸಿಕ್ಕ ಯೂಸರ್:", user); 

  if (!user) return res.status(400).json({ message: "User not found in database" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Password is wrong" });

  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "8h" });
  res.json({ token, role: user.role, name: user.name });
}));

// GET /api/auth/me
router.get("/me", auth, wrap(async (req, res) => {
  const user = await User.findById(req.user.id)
    .select("-password")
    .populate({ path: "exams", options: { sort: { date: 1 } } });
  if (!user) return res.status(401).json({ message: "Account not found" });
  const exams = user.exams.map((e) => ({
    _id: e._id, code: e.code, name: e.name, date: e.date, time: e.time,
    ...seatAndVenue(user.username, e.code),
  }));
  res.json({ _id: user._id, name: user.name, place: user.place, username: user.username, photo: user.photo, role: user.role, exams });
}));

module.exports = router;