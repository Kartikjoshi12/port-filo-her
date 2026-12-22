import { neon } from "@neondatabase/serverless";

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL) {
    return res.status(500).json({ error: "DATABASE_URL is not configured" });
  }

  const sql = neon(process.env.DATABASE_URL);

  try {
    await sql`
      CREATE TABLE IF NOT EXISTS love_notes (
        id SERIAL PRIMARY KEY,
        author TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `;

    if (req.method === "GET") {
      const rows = await sql`
        SELECT id, author, message, created_at
        FROM love_notes
        ORDER BY created_at DESC
        LIMIT 20
      `;
      return res.status(200).json({ notes: rows });
    }

    if (req.method === "POST") {
      const { author, message } = req.body || {};
      const cleanAuthor = String(author || "").trim().slice(0, 60);
      const cleanMessage = String(message || "").trim().slice(0, 400);

      if (!cleanAuthor || !cleanMessage) {
        return res.status(400).json({ error: "Author and message are required." });
      }

      const [inserted] = await sql`
        INSERT INTO love_notes (author, message)
        VALUES (${cleanAuthor}, ${cleanMessage})
        RETURNING id, author, message, created_at
      `;
      return res.status(201).json({ note: inserted });
    }

    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).json({ error: "Method not allowed" });
  } catch (error) {
    console.error("Neon DB error:", error);
    return res.status(500).json({ error: "Database request failed" });
  }
}
