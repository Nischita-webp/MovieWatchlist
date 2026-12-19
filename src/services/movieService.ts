import type { Movie } from '../types';

const DATA_URL = `${import.meta.env.BASE_URL}data/movies.json`;

export async function fetchMovies(): Promise<Movie[]> {
  let response: Response;
  try {
    response = await fetch(DATA_URL);
  } catch {
    throw new Error('Could not reach the movie data. Check your connection and try again.');
  }

  if (!response.ok) {
    throw new Error(`Could not load movies (status ${response.status}).`);
  }

  return (await response.json()) as Movie[];
}