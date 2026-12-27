import { FirebaseError } from 'firebase/app';

const AUTH_ERROR_IDS: Record<string, string> = {
  'auth/invalid-credential': 'auth-error-invalid-credentials',
  'auth/invalid-login-credentials': 'auth-error-invalid-credentials',
  'auth/wrong-password': 'auth-error-invalid-credentials',
  'auth/user-not-found': 'auth-error-invalid-credentials',
  'auth/email-already-in-use': 'auth-error-email-in-use',
  'auth/too-many-requests': 'auth-error-too-many-requests',
  'auth/network-request-failed': 'auth-error-network',
};

export const UNKNOWN_AUTH_ERROR_ID = 'auth-error-unknown';

/** Maps a Firebase Auth error to a translation key. */
const getAuthErrorId = (error: unknown): string => {
  const code = (error as FirebaseError | null)?.code ?? '';

  return AUTH_ERROR_IDS[code] ?? UNKNOWN_AUTH_ERROR_ID;
};

export default getAuthErrorId;
