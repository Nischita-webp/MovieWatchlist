import { HashRouter, Outlet, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Movies } from './pages/Movies';
import { NotFound } from './pages/NotFound';
import { MovieDetail } from './pages/MovieDetail';

/** Shared page shell used by every route. */
function Layout() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

/**
 * HashRouter keeps routes in the URL fragment (#/movies), so refreshing or opening a
 * deep link works on GitHub Pages, which cannot rewrite unknown paths to index.html.
 */
export default function App() {
  return (
    <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route path="movies" element={<Movies />} />
          </Route>

          <Route element={<ProtectedRoute />}>
          <Route path="movies" element={<Movies />} />
          <Route path="movies/:id" element={<MovieDetail />} />
          </Route>
          
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
