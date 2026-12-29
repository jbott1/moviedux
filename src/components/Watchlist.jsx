import MovieCard from "./MovieCard";

export default function Watchlist({ movies, watchlist, toggleWatchlist }) {
  // A saved id may no longer be in the catalogue.
  const saved = watchlist.map((id) => movies.find((movie) => movie.id === id)).filter(Boolean);

  return (
    <>
      <h1 className="title">Your Watchlist</h1>
      {saved.length === 0 && <p className="message">Your watchlist is empty. Add movies from the home page.</p>}
      <div className="watchlist">
        {saved.map((movie) => (
          <MovieCard key={movie.id} movie={movie} isWatchlisted toggleWatchlist={toggleWatchlist} />
        ))}
      </div>
    </>
  );
}
