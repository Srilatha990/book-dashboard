import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

// GET all books
export const getBooks = () => API.get("/books");

// GET single book by ID ✅
export const getBookById = (id) => API.get(`/books/${id}`);

// Add book
export const addBook = (book) => API.post("/books", book);

// Update book
export const updateBook = (id, book) => API.put(`/books/${id}`, book);

// Delete book
export const deleteBook = (id) => API.delete(`/books/${id}`);
