const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Kavin@2906", // Your MySQL password
  database: "voicebot_db"
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

// Create table if not exists
const createTableQuery = `
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  role ENUM('user', 'admin', 'parent') NOT NULL,
  name VARCHAR(255),
  attendance INT,
  cgpa DECIMAL(3, 2),
  fees_pending DECIMAL(10, 2),
  parent_email VARCHAR(255)
)`;
db.query(createTableQuery, (err) => {
  if (err) console.error("Error creating table:", err);
  else console.log("✅ users table ready");
});

// Insert your user data
const insertUsers = `
INSERT IGNORE INTO users (email, role) VALUES
('kavinkumart.cs24@bitsathy.ac.in', 'user'),
('malaravanee.cs24@bitsathy.ac.in', 'user'),
('rishithav.cs24@bitsathy.ac.in', 'user'),
('amirthae.cs24@bitsathy.ac.in', 'user'),
('kavint2007@gmail.com', 'admin'),
('malaravan264ro@gmail.com', 'admin'),
('amrthes24@gmail.com', 'parent'),
('rishithavl15@gmail.com', 'parent')
`;
db.query(insertUsers, (err) => {
  if (err) console.error("Error inserting data:", err);
  else console.log("✅ Users inserted (if not already present)");
});

// API endpoint to check login
app.post("/api/login", (req, res) => {
  const { email } = req.body;

  const query = "SELECT role FROM users WHERE email = ?";
  db.query(query, [email], (err, results) => {
    if (err) {
      console.error("Error checking user:", err);
      return res.status(500).json({ message: "Server error" });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "Email not found" });
    }
    const role = results[0].role;
    res.json({ role });
  });
});

// API endpoint to get all students for a specific parent
app.post('/api/my-students', (req, res) => {
  const { parent_email } = req.body;

  // --- 1. NEW DEBUG LOG ---
  console.log(`[DEBUG] /api/my-students: Received request for parent_email: ${parent_email}`);

  const query = "SELECT name, email, attendance, cgpa, fees_pending FROM users WHERE parent_email = ?";
  
  db.query(query, [parent_email], (err, results) => {
    if (err) {
      console.error("Error fetching students:", err);
      return res.status(500).json({ message: "Server error" });
    }
    
    // --- 2. NEW DEBUG LOG ---
    console.log(`[DEBUG] Query results: Found ${results.length} students.`);

    res.status(200).json(results);
  });
});

// Start the server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});