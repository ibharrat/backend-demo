const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());          // Allows your React app (on port 3000/5173) to talk to this server (on port 5000)
app.use(express.json());  // Parses incoming JSON request bodies

// MySQL Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',          // Swap with your MySQL username
    password: 'jumpingRabbit',  
    database: 'simple_demo'
});

db.connect((err) => {
    if (err) console.error('Database connection failed:', err.message);
    else console.log('Connected to MySQL Database!');
});

// The API Endpoint
app.post('/api/word', (req, res) => {
    const { word } = req.body; // Extract the word sent from React
    const query = 'INSERT INTO words (word) VALUES (?)';

    db.query(query, [word], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        // Send a successful response back to React
        res.status(201).json({ message: 'Word saved!', id: result.insertId });
    });
});

app.listen(5000, () => console.log('Backend running on http://localhost:5000'));