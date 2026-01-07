const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const PORT = 3000;

// middleware
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Naveen@123mysql",   // your MySQL password
  database: "ai_chatbot_db"
});

// connect to DB
db.connect(err => {
  if (err) {
    console.error("Database connection failed ❌", err);
    return;
  }
  console.log("MySQL connected ✅");
});

// test route
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

// save chat message
app.post("/save", (req, res) => {
  const { role, message } = req.body;

  const sql = "INSERT INTO chat_messages (role, message) VALUES (?, ?)";
  db.query(sql, [role, message], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "DB error" });
    }
    res.json({ status: "saved" });
  });
});

// start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
