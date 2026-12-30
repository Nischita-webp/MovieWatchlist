import type { ReactNode } from 'react';
import { emptyMovieForm, useMovieForm } from '../hooks/useMovieForm';
import { GENRES, type MovieFormValues, type MovieInput } from '../types';

interface MovieFormProps {
  /** Pass existing values to pre-populate the form when editing. */
  initialValues?: MovieFormValues;
  submitLabel: string;
  onSubmit: (input: MovieInput) => Promise<void>;
  onCancel: () => void;
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: (aria: { id: string; 'aria-invalid': boolean; 'aria-describedby': string | undefined }) => ReactNode;
}

/** A visible label + control + error message, wired together for screen readers. */
function Field({ id, label, error, children }: FieldProps) {
  const errorId = `${id}-error`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** Used for both "add" (empty values) and "edit" (pre-populated values). */
export function MovieForm({ initialValues = emptyMovieForm, submitLabel, onSubmit, onCancel }: MovieFormProps) {
  const form = useMovieForm(initialValues, onSubmit);
  const { values } = form;

  return (
    <form className="form" onSubmit={form.handleSubmit} noValidate>
      <Field id="title" label="Title" error={form.errorFor('title')}>
        {(aria) => (
          <input
            {...aria}
            type="text"
            value={values.title}
            onChange={(e) => form.setField('title', e.target.value)}
            onBlur={() => form.markTouched('title')}
          />
        )}
      </Field>

      <Field id="director" label="Director" error={form.errorFor('director')}>
        {(aria) => (
          <input
            {...aria}
            type="text"
            value={values.director}
            onChange={(e) => form.setField('director', e.target.value)}
            onBlur={() => form.markTouched('director')}
          />
        )}
      </Field>

      <div className="field-row">
        <Field id="year" label="Year" error={form.errorFor('year')}>
          {(aria) => (
            <input
              {...aria}
              type="number"
              inputMode="numeric"
              value={values.year}
              onChange={(e) => form.setField('year', e.target.value)}
              onBlur={() => form.markTouched('year')}
            />
          )}
        </Field>

        <Field id="rating" label="Rating (1–10)" error={form.errorFor('rating')}>
          {(aria) => (
            <input
              {...aria}
              type="number"
              inputMode="numeric"
              value={values.rating}
              onChange={(e) => form.setField('rating', e.target.value)}
              onBlur={() => form.markTouched('rating')}
            />
          )}
        </Field>
      </div>

      <Field id="genre" label="Genre" error={form.errorFor('genre')}>
        {(aria) => (
          <select
            {...aria}
            value={values.genre}
            onChange={(e) => form.setField('genre', e.target.value)}
            onBlur={() => form.markTouched('genre')}
          >
            <option value="">Choose a genre</option>
            {GENRES.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        )}
      </Field>

      <div className="field field--check">
        <input
          id="watched"
          type="checkbox"
          checked={values.watched}
          onChange={(e) => form.setField('watched', e.target.checked)}
        />
        <label htmlFor="watched">I have already watched this</label>
      </div>

      {form.submitError && (
        <p className="state state--error" role="alert">
          {form.submitError}
        </p>
      )}

      <div className="form__actions">
        <button type="submit" className="btn btn--primary" disabled={!form.isValid || form.submitting}>
          {form.submitting ? 'Saving…' : submitLabel}
        </button>
        <button type="button" className="btn btn--secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
      {!form.isValid && <p className="form__hint">Complete every field correctly to enable saving.</p>}
    </form>
  );
}
