const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let db;

async function setupDb() {
    db = await open({
        filename: path.join(__dirname, 'quotes.db'),
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            text TEXT NOT NULL,
            author TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
}

app.get('/api/quote', async (req, res) => {
    try {
        const response = await fetch('https://zenquotes.io/api/random');
        const data = await response.json();
        const quote = data[0];

        // Save to history automatically
        await db.run('INSERT INTO history (text, author) VALUES (?, ?)', [quote.q, quote.a]);

        res.json({ text: quote.q, author: quote.a });
    } catch (error) {
        console.error('Fetch error:', error.message);
        res.status(500).json({ error: 'Failed to fetch quote' });
    }
});

app.get('/api/history', async (req, res) => {
    try {
        const history = await db.all('SELECT * FROM history ORDER BY timestamp DESC');
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/save', async (req, res) => {
    const { text, author } = req.body;
    if (!text) {
        return res.status(400).json({ error: 'Quote text is required' });
    }

    try {
        await db.run('INSERT INTO history (text, author) VALUES (?, ?)', [text, author]);
        res.status(201).json({ message: 'Quote saved successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

setupDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});
