import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import App from "./App";
import { selectMovies } from "./lib/movies";

const MOVIES = [
  { id: 1, title: "Dark Storm", image: "1.jpg", genre: "drama", rating: "8.3" },
  { id: 2, title: "Night Fall", image: "2.jpg", genre: "horror", rating: "10" },
  { id: 3, title: "Calm Sea", image: "3.jpg", genre: "drama", rating: "4.0" },
];

const open = (path = "/") => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
const titles = () => screen.queryAllByRole("article").map((card) => within(card).getByRole("heading").textContent);

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => MOVIES })));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("search, genre and rating filters combine", async () => {
  open();
  await screen.findByText("Dark Storm");
  await userEvent.selectOptions(screen.getByLabelText("Genre"), "Drama");
  expect(titles()).toEqual(["Dark Storm", "Calm Sea"]);
  await userEvent.selectOptions(screen.getByLabelText("Rating"), "Bad");
  expect(titles()).toEqual(["Calm Sea"]);
  await userEvent.type(screen.getByLabelText("Search movies"), "storm");
  expect(titles()).toEqual([]);
  expect(screen.getByText("No movies match these filters.")).toBeTruthy();
});

test("the watchlist is still there after a reload", async () => {
  open();
  await userEvent.click(await screen.findByLabelText("Night Fall in watchlist"));
  cleanup();
  open("/watchlist");
  expect(await screen.findByText("Night Fall")).toBeTruthy();
  expect(titles()).toEqual(["Night Fall"]);
});

test("unknown ids and unreadable saved data do not break the page", async () => {
  localStorage.setItem("moviedux.watchlist", "[999]");
  open("/watchlist");
  expect(await screen.findByText(/watchlist is empty/)).toBeTruthy();
  cleanup();
  localStorage.setItem("moviedux.watchlist", "{broken");
  open("/watchlist");
  expect(await screen.findByText(/watchlist is empty/)).toBeTruthy();
});

test("a failed request shows an error", async () => {
  fetch.mockResolvedValue({ ok: false, status: 500 });
  open();
  expect(await screen.findByRole("alert")).toBeTruthy();
});

test("ratings sort as numbers and the source list is unchanged", () => {
  expect(selectMovies(MOVIES, { sort: "Highest rated" }).map((m) => m.id)).toEqual([2, 1, 3]);
  expect(MOVIES.map((m) => m.id)).toEqual([1, 2, 3]);
});
