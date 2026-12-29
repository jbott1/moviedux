export const SORTS = {
  Featured: () => 0,
  "Highest rated": (a, b) => Number(b.rating) - Number(a.rating),
  Title: (a, b) => a.title.localeCompare(b.title),
};

const RATING_BANDS = {
  All: () => true,
  Good: (rating) => rating >= 8,
  Ok: (rating) => rating >= 5 && rating < 8,
  Bad: (rating) => rating < 5,
};

export const RATINGS = Object.keys(RATING_BANDS);

export function ratingBand(rating) {
  return RATINGS.slice(1).find((band) => RATING_BANDS[band](Number(rating)));
}

export function listGenres(movies) {
  return [...new Set(movies.map((movie) => movie.genre))].sort();
}

/** Applies every filter, then the sort. Never changes the array it is given. */
export function selectMovies(movies, { search = "", genre = "", rating = "All", sort = "Featured" }) {
  const term = search.trim().toLowerCase();
  return movies
    .filter(
      (movie) =>
        movie.title.toLowerCase().includes(term) &&
        (!genre || movie.genre === genre) &&
        RATING_BANDS[rating](Number(movie.rating))
    )
    .sort(SORTS[sort]);
}
