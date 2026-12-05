
import React, { useState, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import moviesData from "./data";

import Addmovie from "./components/Addmovie";
import Movielist from "./components/Movielist";
import Moviedetails from "./components/Moviedetails";

function App() {

  // Movie state
  const [movieList, setMovieList] = useState(() => {
    const savedMovies = localStorage.getItem("movieList");

    return savedMovies
      ? JSON.parse(savedMovies)
      : moviesData.map(movie => ({
          ...movie,
          isFavorite: false,
          poster: movie.poster || ""
        }));
  });

  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  // Save movies
  useEffect(() => {
    localStorage.setItem(
      "movieList",
      JSON.stringify(movieList)
    );
  }, [movieList]);

  // Save theme
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Add movie
  const addMovie = (newMovie) => {
    setMovieList(prev => [...prev, newMovie]);
  };

  // Delete movie
  const deleteMovie = (id) => {
    setMovieList(prev =>
      prev.filter(movie => movie.id !== Number(id))
    );
  };

  // Edit movie
  const editMovie = (updatedMovie) => {
    setMovieList(prev =>
      prev.map(movie =>
        movie.id === Number(updatedMovie.id)
          ? updatedMovie
          : movie
      )
    );
  };

  // Favourite toggle
  const toggleFavorite = (id) => {
    setMovieList(prev =>
      prev.map(movie =>
        movie.id === Number(id)
          ? {
              ...movie,
              isFavorite: !movie.isFavorite
            }
          : movie
      )
    );
  };

  // Theme toggle
  const toggleTheme = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <BrowserRouter>

      <div className={`app-container ${darkMode ? "dark-mode" : "light-mode"}`}>

        {/* Navbar */}
        <nav className="navbar navbar-expand-lg px-4">

          <a className="navbar-brand fw-bold" href="/">
            🎬 Movie Collection
          </a>

          <div className="ms-auto">

            <button
              className="btn theme-btn"
              onClick={toggleTheme}
            >
              {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>

          </div>

        </nav>

        <div className="app-content">

          <Routes>

            <Route
              path="/"
              element={
                <>
                  <Addmovie addMovie={addMovie} />

                  <Movielist
                    movieList={movieList}
                    deleteMovie={deleteMovie}
                    toggleFavorite={toggleFavorite}
                  />
                </>
              }
            />

            <Route
              path="/movie/:id"
              element={
                <Moviedetails
                  movieList={movieList}
                  deleteMovie={deleteMovie}
                  editMovie={editMovie}
                  toggleFavorite={toggleFavorite}
                />
              }
            />

          </Routes>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;
