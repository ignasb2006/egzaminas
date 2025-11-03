import { Router } from "express";
import db from "../database.js";
import { authRequired, adminOnly } from "../middleware/auth.js";

const router = Router();

router.get('/', (req, res) => {
    const events = db.prepare(
        `
            SELECT * 
            FROM events 
            ORDER BY id ASC
        `
    ).get();

    res.json(events);
})

router.get('/pending', authRequired, adminOnly, (req, res) => {
    const pending = db.prepare("SELECT * FROM pending_events ORDER BY date ASC").all();
    res.json(pending);
})

router.post("/publish", authRequired, async (req, res) => {
    try {
        let { name, description } = req.body;

        console.log(req);

        if (!name || !description)
            return res.status(400).json({ error: "All fields are required" });


        db.prepare(
            `INSERT INTO pending_events (name, desc, created_by)
         VALUES (?, ?, ?)`
        ).run(name, description, req.user.id);

        res.status(201).json({ message: "Event submitted for approval" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to publish event" });
    }
}
);

router.post("/approve/:id", authRequired, adminOnly, (req, res) => {
    const pending = db.prepare("SELECT * FROM pending_events WHERE id = ?").get(req.params.id);
    if (!pending) return res.status(404).json({ error: "Pending event not found" });

    db.prepare(`
      INSERT INTO events (name, desc, created_by)
      VALUES (?, ?, ?)
    `).run(pending.name, pending.description, pending.created_by);

    db.prepare("DELETE FROM pending_events WHERE id = ?").run(req.params.id);
    res.json({ success: true });
});

router.delete("/reject/:id", authRequired, adminOnly, (req, res) => {
    const eventId = req.params.id;

    const existing = db.prepare("SELECT * FROM pending_events WHERE id = ?").get(eventId);
    if (!existing) {
        return res.status(404).json({ error: "Pending event not found" });
    }

    db.prepare("DELETE FROM pending_events WHERE id = ?").run(eventId);
    res.json({ success: true, message: "Event rejected and removed" });
});

export default router;