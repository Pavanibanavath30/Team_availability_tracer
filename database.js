import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

export async function initDb() {
    const db = await open({
        filename: './database.sqlite',
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            role TEXT NOT NULL,
            available BOOLEAN DEFAULT 0,
            avatar TEXT
        )
    `);

    // Seed data if empty
    const users = await db.all('SELECT * FROM users');
    if (users.length === 0) {
        await db.run('INSERT INTO users (name, role, available, avatar) VALUES (?, ?, ?, ?)', ['Alex Rivera', 'Frontend Developer', 1, 'https://i.pravatar.cc/150?u=alex']);
        await db.run('INSERT INTO users (name, role, available, avatar) VALUES (?, ?, ?, ?)', ['Sarah Chen', 'Product Designer', 0, 'https://i.pravatar.cc/150?u=sarah']);
        await db.run('INSERT INTO users (name, role, available, avatar) VALUES (?, ?, ?, ?)', ['Jordan Smith', 'Backend Engineer', 1, 'https://i.pravatar.cc/150?u=jordan']);
        await db.run('INSERT INTO users (name, role, available, avatar) VALUES (?, ?, ?, ?)', ['Elena Rodriguez', 'QA Engineer', 1, 'https://i.pravatar.cc/150?u=elena']);
        await db.run('INSERT INTO users (name, role, available, avatar) VALUES (?, ?, ?, ?)', ['Liam Wilson', 'Project Manager', 0, 'https://i.pravatar.cc/150?u=liam']);
    }

    return db;
}
