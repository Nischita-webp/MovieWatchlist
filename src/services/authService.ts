import type { AuthSession } from '../types';

export const DEMO_CREDENTIALS = { username: 'demo', password: 'movies123' };

const TOKEN_LIFETIME_MS = 30 * 60 * 1000; // 30 minutes

export async function loginRequest(username: string, password: string): Promise<AuthSession> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  if (username !== DEMO_CREDENTIALS.username || password !== DEMO_CREDENTIALS.password) {
    throw new Error('Invalid username or password.');
  }
  return {
    // Not a real JWT and not secure: a random string standing in for one.
    token: `demo-token-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`,
    username,
    expiresAt: Date.now() + TOKEN_LIFETIME_MS,
  };
}