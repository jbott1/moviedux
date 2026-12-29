import { useState } from "react";
import { listGenres, RATINGS, selectMovies, SORTS } from "../lib/movies";
import MovieCard from "./MovieCard";

export default function MoviesGrid({ movies, watchlist, toggleWatchlist }) {
  const [filters, setFilters] = useState({ search: "", genre: "", rating: "All", sort: "Featured" });
  const update = (event) => setFilters((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  const visible = selectMovies(movies, filters);

  return (
    <>
      <input
        type="search"
        name="search"
        className="search-input"
        placeholder="Search movies..."
        aria-label="Search movies"
        value={filters.search}
        onChange={update}
      />
      <div className="filter-bar">
        <label className="filter-slot">
          Genre
          <select name="genre" className="filter-dropdown" value={filters.genre} onChange={update}>
            <option value="">All Genres</option>
            {listGenres(movies).map((genre) => (
              <option key={genre} value={genre}>{genre[0].toUpperCase() + genre.slice(1)}</option>
            ))}
          </select>
        </label>
        <label className="filter-slot">
          Rating
          <select name="rating" className="filter-dropdown" value={filters.rating} onChange={update}>
            {RATINGS.map((rating) => <option key={rating}>{rating}</option>)}
          </select>
        </label>
        <label className="filter-slot">
          Sort
          <select name="sort" className="filter-dropdown" value={filters.sort} onChange={update}>
            {Object.keys(SORTS).map((sort) => <option key={sort}>{sort}</option>)}
          </select>
        </label>
      </div>
      {visible.length === 0 && <p className="message" role="status">No movies match these filters.</p>}
      <div className="movies-grid">
        {visible.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            isWatchlisted={watchlist.includes(movie.id)}
            toggleWatchlist={toggleWatchlist}
          />
        ))}
      </div>
    </>
  );
}
