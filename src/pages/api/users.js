import pool from "../../../lib/db";
export default async function handler(req, res) {
  if (req.method === "GET") {
    const [rows] = await pool.query("SELECT * FROM workshop_students");

    return res.status(200).json({ data: rows });
  }
}
