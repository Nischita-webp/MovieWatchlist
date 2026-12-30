import { Link } from 'react-router-dom';

export function Home() {
  return (
    <>
      <h1>Keep track of what to watch next</h1>
      <p>Browse your movies, search them, and tick off the ones you have watched.</p>
      <Link to="/movies">Open my movies</Link>
    </>
  );
}