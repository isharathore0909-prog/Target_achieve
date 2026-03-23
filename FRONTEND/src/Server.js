import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();
app.use(cors());
app.use(express.json());

// DB connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // your password
  database: "geo_db",
});

// API route
app.get("/api/data", (req, res) => {
  const sql = "SELECT district, department, target, achieved FROM reports";

  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));