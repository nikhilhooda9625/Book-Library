const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '12345',
    database: 'book_library'
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }
    console.log('Connected to MySQL database');
    
    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS books (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            author VARCHAR(255) NOT NULL,
            isbn VARCHAR(20),
            published_year INT,
            genre VARCHAR(100),
            description TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;
    
    db.query(createTableQuery, (err) => {
        if (err) {
            console.error('Error creating table:', err);
        } else {
            console.log('Books table ready');
        }
    });
});

app.get('/api/books', (req, res) => {
    db.query('SELECT * FROM books ORDER BY created_at DESC', (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(results);
    });
});

app.get('/api/books/:id', (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM books WHERE id = ?', [id], (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (results.length === 0) {
            res.status(404).json({ error: 'Book not found' });
            return;
        }
        res.json(results[0]);
    });
});

app.post('/api/books', (req, res) => {
    const { title, author, isbn, published_year, genre, description } = req.body;
    
    if (!title || !author) {
        res.status(400).json({ error: 'Title and author are required' });
        return;
    }
    
    const query = `
        INSERT INTO books (title, author, isbn, published_year, genre, description)
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    
    db.query(query, [title, author, isbn, published_year, genre, description], (err, result) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({ id: result.insertId, message: 'Book added successfully' });
    });
});

app.put('/api/books/:id', (req, res) => {
    const { id } = req.params;
    const { title, author, isbn, published_year, genre, description } = req.body;
    
    const query = `
        UPDATE books 
        SET title = ?, author = ?, isbn = ?, published_year = ?, genre = ?, description = ?
        WHERE id = ?
    `;
    
    db.query(query, [title, author, isbn, published_year, genre, description, id], (err, result) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (result.affectedRows === 0) {
            res.status(404).json({ error: 'Book not found' });
            return;
        }
        res.json({ message: 'Book updated successfully' });
    });
});

app.delete('/api/books/:id', (req, res) => {
    const { id } = req.params;
    
    db.query('DELETE FROM books WHERE id = ?', [id], (err, result) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (result.affectedRows === 0) {
            res.status(404).json({ error: 'Book not found' });
            return;
        }
        res.json({ message: 'Book deleted successfully' });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
