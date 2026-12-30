import type { MovieFormValues } from '../types';
import { toMovieInput, validateMovie } from './useMovieForm';

const valid: MovieFormValues = {
  title: 'Coco',
  director: 'Lee Unkrich',
  year: '2017',
  genre: 'Animation',
  rating: '8',
  watched: false,
};

describe('validateMovie', () => {
  it('returns no errors for valid values', () => {
    expect(validateMovie(valid)).toEqual({});
  });

  it('requires a title of at least 2 characters', () => {
    expect(validateMovie({ ...valid, title: '' }).title).toBe('Title is required.');
    expect(validateMovie({ ...valid, title: 'A' }).title).toMatch(/at least 2/);
  });

  it('requires a director and a genre', () => {
    const errors = validateMovie({ ...valid, director: ' ', genre: '' });
    expect(errors.director).toBeDefined();
    expect(errors.genre).toBeDefined();
  });

  it('keeps rating between 1 and 10 and the year a whole number', () => {
    expect(validateMovie({ ...valid, rating: '11' }).rating).toMatch(/between 1 and 10/);
    expect(validateMovie({ ...valid, year: '2001.5' }).year).toMatch(/whole number/);
  });
});

describe('toMovieInput', () => {
  it('converts form strings into typed values', () => {
    expect(toMovieInput({ ...valid, title: '  Coco ' })).toEqual({
      title: 'Coco',
      director: 'Lee Unkrich',
      year: 2017,
      genre: 'Animation',
      rating: 8,
      watched: false,
    });
  });
});
