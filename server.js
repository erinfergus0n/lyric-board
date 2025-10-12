import express from "express";
import { createPool } from "mysql2/promise";
import 'dotenv/config'

const app = express();
app.use(express.json());

const pool = createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "lyricboard",
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true,
});


const toTags = (val) => {
  if (Array.isArray(val)) return val;
  if (typeof val === "string") {
    try {
      const j = JSON.parse(val);
      return Array.isArray(j) ? j : (typeof j === "string" ? j.split(",").map(s=>s.trim()).filter(Boolean) : []);
    } catch {
      return val.split(",").map(s => s.trim()).filter(Boolean);
    }
  }
  return [];
};


app.get("/api/health", async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS ok");
    res.json({ ok: rows[0].ok === 1 });
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e) });
  }
});

// List songs
app.get("/api/songs", async (_req, res) => {
  const [rows] = await pool.query(
    "SELECT id, title, tags, created_at, updated_at FROM songs ORDER BY updated_at DESC"
  );
  res.json(
    rows.map((r) => ({
      id: r.id,
      title: r.title,
      tags: toTags(r.tags),
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    }))
  );
});

// Upsert song by id (expects { title, tags[] })
app.put("/api/songs/:id", async (req, res) => {
  const id = req.params.id;
  const title = req.body?.title ?? "";
  const tags = Array.isArray(req.body?.tags) ? req.body.tags : [];

  await pool.query(
    `INSERT INTO songs (id, title, tags)
     VALUES (:id, :title, CAST(:tags AS JSON))
     ON DUPLICATE KEY UPDATE title=VALUES(title), tags=VALUES(tags)`,
    { id, title, tags: JSON.stringify(tags) }
  );

  const [rows] = await pool.query(
    "SELECT id, title, tags, created_at, updated_at FROM songs WHERE id=:id",
    { id }
  );
  const r = rows[0];
  res.json({
    id: r.id,
    title: r.title,
    tags: toTags(r.tags),
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  });
});

// List notes (optional songId filter)
app.get("/api/notes", async (req, res) => {
  const { songId } = req.query;
  const sql = songId
    ? "SELECT * FROM notes WHERE song_id=:songId ORDER BY updated_at DESC"
    : "SELECT * FROM notes ORDER BY updated_at DESC";
  const [rows] = await pool.query(sql, { songId });
  res.json(
    rows.map((n) => ({
      id: n.id,
      songId: n.song_id,
      lyric: n.lyric,
      createdAt: n.created_at,
      updatedAt: n.updated_at,
    }))
  );
});

// Create note (expects { id, songId, lyric })
app.post("/api/notes", async (req, res) => {
  const { id, songId, lyric = "" } = req.body || {};
  if (!id || !songId) return res.status(400).json({ error: "id and songId required" });

  await pool.query(
    "INSERT INTO notes (id, song_id, lyric) VALUES (:id, :songId, :lyric)",
    { id, songId, lyric }
  );

  const [rows] = await pool.query("SELECT * FROM notes WHERE id=:id", { id });
  const n = rows[0];
  res.json({
    id: n.id,
    songId: n.song_id,
    lyric: n.lyric,
    createdAt: n.created_at,
    updatedAt: n.updated_at,
  });
});

// Update note (move or edit lyric)
app.put("/api/notes/:id", async (req, res) => {
  const id = req.params.id;
  const fields = [];
  const params = { id };

  if (typeof req.body.lyric === "string") {
    fields.push("lyric=:lyric");
    params.lyric = req.body.lyric;
  }
  if (typeof req.body.songId === "string") {
    fields.push("song_id=:songId");
    params.songId = req.body.songId;
  }
  if (!fields.length) return res.status(400).json({ error: "nothing to update" });

  await pool.query(`UPDATE notes SET ${fields.join(", ")} WHERE id=:id`, params);
  const [rows] = await pool.query("SELECT * FROM notes WHERE id=:id", { id });
  const n = rows[0];
  res.json({
    id: n.id,
    songId: n.song_id,
    lyric: n.lyric,
    createdAt: n.created_at,
    updatedAt: n.updated_at,
  });
});

// Delete note
app.delete("/api/notes/:id", async (req, res) => {
  await pool.query("DELETE FROM notes WHERE id=:id", { id: req.params.id });
  res.json({ ok: true });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API → http://localhost:${PORT}`));
