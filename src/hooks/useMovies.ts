import { useEffect } from 'react';
import { useMovieStore } from '../store/movieStore';

/** Loads movies the first time any page needs them and returns the shared data. */
export function useMovies() {
  const movies = useMovieStore((s) => s.movies);
  const status = useMovieStore((s) => s.status);
  const error = useMovieStore((s) => s.error);
  const loadMovies = useMovieStore((s) => s.loadMovies);

  useEffect(() => {
    // Read live status so React StrictMode's double effect does not fetch twice.
    if (useMovieStore.getState().status === 'idle') void loadMovies();
  }, [loadMovies]);

  return { movies, status, error, reload: loadMovies };
}
