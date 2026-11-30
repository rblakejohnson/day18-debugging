import { useState } from "react";

function FixedCounter() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount((prev) => prev + 1);
  }

  return (
    <div className="bug-box fixed">
      <h4>FixedCounter.jsx</h4>
      <p>Count: {count}</p>
      {/* FIX: Pass function reference `increase` instead of calling `increase()` */}
      <button className="action-btn" onClick={increase}>
        Increase
      </button>
    </div>
  );
}

function FixedList({ items = [] }) {
  return (
    <div className="bug-box fixed" style={{ marginTop: "0.75rem" }}>
      <h4>FixedList.jsx</h4>
      {/* FIX: Default parameter `items = []` prevents crash if undefined */}
      {items.length === 0 ? (
        <p style={{ color: "#94a3b8" }}>No items available.</p>
      ) : (
        items.map((item) => <p key={item.id}>{item.name}</p>)
      )}
    </div>
  );
}

function FixedForm({ onAdd }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    // FIX: Prevent native form reload
    e.preventDefault();
    if (!name.trim()) return;
    console.log("Submitted safely:", name);
    onAdd(name.trim());
    setName("");
  }

  return (
    <form className="bug-box fixed" onSubmit={handleSubmit}>
      <h4>FixedForm.jsx</h4>
      <input
        placeholder="Enter item name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="action-btn" type="submit">
        Submit
      </button>
    </form>
  );
}

function MovieCard({ movie }) {
  if (!movie) return null;
  return (
    <div className="movie-card">
      <h4>{movie.title}</h4>
      <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
        Genre: {movie.genre} | Rating: {movie.rating}/5
      </p>
    </div>
  );
}

export default function FixedMovieApp() {
  const [view, setView] = useState("movies");
  const [movies, setMovies] = useState([
    { id: 1, title: "Inception", genre: "Sci-Fi", rating: 5 },
    { id: 2, title: "The Matrix", genre: "Sci-Fi", rating: 5 },
  ]);
  const [drillItems, setDrillItems] = useState([
    { id: 101, name: "Inspect Component Tree" },
    { id: 102, name: "Verify State Updates" },
  ]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Action");

  function handleAddMovie(e) {
    // FIX 1: Prevent default form submission reload
    e.preventDefault();
    if (!title.trim()) return;

    const newMovie = {
      id: Date.now(),
      title: title.trim(),
      genre,
      rating: 5,
    };

    // FIX 2: Immutable array update using spread operator
    setMovies((prevMovies) => [...prevMovies, newMovie]);
    setTitle("");
  }

  function handleAddDrillItem(itemName) {
    setDrillItems((prev) => [...prev, { id: Date.now(), name: itemName }]);
  }

  return (
    <div className="card">
      <span className="badge green">Instructor Reference Solution</span>
      <h2>Day 18 Fixed Movie App (All Bugs Resolved)</h2>

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <button className="action-btn" onClick={() => setView("movies")}>
          Movies View
        </button>
        <button className="action-btn" onClick={() => setView("drills")}>
          Fixed Starter Drills
        </button>
      </div>

      {view === "movies" && (
        <div className="grid-2">
          <div>
            <h3>Movie Watchlist ({movies.length})</h3>
            {movies.map((m) => (
              // FIX 3: Passed matching prop name `movie={m}`
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>

          <div>
            <h3>Add a Movie</h3>
            <form onSubmit={handleAddMovie} className="bug-box fixed">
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
          <FixedCounter />
          <div>
            <FixedForm onAdd={handleAddDrillItem} />
            <FixedList items={drillItems} />
          </div>
        </div>
      )}
    </div>
  );
}
