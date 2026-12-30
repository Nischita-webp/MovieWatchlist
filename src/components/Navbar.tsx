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
    <header>
      <nav aria-label="Main">
        <Link to="/">Movie Watchlist</Link>
        <ul>
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/movies">My movies</NavLink>
          </li>
        </ul>

        {/** from here the login / logout section starts */}
        {isAuthenticated ? (
          <div>
            <span>Signed in as {username}</span>
            <button type="button" onClick={handleLogout}>
              Log out
            </button>
          </div>
        ) : (
          <Link to="/login">Log in</Link>
        )}
      </nav>
    </header>
  );
}