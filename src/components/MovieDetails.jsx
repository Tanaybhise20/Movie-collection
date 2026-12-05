
import React, { useState } from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

function Moviedetails({
  movieList,
  deleteMovie,
  editMovie,
  toggleFavorite
}) {

  const { id } = useParams();

  const navigate = useNavigate();

  const movie = movieList.find(
    m => m.id === Number(id)
  );

  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState("");
  const [rating, setRating] = useState("");
  const [description, setDescription] = useState("");
  const [poster, setPoster] = useState("");

  if (!movie) {
    return (
      <div className="text-center mt-5">
        <h2>Movie Not Found!</h2>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Five star rating
  const showStars = (rating) => {

    const stars = Math.round(rating / 2);

    return (
      <span className="text-warning fs-3">
        {"★".repeat(stars)}
        <span className="text-secondary">
          {"☆".repeat(5 - stars)}
        </span>
      </span>
    );
  };

  // Edit movie
  const handleEdit = () => {

    setTitle(movie.title);
    setRating(String(movie.rating));
    setDescription(movie.description);
    setPoster(movie.poster || "");

    setIsEditing(true);
  };

  // Upload new poster
  const handleImage = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image!");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be smaller than 2 MB!");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPoster(reader.result);
    };

    reader.readAsDataURL(file);
  };

  // Update movie
  const handleUpdate = (e) => {

    e.preventDefault();

    if (
      !title.trim() ||
      rating === "" ||
      !description.trim()
    ) {
      alert("Please fill all fields!");
      return;
    }

    editMovie({
      ...movie,
      title: title.trim(),
      rating: Number(rating),
      description: description.trim(),
      poster: poster
    });

    setIsEditing(false);

    alert("Movie updated successfully!");
  };

  // Delete movie
  const handleDelete = () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this movie?"
    );

    if (confirmDelete) {
      deleteMovie(movie.id);
      navigate("/");
    }
  };

  return (

    <div className="container movie-details-container">

      <button
        className="btn btn-secondary mb-4"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="card shadow p-4">

        {!isEditing ? (

          <div className="row g-4">

            {/* Movie Poster */}
            <div className="col-md-5 text-center">

              {movie.poster ? (

                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="details-poster"
                />

              ) : (

                <div className="poster-placeholder details-placeholder">
                  🎬 No Poster Available
                </div>

              )}

            </div>

            {/* Movie Information */}
            <div className="col-md-7">

              <h1 className="mb-3">
                {movie.title}
              </h1>

              <h5>Movie Rating</h5>

              <div className="mb-3">

                {showStars(movie.rating)}

                <strong className="ms-2">
                  {movie.rating}/10
                </strong>

              </div>

              <hr />

              <h4>Movie Description</h4>

              <p className="fs-5">
                {movie.description}
              </p>

              <hr />

              {/* Favourite */}
              <button
                className="btn btn-outline-danger mb-3"
                onClick={() => toggleFavorite(movie.id)}
              >
                {movie.isFavorite
                  ? "❤️ Remove from Favourites"
                  : "🤍 Add to Favourites"}
              </button>

              <div className="d-flex gap-3 flex-wrap">

                <button
                  className="btn btn-warning"
                  onClick={handleEdit}
                >
                  ✏️ Edit Movie
                </button>

                <button
                  className="btn btn-danger"
                  onClick={handleDelete}
                >
                  🗑️ Delete Movie
                </button>

              </div>

            </div>

          </div>

        ) : (

          <>

            <h2 className="mb-4">
              ✏️ Edit Movie
            </h2>

            <form onSubmit={handleUpdate}>

              <div className="mb-3">
                <label className="form-label">
                  Movie Title
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Rating
                </label>

                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.1"
                  className="form-control"
                  value={rating}
                  onChange={e => setRating(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Description
                </label>

                <textarea
                  className="form-control"
                  rows="4"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Change Movie Poster
                </label>

                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={handleImage}
                />
              </div>

              {poster && (
                <div className="poster-preview mb-3">

                  <img
                    src={poster}
                    alt="Poster Preview"
                  />

                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setPoster("")}
                  >
                    Remove Poster
                  </button>

                </div>
              )}

              <button
                type="submit"
                className="btn btn-success me-2"
              >
                Save Changes
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>

            </form>

          </>

        )}

      </div>

    </div>
  );
}

export default Moviedetails;
