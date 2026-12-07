// 1. DNS Fix
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true
}));
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => res.send("Backend is running successfully!"));
app.get("/api/health", (req, res) => res.json({ ok: true }));

app.use("/api/auth", require("./src/routes/auth"));
app.use("/api/exams", require("./src/routes/exams"));
app.use("/api/students", require("./src/routes/students"));

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

app.use((err, req, res, next) => {
  if (err.name === "CastError") return res.status(400).json({ message: "Invalid id format" });
  if (err.status && err.status < 500) return res.status(err.status).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

// Vercel ನಲ್ಲಿ ಸರ್ವರ್ ಆಟೋಮ್ಯಾಟಿಕ್ ಆಗಿ ರನ್ ಆಗುತ್ತದೆ, ಹಾಗಾಗಿ app.listen ಬೇಡ.
// ಆದರೆ ಲೋಕಲ್ ಆಗಿ ರನ್ ಮಾಡಲು ಇದು ಬೇಕು.
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  connectDB().then(() => {
    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
  });
} else {
  // Vercel ನಲ್ಲಿ ಡೇಟಾಬೇಸ್ ಕನೆಕ್ಟ್ ಆಗಲು
  connectDB().catch(err => console.error("DB Connection Error:", err));
}

module.exports = app;