import { useState } from 'react';
import type { Movie } from '../types';
import { Link } from 'react-router-dom';

interface MovieCardProps {
  movie: Movie;
  onToggleWatched: (movie: Movie) => void;
  onEdit?: (movie: Movie) => void;
  onDelete?: (movie: Movie) => void;
  /** Hide all action buttons (used on the public home page). */
  readOnly?: boolean;
}

export function MovieCard({ movie, onToggleWatched, onEdit, onDelete, readOnly = false }: MovieCardProps) {
  // Local UI state: only this card cares whether its delete confirmation is showing.
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  return (
    <article className="card">
      <h3 className="card__title">
        {/** the detail page is protected, so only editable cards link to it */}
        {readOnly ? movie.title : <Link to={`/movies/${movie.id}`}>{movie.title}</Link>}
      </h3>
      <p>
        {movie.director} · {movie.year}
      </p>
      <ul className="meta" aria-label="Movie details">
        <li>{movie.genre}</li>
        <li>{movie.rating}/10</li>
        <li>{movie.watched ? 'Watched' : 'To watch'}</li>
      </ul>

      {!readOnly && !confirmingDelete && (
        <div className="card__actions">
          <button type="button" className="btn btn--secondary" onClick={() => onToggleWatched(movie)}>
            {movie.watched ? 'Mark as to watch' : 'Mark as watched'}
          </button>
          {onEdit && (
            <button type="button" className="btn btn--secondary" onClick={() => onEdit(movie)}>
              Edit
            </button>
          )}
          {onDelete && (
            <button type="button" className="btn btn--danger" onClick={() => setConfirmingDelete(true)}>
              Delete
            </button>
          )}
        </div>
      )}

      {confirmingDelete && onDelete && (
        <div role="alertdialog" aria-label={`Confirm delete ${movie.title}`} className="confirm">
          <p>Delete “{movie.title}”? This cannot be undone.</p>
          <div className="card__actions">
            <button type="button" className="btn btn--secondary" onClick={() => setConfirmingDelete(false)}>
              Cancel
            </button>
            <button type="button" className="btn btn--danger" onClick={() => onDelete(movie)}>
              Yes, delete
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
