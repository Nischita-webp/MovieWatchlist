import { Link, useParams } from 'react-router-dom';
import { useMovies } from '../hooks/useMovies';

/** Protected dynamic route: /movies/:id shows one movie in full. */
export function MovieDetail() {
  /** from here the data section starts: id comes from the URL */
  const { id } = useParams();
  const { movies, status, error, reload } = useMovies();
  const movie = movies.find((m) => m.id === Number(id));

  /** from here the loading, error and not-found states start */
  if (status === 'idle' || status === 'loading') {
    return <p role="status">Loading movie…</p>;
  }

  if (status === 'error') {
    return (
      <div role="alert">
        <p>{error}</p>
        <button type="button" onClick={() => void reload()}>
          Try again
        </button>
      </div>
    );
  }

  if (!movie) {
    return (
      <div>
        <h1>Movie not found</h1>
        <p>This movie does not exist or has been deleted.</p>
        <Link to="/movies">Back to my movies</Link>
      </div>
    );
  }

  /** from here the normal page starts */
  return (
    <article>
      <h1>{movie.title}</h1>
      <ul aria-label="Movie details">
        <li>{movie.genre}</li>
        <li>{movie.year}</li>
        <li>{movie.rating}/10</li>
        <li>{movie.watched ? 'Watched' : 'To watch'}</li>
      </ul>
      <p>Directed by {movie.director}.</p>
      <p>
        <Link to="/movies">Back to my movies</Link>
      </p>
    </article>
  );
}