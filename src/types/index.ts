export const GENRES = [
  'Action',
  'Animation',
  'Comedy',
  'Drama',
  'Horror',
  'Mystery',
  'Sci-Fi',
  'Thriller',
] as const;

export interface Movie {
  id: number;
  title: string;
  director: string;
  year: number;
  genre: string;
  /** Rating out of 10. */
  rating: number;
  watched: boolean;
}

/** A movie before the fake "server" has given it an id. */
export type MovieInput = Omit<Movie, 'id'>;

/** Form fields are strings while the user types. */
export interface MovieFormValues {
  title: string;
  director: string;
  year: string;
  genre: string;
  rating: string;
  watched: boolean;
}

export type MovieFormErrors = Partial<Record<keyof MovieFormValues, string>>;

export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

export interface AuthSession {
  token: string;
  username: string;
  /** Expiry as a Unix timestamp in milliseconds. */
  expiresAt: number;
}
