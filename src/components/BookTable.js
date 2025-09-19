import React from "react";
import { Table, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const BookTable = ({ books, onDelete }) => {
  const navigate = useNavigate();

  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Genre</th>
          <th>Year</th>
          <th>Status</th>
          <th className="text-center">Actions</th>
        </tr>
      </thead>
      <tbody>
        {books.length > 0 ? (
          books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.genre}</td>
              <td>{book.year}</td>
              <td>{book.status}</td>
              <td className="text-center">
                <Button
                  onClick={() => handleEdit(book.id)}
                  style={{
                    backgroundColor: "#28a745",
                    borderColor: "#28a745",
                    width: "80px",
                  }}
                  size="sm"
                  className="me-md-2 mb-2 mb-md-0"
                >
                  Edit
                </Button>
                <Button
                  onClick={() => onDelete(book.id)}
                  style={{
                    backgroundColor: "#dc3545",
                    borderColor: "#dc3545",
                    width: "80px",
                  }}
                  size="sm"
                >
                  Delete
                </Button>
              </td>

            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="6" className="text-center">
              No books found
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default BookTable;

