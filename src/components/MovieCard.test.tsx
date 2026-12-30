import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MovieCard } from './MovieCard';
import type { Movie } from '../types';

const movie: Movie = {
  id: 1,
  title: 'Inception',
  director: 'Christopher Nolan',
  year: 2010,
  genre: 'Sci-Fi',
  rating: 8,
  watched: false,
};

describe('MovieCard', () => {
  it('shows the movie details and watched status', () => {
    render(<MovieCard movie={movie} onToggleWatched={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'Inception' })).toBeInTheDocument();
    expect(screen.getByText('8/10')).toBeInTheDocument();
    expect(screen.getByText('To watch')).toBeInTheDocument();
  });

  it('calls onToggleWatched when the toggle button is clicked', async () => {
    const onToggle = vi.fn();
    render(<MovieCard movie={movie} onToggleWatched={onToggle} />);

    await userEvent.click(screen.getByRole('button', { name: 'Mark as watched' }));

    expect(onToggle).toHaveBeenCalledWith(movie);
  });

  it('asks for confirmation before deleting', async () => {
    const onDelete = vi.fn();
    render(<MovieCard movie={movie} onToggleWatched={vi.fn()} onDelete={onDelete} />);

    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onDelete).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Yes, delete' }));
    expect(onDelete).toHaveBeenCalledWith(movie);
  });

  it('hides the action buttons in read-only mode', () => {
    render(<MovieCard movie={movie} onToggleWatched={vi.fn()} onDelete={vi.fn()} readOnly />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
