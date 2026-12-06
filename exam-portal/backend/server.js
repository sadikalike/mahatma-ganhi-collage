// 1. DNS Fix (MongoDB Atlas querySrv ECONNREFUSED ಎರರ್ ಸರಿಪಡಿಸಲು)
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

// 2. Environment Variables
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const app = express();

// 3. Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true
}));
app.use(express.json({ limit: "1mb" }));

// 4. Test Routes
app.get("/", (req, res) => res.send("Backend is running successfully!"));
app.get("/api/health", (req, res) => res.json({ ok: true }));

// 5. API Routes
app.use("/api/auth", require("./src/routes/auth"));
app.use("/api/exams", require("./src/routes/exams"));
app.use("/api/students", require("./src/routes/students"));

// 6. 404 Handler
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// 7. Error Handler
app.use((err, req, res, next) => {
  if (err.name === "CastError") return res.status(400).json({ message: "Invalid id format" });
  if (err.status && err.status < 500) return res.status(err.status).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

// 8. Start Server & Connect DB
const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
  .catch((e) => { 
    console.error("Startup failed:", e.message); 
    process.exit(1); 
  });