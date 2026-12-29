import { ratingBand } from "../lib/movies";

function showDefaultPoster(event) {
  event.currentTarget.onerror = null; // stop if the default is missing too
  event.currentTarget.src = "/images/default.jpg";
}

export default function MovieCard({ movie, isWatchlisted, toggleWatchlist }) {
  return (
    <article className="movie-card">
      <img src={`/images/${movie.image}`} alt="" loading="lazy" onError={showDefaultPoster} />
      <div className="movie-card-info">
        <h2 className="movie-card-title">{movie.title}</h2>
        <div>
          <span className="movie-card-genre">{movie.genre}</span>
          <span className={`movie-card-rating rating-${ratingBand(movie.rating).toLowerCase()}`}>{movie.rating}</span>
        </div>
        <label className="switch">
          <input
            type="checkbox"
            aria-label={`${movie.title} in watchlist`}
            checked={isWatchlisted}
            onChange={() => toggleWatchlist(movie.id)}
          />
          <span className="slider">
            <span className="slider-label">{isWatchlisted ? "In Watchlist" : "Add to Watchlist"}</span>
          </span>
        </label>
      </div>
    </article>
  );
}
