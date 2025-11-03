import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../database.js";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

const validatePassword = (password) => {
    const re =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&._-])[A-Za-z\d@$!%*?&._-]{8,}$/;
    return re.test(password);
}

router.post('/register', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "E-mail or password missing"});
    }

    if (!validateEmail(email)){
        return res.status(400).json({ error: "Invalid e-mail"});
    }

    if (!validatePassword(password))
        return res.status(400).json({
          error:
            "Password must be at least 8 characters long and include uppercase and lowercase letters, numbers, and special characters.",
        }
    );

    const existing = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    if (existing) return res.status(400).json({ error: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);

    db.prepare("INSERT INTO users (email, password, role) VALUES (?, ?, 'user')")
    .run(email, hashed);

    const newUser = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    const token = jwt.sign(
        { id: newUser.id, email: newUser.email, role: newUser.role },
        JWT_SECRET,
        { expiresIn: "2h" }
    );

    res.status(201).json({ message: "Logged in successfully", token });
})

router.post('/login', async (req, res) => {
    console.log(req.body);

    const { email, password } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    if (!user) return res.status(404).json({ error: "This user doesn't exist" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(403).json({ error: "Incorrect password" });

    const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: "2h" }
    );
    res.json({ token });
})

router.get('/getRole', async (req, res) => {
    const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Missing authorization header" });
  }

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ error: "Malformed authorization header" });
  }

  const token = parts[1].trim();
    console.log(token);

    const { id, email, role } = jwt.decode(token)
    console.log(role);
    res.json({role});
})

export default router;