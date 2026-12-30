# Moviedux

A React app for browsing a movie catalogue, filtering it and keeping a watchlist.

Moviedux began as a course project. It has since moved from Create React App to Vite, with a watchlist that persists between visits, sorting, loading and error states, better keyboard and screen reader support, and tests.

## Run it

You need Node.js 22.22.2 or later in the 22 line, 24.15 or later in the 24 line, or 26 and up.

```sh
npm install
npm run dev
```

`npm test` runs the tests and `npm run build` creates a production build in `dist`.

## Features

- Search by title and combine genre and rating filters
- Sort by rating or title
- A watchlist saved in the browser

## Structure

| Path | Responsibility |
| --- | --- |
| `src/lib/movies.js` | Filtering and sorting rules, independent of React |
| `src/hooks` | Loading the catalogue and saving the watchlist |
| `src/components` | Display and user input |

The catalogue is sample data in `public/movies.json`. Genres in the filter come from that file.

## How AI was used

The 2025 version followed a course. The December 2026 modernization (Vite, persistence, sorting, accessibility and tests) was written with Claude.
