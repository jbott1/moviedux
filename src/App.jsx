import { NavLink, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MoviesGrid from "./components/MoviesGrid";
import Watchlist from "./components/Watchlist";
import { useMovies } from "./hooks/useMovies";
import { useWatchlist } from "./hooks/useWatchlist";

export default function App() {
  const { status, movies } = useMovies();
  const { watchlist, toggleWatchlist } = useWatchlist();
  const shared = { movies, watchlist, toggleWatchlist };

  return (
    <div className="App">
      <div className="container">
        <Header />
        <nav aria-label="Main">
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/watchlist">Watchlist ({watchlist.length})</NavLink></li>
          </ul>
        </nav>
        <main>
          {status === "loading" && <p className="message" role="status">Loading movies…</p>}
          {status === "error" && <p className="message" role="alert">Movies could not be loaded. Refresh to try again.</p>}
          {status === "ready" && (
            <Routes>
              <Route path="/" element={<MoviesGrid {...shared} />} />
              <Route path="/watchlist" element={<Watchlist {...shared} />} />
              <Route path="*" element={<p className="message">Page not found.</p>} />
            </Routes>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}
