import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { addBook } from "../api/booksApi";

const AddBook = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await addBook(data);
      alert("Book added successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error adding book:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-2 d-flex justify-content-center">
      <div className="card shadow p-4" style={{ maxWidth: "500px", width: "100%" }}>
        <h2 className="text-center mb-4">Add Book</h2>
        {loading ? (
          <p>Adding book...</p>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                className="form-control"
                {...register("title", { required: "Title is required" })}
              />
              {errors.title && <p className="text-danger">{errors.title.message}</p>}
            </div>

            <div className="mb-3">
              <label className="form-label">Author</label>
              <input
                className="form-control"
                {...register("author", { required: "Author is required" })}
              />
              {errors.author && <p className="text-danger">{errors.author.message}</p>}
            </div>

            <div className="mb-3">
              <label className="form-label">Genre</label>
              <input
                className="form-control"
                {...register("genre", { required: "Genre is required" })}
              />
              {errors.genre && <p className="text-danger">{errors.genre.message}</p>}
            </div>

            <div className="mb-3">
              <label className="form-label">Published Year</label>
              <input
                type="number"
                className="form-control"
                {...register("year", { required: "Year is required" })}
              />
              {errors.year && <p className="text-danger">{errors.year.message}</p>}
            </div>

            <div className="mb-3">
              <label className="form-label">Status</label>
              <select className="form-select" {...register("status")}>
                <option value="Available">Available</option>
                <option value="Issued">Issued</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Add Book
            </button>
          </form>
        )}
      </div>
    </div>

  );
};

export default AddBook;
