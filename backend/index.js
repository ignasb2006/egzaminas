// Packages
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
// Routes
import UserRoute from './routes/users.js';
import EventsRoute from './routes/events.js';
import LikesRoute from './routes/likes.js';

dotenv.config();

import db from "./database.js";

const app = express();
const PORT = process.env.PORT;


app.use(cors());
app.use(express.json());

// Routes
app.use('/',UserRoute);
app.use('/events',EventsRoute);
app.use('/likes',LikesRoute);

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

const existing = db.prepare("SELECT * FROM users WHERE role = 'admin'").get();
if (existing) {
    console.log("Admin already exists:", existing.email);
}

const hashed = bcrypt.hashSync(ADMIN_PASSWORD, 10);
db.prepare("INSERT INTO users (email, password, role) VALUES (?, ?, 'admin')")
    .run(ADMIN_EMAIL, hashed);

console.log("Admin user created:", ADMIN_EMAIL);

app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`)
})

