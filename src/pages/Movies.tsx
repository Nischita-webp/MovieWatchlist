import { useMemo, useState } from 'react';
import { MovieCard } from '../components/MovieCard';
import { MovieForm } from '../components/MovieForm';
import { SearchBar } from '../components/SearchBar';
import { movieToFormValues } from '../hooks/useMovieForm';
import { useMovies } from '../hooks/useMovies';
import { useMovieStore } from '../store/movieStore';
import type { Movie, MovieInput } from '../types';

type Filter = 'all' | 'to-watch' | 'watched';

/** Protected page: the full watchlist with search, filter and create/update/delete. */
export function Movies() {
  const { movies, status, error, reload } = useMovies();
  const { addMovie, editMovie, removeMovie } = useMovieStore.getState();

  // Local UI state: each piece below only matters on this page.
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Movie | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    return movies
      .filter((m) => filter === 'all' || (filter === 'watched' ? m.watched : !m.watched))
      .filter(
        (m) =>
          query === '' ||
          m.title.toLowerCase().includes(query) ||
          m.director.toLowerCase().includes(query) ||
          m.genre.toLowerCase().includes(query),
      )
      .sort((a, b) => a.title.localeCompare(b.title));
  }, [movies, search, filter]);

  async function handleCreate(input: MovieInput) {
    const created = await addMovie(input);
    setAdding(false);
    setMessage(`“${created.title}” was added.`);
  }

  async function handleUpdate(input: MovieInput) {
    if (!editing) return;
    const updated = await editMovie(editing.id, input);
    setEditing(null);
    setMessage(`“${updated.title}” was updated.`);
  }

  async function handleToggleWatched(movie: Movie) {
    setActionError(null);
    try {
      const { id: _id, ...rest } = movie;
      await editMovie(movie.id, { ...rest, watched: !movie.watched });
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Could not update the movie.');
    }
  }

  async function handleDelete(movie: Movie) {
    setActionError(null);
    try {
      await removeMovie(movie.id);
      setMessage(`“${movie.title}” was deleted.`);
    } catch (e) {
      setActionError(e instanceof Error ? e.message : 'Could not delete the movie.');
    }
  }

  return (
    <>
      <h1>My movies</h1>
      <p className="notice">
        Demo data: movies load from a JSON file. Changes are kept only until you refresh the page.
      </p>

      {message && (
        <p className="notice notice--success" role="status">
          {message}
        </p>
      )}
      {actionError && (
        <p className="state state--error" role="alert">
          {actionError}
        </p>
      )}

      {adding && (
        <section aria-labelledby="add-heading">
          <h2 id="add-heading">Add a movie</h2>
          <MovieForm submitLabel="Add movie" onSubmit={handleCreate} onCancel={() => setAdding(false)} />
        </section>
      )}

      {editing && (
        <section aria-labelledby="edit-heading">
          <h2 id="edit-heading">Edit “{editing.title}”</h2>
          <MovieForm
            key={editing.id}
            initialValues={movieToFormValues(editing)}
            submitLabel="Save changes"
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </section>
      )}

      {!adding && !editing && (
        <p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              setMessage(null);
              setAdding(true);
            }}
          >
            Add a movie
          </button>
        </p>
      )}

      <div className="filters">
        <SearchBar value={search} onChange={setSearch} />
        <div className="field">
          <label htmlFor="filter">Show</label>
          <select id="filter" value={filter} onChange={(e) => setFilter(e.target.value as Filter)}>
            <option value="all">All movies</option>
            <option value="to-watch">To watch</option>
            <option value="watched">Watched</option>
          </select>
        </div>
      </div>

      {(status === 'idle' || status === 'loading') && (
        <p className="state" role="status">
          <span className="spinner" aria-hidden="true" /> Loading movies…
        </p>
      )}

      {status === 'error' && (
        <div className="state state--error" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn--primary" onClick={() => void reload()}>
            Try again
          </button>
        </div>
      )}

      {status === 'success' && movies.length === 0 && (
        <p className="state">Your watchlist is empty. Add your first movie.</p>
      )}

      {status === 'success' && movies.length > 0 && visible.length === 0 && (
        <div className="state">
          <p>No movies match your search or filter.</p>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => {
              setSearch('');
              setFilter('all');
            }}
          >
            Clear search
          </button>
        </div>
      )}

      {status === 'success' && visible.length > 0 && (
        <>
          <p aria-live="polite">
            Showing {visible.length} of {movies.length} movies
          </p>
          <ul className="card-grid">
            {visible.map((movie) => (
              <li key={movie.id}>
                <MovieCard
                  movie={movie}
                  onToggleWatched={(m) => void handleToggleWatched(m)}
                  onEdit={(m) => {
                    setMessage(null);
                    setAdding(false);
                    setEditing(m);
                  }}
                  onDelete={(m) => void handleDelete(m)}
                />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
