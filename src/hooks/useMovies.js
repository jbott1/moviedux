import { useEffect, useState } from "react";

export function useMovies() {
  const [state, setState] = useState({ status: "loading", movies: [] });

  useEffect(() => {
    const controller = new AbortController();
    fetch("/movies.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((movies) => setState({ status: "ready", movies }))
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: "error", movies: [] });
      });
    return () => controller.abort();
  }, []);

  return state;
}
