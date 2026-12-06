const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    place: { type: String, trim: true, default: "" },
    username: { type: String, required: true, unique: true, uppercase: true, trim: true },
    password: { type: String, required: true }, // bcrypt hash, never plain text
    role: { type: String, enum: ["admin", "student"], default: "student" },
    photo: { type: String, default: "" }, // small JPEG as data URL (resized in the browser)
    exams: [{ type: mongoose.Schema.Types.ObjectId, ref: "Exam" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
