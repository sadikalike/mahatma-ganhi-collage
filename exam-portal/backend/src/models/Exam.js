const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    date: { type: String, required: true }, // YYYY-MM-DD
    time: { type: String, required: true, trim: true }, // e.g. 10:00 AM - 1:00 PM
  },
  { timestamps: true }
);

module.exports = mongoose.model("Exam", examSchema);
