import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(1);

  const addMovie = () => {
    if (name.trim() === "") {
      alert("Please enter a movie name!");
      return;
    }

    const newMovie = { name, comment, rating };
    setMovies([...movies, newMovie]);
    setName("");
    setComment("");
    setRating(1);
  };

  const removeMovie = (index) => {
    setMovies(movies.filter((_, i) => i !== index));
  };

  return (
    <div className="Body">
      <div className="Beginning">
        <h1>Movies Watch List</h1>
        <input
          type="text"
          placeholder="Enter movie name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          placeholder="Add your comment review"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        ></textarea>
        <div className="rating-section">
          <label>Rating: </label>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
        </div>
        <button id="addMovie" onClick={addMovie}>
          Add Movie
        </button>
      </div>

      <div className="List">
        <h2>My Watched Movies</h2>
        <ul>
          {movies.map((movie, index) => (
            <li key={index} className="movie-item">
              <div className="movie-header">
                <span className="movie-name">{movie.name}</span>
                <span className="movie-rating">
                  {"⭐".repeat(movie.rating)}
                </span>
              </div>
              <p className="movie-comment">
                {movie.comment || "No comment added."}
              </p>
              <button className="delete-btn" onClick={() => removeMovie(index)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
