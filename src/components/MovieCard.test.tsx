import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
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

/** from here the helper starts: renders the card inside a router so Link works */
function renderCard(props: Partial<Parameters<typeof MovieCard>[0]> = {}) {
  return render(
    <MemoryRouter>
      <MovieCard movie={movie} onToggleWatched={vi.fn()} {...props} />
    </MemoryRouter>,
  );
}

describe('MovieCard', () => {
  it('shows the movie details and watched status', () => {
    renderCard();

    expect(screen.getByRole('heading', { name: 'Inception' })).toBeInTheDocument();
    expect(screen.getByText('8/10')).toBeInTheDocument();
    expect(screen.getByText('To watch')).toBeInTheDocument();
  });

  it('calls onToggleWatched when the toggle button is clicked', async () => {
    const onToggle = vi.fn();
    renderCard({ onToggleWatched: onToggle });

    await userEvent.click(screen.getByRole('button', { name: 'Mark as watched' }));

    expect(onToggle).toHaveBeenCalledWith(movie);
  });

  it('asks for confirmation before deleting', async () => {
    const onDelete = vi.fn();
    renderCard({ onDelete });

    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onDelete).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Yes, delete' }));
    expect(onDelete).toHaveBeenCalledWith(movie);
  });

  it('links the title to the detail page unless read-only', () => {
    renderCard();
    expect(screen.getByRole('link', { name: 'Inception' })).toHaveAttribute('href', '/movies/1');
  });

  it('hides the action buttons in read-only mode', () => {
    renderCard({ onDelete: vi.fn(), readOnly: true });

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});