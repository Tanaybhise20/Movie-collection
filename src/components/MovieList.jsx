
import React, { useState } from "react";

import { Link } from "react-router-dom";

function Movielist({
  movieList,
  deleteMovie,
  toggleFavorite
}) {

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("default");

  const [ratingFilter, setRatingFilter] = useState("all");

  const [showFavorites, setShowFavorites] = useState(false);

  // Search, filter and sort movies
  const filteredMovies = movieList

    // Search by title
    .filter(movie =>
      movie.title.toLowerCase().includes(search.toLowerCase())
    )

    // Favourite filter
    .filter(movie =>
      showFavorites ? movie.isFavorite : true
    )

    // Rating filter
    .filter(movie => {

      if (ratingFilter === "9") {
        return movie.rating >= 9;
      }

      if (ratingFilter === "8") {
        return movie.rating >= 8;
      }

      if (ratingFilter === "below8") {
        return movie.rating < 8;
      }

      return true;
    })

    // Sorting
    .sort((a, b) => {

      switch (sortBy) {

        case "title-asc":
          return a.title.localeCompare(b.title);

        case "title-desc":
          return b.title.localeCompare(a.title);

        case "rating-high":
          return b.rating - a.rating;

        case "rating-low":
          return a.rating - b.rating;

        default:
          return 0;
      }

    });

  const showStars = (rating) => {

    const stars = Math.round(rating / 2);

    return (
      <span className="text-warning fs-5">
        {"★".repeat(stars)}
        <span className="text-secondary">
          {"☆".repeat(5 - stars)}
        </span>
      </span>
    );
  };

  return (

    <div className="movie-section">

      <h2 className="text-center mb-4">
        🎥 My Movie Collection
      </h2>

      {/* Favourite Session */}
      <div className="d-flex justify-content-center gap-3 mb-4 flex-wrap">

        <button
          className={`btn ${!showFavorites ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setShowFavorites(false)}
        >
          🎬 All Movies ({movieList.length})
        </button>

        <button
          className={`btn ${showFavorites ? "btn-danger" : "btn-outline-danger"}`}
          onClick={() => setShowFavorites(true)}
        >
          ❤️ Favourites (
            {movieList.filter(m => m.isFavorite).length}
          )
        </button>

      </div>

      {/* Search, Sort and Filter */}
      <div className="row g-3 mb-4">

        {/* Search */}
        <div className="col-lg-4 col-md-12">

          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        {/* Sort */}
        <div className="col-lg-4 col-md-6">

          <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >

            <option value="default">Sort Movies</option>

            <option value="title-asc">
              Title: A to Z
            </option>

            <option value="title-desc">
              Title: Z to A
            </option>

            <option value="rating-high">
              Rating: High to Low
            </option>

            <option value="rating-low">
              Rating: Low to High
            </option>

          </select>

        </div>

        {/* Rating Filter */}
        <div className="col-lg-4 col-md-6">

          <select
            className="form-select"
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
          >

            <option value="all">All Ratings</option>

            <option value="9">9 and above</option>

            <option value="8">8 and above</option>

            <option value="below8">Below 8</option>

          </select>

        </div>

      </div>

      {/* Result Count */}
      <p className="mb-3">
        Showing <strong>{filteredMovies.length}</strong> movies
      </p>

      {/* Movie Cards */}
      <div className="row g-4">

        {filteredMovies.length === 0 ? (

          <div className="col-12 text-center py-5">

            <h4 className="text-muted">
              {showFavorites
                ? "❤️ No Favourite Movies Yet!"
                : "😕 No Movies Found!"}
            </h4>

          </div>

        ) : (

          filteredMovies.map(movie => (

            <div
              className="col-xl-3 col-lg-4 col-md-6"
              key={movie.id}
            >

              <div className="card movie-card h-100 shadow">

                {/* Movie Poster */}
                {movie.poster ? (

                  <img
                    src={movie.poster}
                    className="movie-poster"
                    alt={movie.title}
                  />

                ) : (

                  <div className="poster-placeholder">
                    🎬 No Poster Available
                  </div>

                )}

                <div className="card-body">

                  <div className="d-flex justify-content-between align-items-center">

                    <h4 className="card-title">

                      <Link
                        to={`/movie/${movie.id}`}
                        className="movie-link"
                      >
                        {movie.title}
                      </Link>

                    </h4>

                    {/* Favourite Heart */}
                    <button
                      className="favorite-btn"
                      onClick={() => toggleFavorite(movie.id)}
                      title="Toggle Favourite"
                    >
                      {movie.isFavorite ? "❤️" : "🤍"}
                    </button>

                  </div>

                  <p>
                    {showStars(movie.rating)}

                    <strong className="ms-2">
                      {movie.rating}/10
                    </strong>
                  </p>

                  <p className="card-text">
                    {movie.description.length > 100
                      ? movie.description.slice(0, 100) + "..."
                      : movie.description}
                  </p>

                  <div className="d-flex gap-2 flex-wrap">

                    <Link
                      to={`/movie/${movie.id}`}
                      className="btn btn-primary"
                    >
                      View Details
                    </Link>

                    <button
                      className="btn btn-danger"
                      onClick={() => deleteMovie(movie.id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Movielist;
