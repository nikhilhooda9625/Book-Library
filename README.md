# Book Library Application

A simple full-stack book library management application with MySQL database.

## Features

- Add new books with details (title, author, ISBN, year, genre, description)
- View all books in the library
- Search books by title, author, or genre
- Edit existing book details
- Delete books from the library
- Responsive and modern UI

## Prerequisites

- Node.js installed
- MySQL installed and running
- MySQL user with CREATE DATABASE privileges

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up MySQL Database

#### Option A: Using MySQL Command Line

If your MySQL root user has a password:
```bash
mysql -u root -p < setup.sql
```

If no password is set:
```bash
mysql -u root < setup.sql
```

#### Option B: Using MySQL Workbench or phpMyAdmin

1. Open setup.sql in your MySQL client
2. Execute the SQL commands to create the database and table

#### Option C: Manual Setup

```sql
CREATE DATABASE book_library;
USE book_library;

CREATE TABLE books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(20),
    published_year INT,
    genre VARCHAR(100),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Configure Database Connection

**Important**: If your MySQL root user has a password, you must update it in `server.js`:

Edit `server.js` (line 15-16) and update the password:

```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',        // Your MySQL username
    password: 'your_password_here',  // UPDATE THIS with your MySQL password
    database: 'book_library'
});
```

If you don't have a password set for MySQL, leave it as an empty string `''`.

### 4. Start the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

### 5. Open the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## API Endpoints

- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get a specific book
- `POST /api/books` - Add a new book
- `PUT /api/books/:id` - Update a book
- `DELETE /api/books/:id` - Delete a book

## Project Structure

```
Book Library/
├── server.js           # Express server and API endpoints
├── package.json        # Project dependencies
├── setup.sql           # Database setup script
├── public/
│   ├── index.html      # Frontend HTML
│   ├── style.css       # Frontend styling
│   └── script.js       # Frontend JavaScript
└── README.md           # This file
```

## Troubleshooting

### Database Connection Error

If you see "Database connection failed", check:
- MySQL is running
- Your MySQL credentials in server.js are correct
- The database 'book_library' exists

### Server Won't Start

If port 3000 is already in use, change the PORT variable in server.js:
```javascript
const PORT = 3001; // or any available port
```

### CORS Errors

The application uses CORS to allow frontend-backend communication. If you encounter CORS issues, the application is already configured to handle them.

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Additional**: mysql2 (MySQL driver), cors (Cross-Origin Resource Sharing)
