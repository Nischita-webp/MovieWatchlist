import { Link, NavLink, useNavigate } from 'react-router-dom';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';

export function Navbar() {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const username = useAuthStore((s) => s.username);
  const logout = useAuthStore((s) => s.logout);

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          Movie Watchlist
        </Link>

        <nav aria-label="Main">
          <ul className="nav-list">
            <li>
              <NavLink to="/" end className="nav-link">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/movies" className="nav-link">
                My movies
              </NavLink>
            </li>
          </ul>
        </nav>

        {/** from here the login / logout section starts */}
        <div className="auth-controls">
          {isAuthenticated ? (
            <>
              <span>Signed in as {username}</span>
              <button type="button" className="btn btn--secondary" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn--secondary">
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}