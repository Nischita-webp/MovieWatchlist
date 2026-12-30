import type { Movie, MovieInput } from '../types';

/** The only place the JSON path is defined. BASE_URL keeps it correct on GitHub Pages. */
const DATA_URL = `${import.meta.env.BASE_URL}data/movies.json`;

let latencyMs = 400;

/** Lets tests remove the simulated network delay. */
export function setLatency(ms: number): void {
  latencyMs = ms;
}

const delay = () => new Promise<void>((resolve) => setTimeout(resolve, latencyMs));

export class ServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ServiceError';
  }
}

/**
 * The JSON file is "server state". It is fetched once and kept here, and then
 * create/update/delete change this in-memory copy. Nothing is written back to the
 * file, so a page refresh resets everything.
 */
let dbPromise: Promise<Movie[]> | null = null;

async function fetchJson(): Promise<Movie[]> {
  let response: Response;
  try {
    response = await fetch(DATA_URL);
  } catch {
    throw new ServiceError('Could not reach the movie data. Check your connection and try again.');
  }
  if (!response.ok) {
    throw new ServiceError(`Could not load movies (status ${response.status}).`);
  }
  try {
    return (await response.json()) as Movie[];
  } catch {
    throw new ServiceError('The movie data is not valid JSON.');
  }
}

function loadDb(): Promise<Movie[]> {
  if (!dbPromise) {
    dbPromise = fetchJson().catch((error: unknown) => {
      dbPromise = null; // allow a retry after a failure
      throw error;
    });
  }
  return dbPromise;
}

export function resetMovieService(): void {
  dbPromise = null;
}

export async function fetchMovies(): Promise<Movie[]> {
  await delay();
  const data = await loadDb();
  return data.map((movie) => ({ ...movie }));
}

export async function createMovie(input: MovieInput): Promise<Movie> {
  await delay();
  const data = await loadDb();
  const id = data.reduce((max, movie) => Math.max(max, movie.id), 0) + 1;
  const movie: Movie = { id, ...input };
  data.push(movie);
  return { ...movie };
}

export async function updateMovie(id: number, input: MovieInput): Promise<Movie> {
  await delay();
  const data = await loadDb();
  const index = data.findIndex((movie) => movie.id === id);
  if (index === -1) throw new ServiceError('That movie no longer exists.');
  const updated: Movie = { id, ...input };
  data[index] = updated;
  return { ...updated };
}

export async function deleteMovie(id: number): Promise<void> {
  await delay();
  const data = await loadDb();
  const index = data.findIndex((movie) => movie.id === id);
  if (index === -1) throw new ServiceError('That movie no longer exists.');
  data.splice(index, 1);
}
