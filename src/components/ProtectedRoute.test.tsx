import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { ProtectedRoute } from './ProtectedRoute';

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/secret" element={<p>Secret page</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('ProtectedRoute', () => {
  beforeEach(() => {
    useAuthStore.setState({ token: null, username: null, expiresAt: 0 });
  });

  it('redirects to the login page when logged out', () => {
    renderAt('/secret');
    expect(screen.getByText('Login page')).toBeInTheDocument();
  });

  it('renders the protected page with a valid token', () => {
    useAuthStore.setState({ token: 'abc', username: 'demo', expiresAt: Date.now() + 60_000 });
    renderAt('/secret');
    expect(screen.getByText('Secret page')).toBeInTheDocument();
  });

  it('redirects when the token has expired', () => {
    useAuthStore.setState({ token: 'abc', username: 'demo', expiresAt: Date.now() - 1_000 });
    renderAt('/secret');
    expect(screen.getByText('Login page')).toBeInTheDocument();
  });
});
