import { useState } from "react";
import BrokenCounter from "./BrokenCounter";
import BrokenList from "./BrokenList";
import BrokenForm from "./BrokenForm";

// Day 18 Mini-Project: Broken Movie & Debugging Starter App
// BUGS TO FIND & FIX:
// 1. BrokenCounter triggers infinite render loop when mounted (fixed toggle included so app doesn't crash entire page until tested)
// 2. BrokenList receives `items = undefined`
// 3. BrokenForm reloads the page on submit
// 4. Movie list state mutates array directly instead of creating a new array
// 5. MovieCard expects `movie` prop, but receives `item`
// 6. Tab/route state comparison uses assignment or wrong view key

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <h4>{movie.title}</h4>
      <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
        Genre: {movie.genre} | Rating: {movie.rating}/5
      </p>
    </div>
  );
}

export default function BrokenMovieApp() {
  const [view, setView] = useState("movies");
  const [mountBrokenCounter, setMountBrokenCounter] = useState(false);
  const [movies, setMovies] = useState([
    { id: 1, title: "Inception", genre: "Sci-Fi", rating: 5 },
    { id: 2, title: "The Matrix", genre: "Sci-Fi", rating: 5 },
  ]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Action");

  // Starter variable from Canvas snippet
  const items = undefined;

  function handleAddMovie(e) {
    // BUG: Forgot e.preventDefault()!
    const newMovie = {
      id: Date.now(),
      title,
      genre,
      rating: 4,
    };

    // BUG: Mutating state array directly!
    movies.push(newMovie);
    setMovies(movies);
    setTitle("");
  }

  return (
    <div className="card">
      <span className="badge red">Mini-Project: Broken App Workspace</span>
      <h2>Day 18 Debugging Challenge — Broken Movie App</h2>
      <p style={{ color: "#94a3b8", marginBottom: "1rem" }}>
        Use <code>console.log()</code> and <strong>React DevTools</strong> to find and fix all bugs in <code>src/miniproject/broken/</code>.
      </p>

      {/* Navigation */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <button className="action-btn" onClick={() => setView("movies")}>
          Movies View
        </button>
        <button className="action-btn" onClick={() => setView("drills")}>
          Starter Drills (Counter / List / Form)
        </button>
      </div>

      {view === "movies" && (
        <div className="grid-2">
          <div>
            <h3>Movie Watchlist</h3>
            {movies.map((m) => (
              // BUG: Passing `item={m}` instead of `movie={m}`!
              <MovieCard key={m.id} item={m} />
            ))}
          </div>

          <div>
            <h3>Add a Movie</h3>
            <form onSubmit={handleAddMovie} className="bug-box">
              <label>
                Movie Title:
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Interstellar"
                />
              </label>
              <label>
                Genre:
                <select value={genre} onChange={(e) => setGenre(e.target.value)}>
                  <option value="Sci-Fi">Sci-Fi</option>
                  <option value="Action">Action</option>
                  <option value="Drama">Drama</option>
                </select>
              </label>
              <button className="action-btn" type="submit">
                Add Movie
              </button>
            </form>
          </div>
        </div>
      )}

      {view === "drills" && (
        <div className="grid-2">
          <div>
            <p style={{ fontSize: "0.85rem", color: "#fca5a5", marginBottom: "0.5rem" }}>
              Warning: Mounting BrokenCounter or BrokenList below will trigger the exact runtime bugs from today's starter code!
            </p>
            <button
              className="danger-btn"
              onClick={() => setMountBrokenCounter((prev) => !prev)}
            >
              {mountBrokenCounter ? "Unmount BrokenCounter" : "Test BrokenCounter (Infinite Loop)"}
            </button>
            {mountBrokenCounter && <BrokenCounter />}
          </div>
          <div>
            <BrokenForm />
            {/* Uncomment below to reproduce "Cannot read properties of undefined (reading 'map')" */}
            {/* <BrokenList items={items} /> */}
            <div className="bug-box" style={{ marginTop: "0.75rem" }}>
              <h4>BrokenList.jsx Status</h4>
              <p style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
                Currently commented out so the app boots. Uncomment <code>&lt;BrokenList items=&#123;items&#125; /&gt;</code> in <code>BrokenMovieApp.jsx</code> to reproduce and fix the <code>undefined.map</code> crash!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
