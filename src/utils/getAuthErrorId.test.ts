import { describe, it, expect } from 'vitest';

import en from '../languages/en.json';
import uk from '../languages/uk.json';

import getAuthErrorId from './getAuthErrorId';

describe('getAuthErrorId', () => {
  it.each([
    ['auth/invalid-credential', 'auth-error-invalid-credentials'],
    ['auth/invalid-login-credentials', 'auth-error-invalid-credentials'],
    ['auth/wrong-password', 'auth-error-invalid-credentials'],
    ['auth/user-not-found', 'auth-error-invalid-credentials'],
    ['auth/email-already-in-use', 'auth-error-email-in-use'],
    ['auth/too-many-requests', 'auth-error-too-many-requests'],
    ['auth/network-request-failed', 'auth-error-network'],
    ['auth/something-new', 'auth-error-unknown'],
  ])('maps %s to a key translated in both languages', (code, expected) => {
    const id = getAuthErrorId({ code });

    expect(id).toBe(expected);
    expect(en).toHaveProperty(id);
    expect(uk).toHaveProperty(id);
  });

  it.each([new Error('boom'), null, undefined, 'text'])(
    'falls back to the unknown error for %s',
    (error) => {
      expect(getAuthErrorId(error)).toBe('auth-error-unknown');
    }
  );
});
