import React, { useEffect, useState } from "react";
import { Button, Form, Row, Col, Pagination } from "react-bootstrap";
import BookTable from "../components/BookTable";
import Loader from "../components/Loader";
import { useNavigate } from "react-router-dom";
import { getBooks, deleteBook } from "../api/booksApi";

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterGenre, setFilterGenre] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useNavigate();
  const booksPerPage = 10;

  // Fetch all books
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await getBooks();
      setBooks(res.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Delete book
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await deleteBook(id);
        fetchBooks();
      } catch (error) {
        console.error("Error deleting book:", error);
      }
    }
  };

  // Search + filter
  const filteredBooks = books
    .filter(
      (book) =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
    )
    .filter((book) => (filterStatus ? book.status === filterStatus : true))
    .filter((book) => (filterGenre ? book.genre === filterGenre : true));

  // Pagination
  const indexOfLast = currentPage * booksPerPage;
  const indexOfFirst = indexOfLast - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4 text-center">Book Management Dashboard</h2>

      <Row className="mb-3 g-3">
        {/* Search input */}
        <Col xs={6} md={4}>
          <Form.Control
            placeholder="Search by title or author"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>

        {/* Status filter */}
        <Col xs={6} md={3}>
          <Form.Select onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="">Filter by Status</option>
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </Form.Select>
        </Col>

        {/* Genre filter */}
        <Col xs={6} md={3}>
          <Form.Select onChange={(e) => setFilterGenre(e.target.value)}>
            <option value="">Filter by Genre</option>
            {[...new Set(books.map((b) => b.genre))].map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </Form.Select>
        </Col>

        {/* Add Book button */}
        <Col xs={6} md={2}>
          <Button className="w-100" onClick={() => navigate("/add")}>
            + Add Book
          </Button>
        </Col>
      </Row>

      {loading ? (
        <Loader />
      ) : (
        <>
          <BookTable books={currentBooks} onDelete={handleDelete} />

          {totalPages > 1 && (
            <div className="d-flex justify-content-center mt-3">
              <Pagination>
                {[...Array(totalPages)].map((_, idx) => (
                  <Pagination.Item
                    key={idx + 1}
                    active={idx + 1 === currentPage}
                    onClick={() => setCurrentPage(idx + 1)}
                  >
                    {idx + 1}
                  </Pagination.Item>
                ))}
              </Pagination>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;
