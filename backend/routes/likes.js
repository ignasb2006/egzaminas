import express from "express";
import db from "../database.js";
import {authRequired } from "../middleware/auth.js";

const router = express.Router();

router.post("/:eventId", authRequired, (req, res) => {
  const { id: userId } = req.user;
  const { eventId } = req.params;

  const user = db.prepare("SELECT liked_events FROM users WHERE id=?").get(userId);
  const liked = JSON.parse(user.liked_events || "[]");

  if (liked.includes(Number(eventId))) {
    return res.status(400).json({ error: "You already liked this event" });
  }

  liked.push(Number(eventId));
  db.prepare("UPDATE users SET liked_events=? WHERE id=?").run(JSON.stringify(liked), userId);

  db.prepare("UPDATE events SET likes = likes + 1 WHERE id=?").run(eventId);

  res.json({ success: true, likes: db.prepare("SELECT likes FROM events WHERE id=?").get(eventId).likes });
});

router.get("/:eventId/count", (req, res) => {
  const { eventId } = req.params;

  const event = db.prepare("SELECT likes FROM events WHERE id=?").get(eventId);
  if (!event) return res.status(404).json({ error: "Event not found" });

  res.json({ likes: event.likes });
});

router.get("/:eventId/check", authRequired, (req, res) => {
  const { id: userId } = req.user;
  const { eventId } = req.params;

  const user = db.prepare("SELECT liked_events FROM users WHERE id=?").get(userId);
  const liked = JSON.parse(user.liked_events || "[]");

  res.json({ liked: liked.includes(Number(eventId)) });
});

export default router;