import { DEMO_CREDENTIALS } from '../services/authService';
import { selectIsAuthenticated, useAuthStore } from './authStore';

describe('authStore', () => {
  beforeEach(() => {
    useAuthStore.setState({ token: null, username: null, expiresAt: 0 });
  });

  it('logs in with the demo credentials and stores a token', async () => {
    await useAuthStore.getState().login(DEMO_CREDENTIALS.username, DEMO_CREDENTIALS.password);

    const state = useAuthStore.getState();
    expect(state.token).toBeTruthy();
    expect(selectIsAuthenticated(state)).toBe(true);
  });

  it('rejects wrong credentials and stays logged out', async () => {
    await expect(useAuthStore.getState().login('demo', 'wrong-password')).rejects.toThrow(
      'Invalid username or password.',
    );
    expect(selectIsAuthenticated(useAuthStore.getState())).toBe(false);
  });

  it('clears the session on logout', async () => {
    await useAuthStore.getState().login(DEMO_CREDENTIALS.username, DEMO_CREDENTIALS.password);
    useAuthStore.getState().logout();
    expect(selectIsAuthenticated(useAuthStore.getState())).toBe(false);
  });
});
