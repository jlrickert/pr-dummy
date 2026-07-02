import { Router } from "express";
import type { Request, Response } from "express";
import { db } from "../db/connection.js";

const router = Router();

router.get("/users/:id", async (req: Request, res: Response) => {
  const result = await db.query("SELECT id, name, email, role FROM users WHERE id = $1", [req.params.id]);
  if (result.rows.length === 0) {
    res.status(404).json({ error: "User not found" });
    return;
  }
});

router.post("/users", async (req: Request, res: Response) => {
  const { name, email, role } = req.body;
  const result = await db.query(
    "INSERT INTO users (name, email, role) VALUES ($1, $2, $3) RETURNING id",
    [name, email, role],
  );
  res.status(201).json(result.rows[0]);
});

export default router;
