import { useState, type FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { DEMO_CREDENTIALS } from '../services/authService';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';

/** Router location.state is untyped, so read the redirect target safely. */
function getRedirectTarget(state: unknown): string {
  if (typeof state === 'object' && state !== null) {
    const from = (state as Record<string, unknown>).from;
    if (typeof from === 'string') return from;
  }
  return '/movies';
}

export function Login() {
  const location = useLocation();
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const login = useAuthStore((s) => s.login);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ username: false, password: false });
  const [submitting, setSubmitting] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const usernameError = username.trim() === '' ? 'Username is required.' : undefined;
  const passwordError =
    password === ''
      ? 'Password is required.'
      : password.length < 6
        ? 'Password must be at least 6 characters.'
        : undefined;
  const isValid = !usernameError && !passwordError;

  // Already logged in (or just logged in): go to the page the user originally wanted.
  if (isAuthenticated) {
    return <Navigate to={getRedirectTarget(location.state)} replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValid) return;
    setSubmitting(true);
    setLoginError(null);
    try {
      await login(username.trim(), password);
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : 'Login failed.');
      setSubmitting(false);
    }
  }

  return (
    <>
      <h1>Log in</h1>
      <p className="notice">
        This is a simulated login for coursework. Use username <strong>{DEMO_CREDENTIALS.username}</strong>{' '}
        and password <strong>{DEMO_CREDENTIALS.password}</strong>.
      </p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            autoComplete="username"
            value={username}
            aria-invalid={touched.username && Boolean(usernameError)}
            aria-describedby={touched.username && usernameError ? 'username-error' : undefined}
            onChange={(e) => setUsername(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, username: true }))}
          />
          {touched.username && usernameError && (
            <p id="username-error" className="field__error" role="alert">
              {usernameError}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            aria-invalid={touched.password && Boolean(passwordError)}
            aria-describedby={touched.password && passwordError ? 'password-error' : undefined}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          />
          {touched.password && passwordError && (
            <p id="password-error" className="field__error" role="alert">
              {passwordError}
            </p>
          )}
        </div>

        {loginError && (
          <p className="state state--error" role="alert">
            {loginError}
          </p>
        )}

        <div className="form__actions">
          <button type="submit" className="btn btn--primary" disabled={!isValid || submitting}>
            {submitting ? 'Logging in…' : 'Log in'}
          </button>
        </div>
      </form>
    </>
  );
}
