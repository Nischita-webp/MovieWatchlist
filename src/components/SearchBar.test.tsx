import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('has an accessible label', () => {
    render(<SearchBar value="" onChange={vi.fn()} />);
    expect(screen.getByLabelText('Search movies')).toBeInTheDocument();
  });

  it('reports typed text to the parent', async () => {
    const onChange = vi.fn();
    render(<SearchBar value="" onChange={onChange} />);

    await userEvent.type(screen.getByLabelText('Search movies'), 'a');

    expect(onChange).toHaveBeenCalledWith('a');
  });
});
