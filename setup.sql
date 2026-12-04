-- Create database
CREATE DATABASE IF NOT EXISTS book_library;

-- Use the database
USE book_library;

-- Create books table
CREATE TABLE IF NOT EXISTS books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(20),
    published_year INT,
    genre VARCHAR(100),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Insert sample data
INSERT INTO books (title, author, isbn, published_year, genre, description) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', '978-0743273565', 1925, 'Fiction', 'A novel set in the Jazz Age on Long Island'),
('To Kill a Mockingbird', 'Harper Lee', '978-0061120084', 1960, 'Fiction', 'A novel about racial injustice in the American South'),
('1984', 'George Orwell', '978-0451524935', 1949, 'Dystopian', 'A dystopian social science fiction novel');
