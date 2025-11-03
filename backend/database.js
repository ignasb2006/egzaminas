import Database from "better-sqlite3";

const db = new Database('./db/database.db');

db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email TEXT NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL,
        liked_events TEXT NOT NULL DEFAULT []
    )
`).run();

console.log('Made DB Table: users');

db.prepare(`
    CREATE TABLE IF NOT EXISTS events (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name TEXT NOT NULL,
        desc TEXT NOT NULL,
        likes INT NOT NULL DEFAULT 0,
        created_by INT NOT NULL,
        FOREIGN KEY(created_by) REFERENCES users(id)
    )
`).run();

db.prepare(`
    INSERT INTO events     
    
`)

console.log('Made DB Table: events');

db.prepare(`
    CREATE TABLE IF NOT EXISTS pending_events (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name TEXT NOT NULL,
        desc TEXT NOT NULL,
        likes INT NOT NULL DEFAULT 0,
        created_by INT NOT NULL,
        FOREIGN KEY(created_by) REFERENCES users(id)
    )
`).run();

console.log('Made DB Table: pending_events');

export default db;