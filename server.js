import express from "express";
import fs from "fs";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, "db.json");

function readDB() {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

app.get("/api/health", (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.get("/api/profile", (req, res) => {
  const db = readDB();
  res.json(db.profile);
});

app.get("/api/skills", (req, res) => {
  const db = readDB();
  res.json(db.skills);
});

app.get("/api/experience", (req, res) => {
  const db = readDB();
  res.json(db.experience);
});

app.get("/api/projects", (req, res) => {
  const db = readDB();
  res.json(db.projects);
});

app.get("/api/contact", (req, res) => {
  const db = readDB();
  res.json(db.contact);
});

// Optional: Single endpoint to fetch everything
app.get("/api/all", (req, res) => {
  const db = readDB();
  res.json(db);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
