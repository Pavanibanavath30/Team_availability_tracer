import express from 'express';
import cors from 'cors';
import { initDb } from './database.js';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let db;

// Initialize Database
initDb().then(database => {
    db = database;
    console.log('Database initialized');
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error('Failed to initialize database:', err);
});

// Routes
app.get('/api/users', async (req, res) => {
    try {
        const users = await db.all('SELECT * FROM users');
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});

app.patch('/api/users/:id', async (req, res) => {
    const { id } = req.params;
    const { available } = req.body;

    try {
        await db.run('UPDATE users SET available = ? WHERE id = ?', [available ? 1 : 0, id]);
        const updatedUser = await db.get('SELECT * FROM users WHERE id = ?', [id]);
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update availability' });
    }
});
