import type { Movie } from '../types';
import {
  createMovie,
  deleteMovie,
  fetchMovies,
  resetMovieService,
  ServiceError,
  setLatency,
  updateMovie,
} from './movieService';

const sample: Movie[] = [
  { id: 1, title: 'A', director: 'D1', year: 2000, genre: 'Drama', rating: 7, watched: false },
  { id: 2, title: 'B', director: 'D2', year: 2001, genre: 'Comedy', rating: 8, watched: true },
];

const { id: _id, ...input } = sample[0];

function mockJson(data: unknown) {
  // structuredClone: a real fetch returns a fresh object each time.
  vi.mocked(fetch).mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => structuredClone(data),
  } as Response);
}

describe('movieService', () => {
  beforeEach(() => {
    resetMovieService();
    setLatency(0);
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('fetches movies from the JSON file', async () => {
    mockJson(sample);
    const movies = await fetchMovies();
    expect(movies).toHaveLength(2);
    expect(vi.mocked(fetch).mock.calls[0][0]).toMatch(/data\/movies\.json$/);
  });

  it('throws a friendly ServiceError for a bad HTTP status', async () => {
    vi.mocked(fetch).mockResolvedValue({ ok: false, status: 404 } as Response);
    await expect(fetchMovies()).rejects.toThrow(ServiceError);
    await expect(fetchMovies()).rejects.toThrow(/status 404/);
  });

  it('throws a friendly ServiceError when the network fails', async () => {
    vi.mocked(fetch).mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(fetchMovies()).rejects.toThrow(/Could not reach/);
  });

  it('creates, updates and deletes movies, and rejects unknown ids', async () => {
    mockJson(sample);

    const created = await createMovie({ ...input, title: 'New' });
    expect(created.id).toBe(3);

    const updated = await updateMovie(1, { ...input, title: 'Renamed' });
    expect(updated.title).toBe('Renamed');

    await deleteMovie(2);
    const all = await fetchMovies();
    expect(all.map((m) => m.id)).toEqual([1, 3]);

    await expect(deleteMovie(99)).rejects.toThrow(/no longer exists/);
    await expect(updateMovie(99, input)).rejects.toThrow(/no longer exists/);
  });
});
