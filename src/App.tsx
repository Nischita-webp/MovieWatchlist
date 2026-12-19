import { useEffect } from 'react';
import { fetchMovies } from './services/movieService';

function App() {
  useEffect(() => {
    fetchMovies().then(console.log).catch(console.error);
  }, []);

  return (
    <main>
      <h1>Movie Watchlist</h1>
    </main>
  );
}

export default App;