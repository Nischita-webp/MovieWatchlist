import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { loginRequest } from '../services/authService';

interface AuthState {
  token: string | null;
  username: string | null;
  expiresAt: number;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

/**
 * Global client state: who is logged in. The navbar, route guard and pages all need it.
 *
 * The session lives in sessionStorage: it survives a refresh but not closing the tab.
 * Any script on the page can read sessionStorage, so an XSS bug would expose the token.
 * A real app would use an HttpOnly cookie set by the server. See the README.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      username: null,
      expiresAt: 0,
      login: async (username, password) => {
        const session = await loginRequest(username, password);
        set({ token: session.token, username: session.username, expiresAt: session.expiresAt });
      },
      logout: () => set({ token: null, username: null, expiresAt: 0 }),
    }),
    {
      name: 'movie-watchlist-auth',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (s) => ({ token: s.token, username: s.username, expiresAt: s.expiresAt }),
    },
  ),
);

/** A token only counts if it exists and has not expired. */
export const selectIsAuthenticated = (state: AuthState): boolean =>
  state.token !== null && state.expiresAt > Date.now();
