import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { getBookById, updateBook } from "../api/booksApi";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      author: "",
      genre: "",
      year: "",
      status: "Available",
    },
  });

  // Fetch book details by ID
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await getBookById(id);
        if (res.data) {
          reset(res.data);
        }
      } catch (error) {
        console.error("Error fetching book:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id, reset]);

  const onSubmit = async (data) => {
    try {
      await updateBook(id, data);
      alert("Book updated successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error updating book:", error);
    }
  };

  if (loading) return <p>Loading book details...</p>;

  return (
    <div className="container py-4 d-flex justify-content-center">
      <div className="card shadow p-4" style={{ maxWidth: "500px", width: "100%" }}>
        <h2 className="text-center mb-4">Edit Book</h2>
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
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditBook;
