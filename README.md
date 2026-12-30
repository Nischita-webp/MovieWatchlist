# Movie Watchlist

A React + TypeScript movie watchlist built for the Frontend Development coursework. Movies are read
from a JSON file and managed with simulated CRUD operations, a simulated login, a protected route and
Zustand state management.

- **Live site:** `TODO: https://<username>.github.io/<repo-name>/`
- **Repository:** `TODO: https://github.com/<username>/<repo-name>`

## Setup and installation

Requirements: Node.js 20 or newer and npm.

```bash
npm install        # install dependencies
npm run dev        # start the dev server
npm test           # run the Vitest tests once
npm run build      # type-check and build into dist/
npm run preview    # serve the production build locally
```

**Before deploying, set `base` in `vite.config.ts` to `'/<MovieWatchlist>/'`.**

**Demo login:** username `demo`, password `movies123` (simulated).

## Project structure

```
public/data/movies.json   JSON "server" data (12 movies)
src/
  components/   Navbar, MovieCard, SearchBar, MovieForm, Footer, ProtectedRoute
  pages/        Home, Movies (protected), Login, NotFound
  services/     movieService (fetch + simulated API), authService
  store/        Zustand: authStore, movieStore
  hooks/        useMovies, useMovieForm
  types/        shared TypeScript types
  App.tsx       routes (HashRouter) and shared layout
  main.tsx      entry point
  index.css     styles
```

## Features

`TODO: list what you have actually implemented and tested.`

## JSON data structure

```json
{ "id": 1, "title": "Spirited Away", "director": "Hayao Miyazaki", "year": 2001,
  "genre": "Animation", "rating": 9, "watched": true }
```

## Design decisions

- **Server state:** `movieService` fetches the JSON once, then keeps it in memory and simulates
  create/update/delete with a short delay. Nothing is written back, so changes are lost on refresh.
- **Global state (Zustand):** `movieStore` (shared movie list, status, error) and `authStore` (session).
- **Local state (`useState`):** form fields, search text, filter, which card is being edited or
  confirming a delete.
- **Auth:** simulated. The session token is kept in `sessionStorage`, which any script on the page can
  read, so an XSS flaw would expose it. A real app would use an HttpOnly cookie set by a server.
  `TODO: expand this in your own words.`
- **Routing:** `HashRouter`, so deep links work on GitHub Pages.

## Screenshots

`TODO`

## Reflection

`TODO: 250-400 words in your own words.`

## AI tools declaration

`TODO: state exactly which AI tools you used and for what. Only write what is true.`
