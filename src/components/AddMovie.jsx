
import React, { useState } from "react";

function Addmovie({ addMovie }) {

  const [title, setTitle] = useState("");
  const [rating, setRating] = useState("");
  const [description, setDescription] = useState("");
  const [poster, setPoster] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image!");
      return;
    }

    // Limit image size to 2 MB
    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be less than 2 MB!");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPoster(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !title.trim() ||
      rating === "" ||
      !description.trim()
    ) {
      alert("Please fill all fields!");
      return;
    }

    const newMovie = {
      id: Date.now(),
      title: title.trim(),
      rating: Number(rating),
      description: description.trim(),
      poster: poster,
      isFavorite: false
    };

    addMovie(newMovie);

    setTitle("");
    setRating("");
    setDescription("");
    setPoster("");

    e.target.reset();

    alert("Movie added successfully!");
  };

  return (
    <div className="card add-movie-card shadow p-4 mb-5">

      <h2 className="text-center mb-4">
        ➕ Add New Movie
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label">
            Movie Title
          </label>

          <input
            type="text"
            className="form-control"
            placeholder="Enter movie title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Movie Rating (0-10)
          </label>

          <input
            type="number"
            className="form-control"
            min="0"
            max="10"
            step="0.1"
            placeholder="Enter rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Movie Description
          </label>

          <textarea
            className="form-control"
            rows="4"
            placeholder="Enter movie description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Upload Poster */}
        <div className="mb-3">

          <label className="form-label">
            Upload Movie Poster
          </label>

          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleImage}
          />

        </div>

        {/* Poster Preview */}
        {poster && (
          <div className="poster-preview mb-3">

            <img
              src={poster}
              alt="Movie Poster Preview"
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
          className="btn btn-primary w-100"
        >
          Add Movie
        </button>

      </form>

    </div>
  );
}

export default Addmovie;
