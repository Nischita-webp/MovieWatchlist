import { useState, type FormEvent } from 'react';
import type { Movie, MovieFormErrors, MovieFormValues, MovieInput } from '../types';

export const emptyMovieForm: MovieFormValues = {
  title: '',
  director: '',
  year: '',
  genre: '',
  rating: '',
  watched: false,
};

export function movieToFormValues(movie: Movie): MovieFormValues {
  return {
    title: movie.title,
    director: movie.director,
    year: String(movie.year),
    genre: movie.genre,
    rating: String(movie.rating),
    watched: movie.watched,
  };
}

/** Call only after validation has passed. */
export function toMovieInput(values: MovieFormValues): MovieInput {
  return {
    title: values.title.trim(),
    director: values.director.trim(),
    year: Number(values.year),
    genre: values.genre,
    rating: Number(values.rating),
    watched: values.watched,
  };
}

function wholeNumberError(raw: string, label: string, min: number, max: number) {
  if (raw.trim() === '') return `${label} is required.`;
  const value = Number(raw);
  if (!Number.isInteger(value)) return `${label} must be a whole number.`;
  if (value < min || value > max) return `${label} must be between ${min} and ${max}.`;
  return undefined;
}

export function validateMovie(values: MovieFormValues): MovieFormErrors {
  const errors: MovieFormErrors = {};

  const title = values.title.trim();
  if (title === '') errors.title = 'Title is required.';
  else if (title.length < 2) errors.title = 'Title must be at least 2 characters.';
  else if (title.length > 80) errors.title = 'Title must be 80 characters or fewer.';

  if (values.director.trim() === '') errors.director = 'Director is required.';

  const yearError = wholeNumberError(values.year, 'Year', 1888, new Date().getFullYear() + 5);
  if (yearError) errors.year = yearError;

  if (values.genre === '') errors.genre = 'Choose a genre.';

  const ratingError = wholeNumberError(values.rating, 'Rating', 1, 10);
  if (ratingError) errors.rating = ratingError;

  return errors;
}

/** Controlled-form state, validation and submit handling shared by add and edit. */
export function useMovieForm(
  initialValues: MovieFormValues,
  onSubmit: (input: MovieInput) => Promise<void>,
) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState<Partial<Record<keyof MovieFormValues, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const errors = validateMovie(values);
  const isValid = Object.keys(errors).length === 0;

  const setField = <K extends keyof MovieFormValues>(field: K, value: MovieFormValues[K]) =>
    setValues((current) => ({ ...current, [field]: value }));

  const markTouched = (field: keyof MovieFormValues) =>
    setTouched((current) => ({ ...current, [field]: true }));

  /** Show a field's error after the user leaves it, or after a submit attempt. */
  const errorFor = (field: keyof MovieFormValues) =>
    touched[field] || submitAttempted ? errors[field] : undefined;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitAttempted(true);
    if (!isValid) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(toMovieInput(values));
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  }

  return { values, isValid, submitting, submitError, setField, markTouched, errorFor, handleSubmit };
}
