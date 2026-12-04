const API_URL = 'http://localhost:3000/api/books';
let editingBookId = null;

document.addEventListener('DOMContentLoaded', () => {
    loadBooks();
    
    document.getElementById('bookForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('cancelEdit').addEventListener('click', cancelEdit);
    document.getElementById('searchInput').addEventListener('input', handleSearch);
});

async function loadBooks() {
    const booksList = document.getElementById('booksList');
    booksList.innerHTML = '<div class="loading">Loading books...</div>';
    
    try {
        const response = await fetch(API_URL);
        const books = await response.json();
        displayBooks(books);
    } catch (error) {
        console.error('Error loading books:', error);
        booksList.innerHTML = '<div class="no-books">Error loading books. Please make sure the server is running.</div>';
    }
}

function displayBooks(books) {
    const booksList = document.getElementById('booksList');
    
    if (books.length === 0) {
        booksList.innerHTML = '<div class="no-books">No books in the library yet. Add your first book above!</div>';
        return;
    }
    
    booksList.innerHTML = books.map(book => `
        <div class="book-card">
            <h3>${escapeHtml(book.title)}</h3>
            <p class="author">by ${escapeHtml(book.author)}</p>
            ${book.isbn ? `<p class="isbn">ISBN: ${escapeHtml(book.isbn)}</p>` : ''}
            ${book.genre ? `<span class="genre">${escapeHtml(book.genre)}</span>` : ''}
            ${book.description ? `<p class="description">${escapeHtml(book.description)}</p>` : ''}
            <p class="book-meta">Published: ${book.published_year || 'N/A'}</p>
            <div class="book-actions">
                <button class="btn btn-edit" onclick="editBook(${book.id})">Edit</button>
                <button class="btn btn-danger" onclick="deleteBook(${book.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        title: document.getElementById('title').value,
        author: document.getElementById('author').value,
        isbn: document.getElementById('isbn').value,
        published_year: document.getElementById('published_year').value ? parseInt(document.getElementById('published_year').value) : null,
        genre: document.getElementById('genre').value,
        description: document.getElementById('description').value
    };
    
    try {
        let response;
        if (editingBookId) {
            response = await fetch(`${API_URL}/${editingBookId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
        }
        
        if (response.ok) {
            resetForm();
            loadBooks();
            alert(editingBookId ? 'Book updated successfully!' : 'Book added successfully!');
        } else {
            const error = await response.json();
            alert('Error: ' + error.error);
        }
    } catch (error) {
        console.error('Error saving book:', error);
        alert('Error saving book. Please try again.');
    }
}

async function editBook(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const book = await response.json();
        
        document.getElementById('title').value = book.title;
        document.getElementById('author').value = book.author;
        document.getElementById('isbn').value = book.isbn || '';
        document.getElementById('published_year').value = book.published_year || '';
        document.getElementById('genre').value = book.genre || '';
        document.getElementById('description').value = book.description || '';
        
        editingBookId = id;
        document.querySelector('button[type="submit"]').textContent = 'Update Book';
        document.getElementById('cancelEdit').style.display = 'inline-block';
        
        document.getElementById('title').focus();
    } catch (error) {
        console.error('Error loading book:', error);
        alert('Error loading book details.');
    }
}

async function deleteBook(id) {
    if (!confirm('Are you sure you want to delete this book?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadBooks();
            alert('Book deleted successfully!');
        } else {
            const error = await response.json();
            alert('Error: ' + error.error);
        }
    } catch (error) {
        console.error('Error deleting book:', error);
        alert('Error deleting book. Please try again.');
    }
}

function cancelEdit() {
    resetForm();
}

function resetForm() {
    document.getElementById('bookForm').reset();
    editingBookId = null;
    document.querySelector('button[type="submit"]').textContent = 'Add Book';
    document.getElementById('cancelEdit').style.display = 'none';
}

async function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    try {
        const response = await fetch(API_URL);
        const books = await response.json();
        
        const filteredBooks = books.filter(book => 
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) ||
            (book.genre && book.genre.toLowerCase().includes(searchTerm))
        );
        
        displayBooks(filteredBooks);
    } catch (error) {
        console.error('Error searching books:', error);
    }
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
