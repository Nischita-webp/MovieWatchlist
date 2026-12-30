import { create } from 'zustand';
import * as movieService from '../services/movieService';
import type { LoadStatus, Movie, MovieInput } from '../types';

interface MovieState {
  movies: Movie[];
  status: LoadStatus;
  error: string | null;
  loadMovies: () => Promise<void>;
  addMovie: (input: MovieInput) => Promise<Movie>;
  editMovie: (id: number, input: MovieInput) => Promise<Movie>;
  removeMovie: (id: number) => Promise<void>;
}

export const useMovieStore = create<MovieState>()((set) => ({
  movies: [],
  status: 'idle',
  error: null,

  loadMovies: async () => {
    set({ status: 'loading', error: null });
    try {
      const movies = await movieService.fetchMovies();
      set({ movies, status: 'success' });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong.';
      set({ status: 'error', error: message });
    }
  },

  addMovie: async (input) => {
    const created = await movieService.createMovie(input);
    set((state) => ({ movies: [...state.movies, created] }));
    return created;
  },

  editMovie: async (id, input) => {
    const updated = await movieService.updateMovie(id, input);
    set((state) => ({ movies: state.movies.map((m) => (m.id === id ? updated : m)) }));
    return updated;
  },

    removeMovie: async (id) => {
    await movieService.deleteMovie(id);
    set((state) => ({ movies: state.movies.filter((m) => m.id !== id) }));
  },
}));