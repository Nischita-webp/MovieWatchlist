export interface Movie {
  id: number;
  title: string;
  director: string;
  year: number;
  genre: string;
  rating: number;
  watched: boolean;
}

export type MovieInput = Omit<Movie, 'id'>;

export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';