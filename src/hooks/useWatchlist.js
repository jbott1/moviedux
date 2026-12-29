import { useEffect, useState } from "react";

const KEY = "moviedux.watchlist";

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return []; // storage is blocked or holds something unreadable
  }
}

/** Movie ids saved in this browser. */
export function useWatchlist() {
  const [watchlist, setWatchlist] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(watchlist));
    } catch {
      // The list still works for this visit.
    }
  }, [watchlist]);

  const toggleWatchlist = (id) =>
    setWatchlist((prev) => (prev.includes(id) ? prev.filter((other) => other !== id) : [...prev, id]));

  return { watchlist, toggleWatchlist };
}
