import { describe, it, expect } from 'vitest';

// Validate that Firebase env vars are set
describe('Firebase configuration', () => {
  it('should have all required Firebase env vars set', () => {
    expect(process.env.EXPO_PUBLIC_FIREBASE_API_KEY).toBeTruthy();
    expect(process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID).toBe('silsilaapp-a1481');
    expect(process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET).toBeTruthy();
    expect(process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID).toBeTruthy();
    expect(process.env.EXPO_PUBLIC_FIREBASE_APP_ID).toBeTruthy();
  });

  it('should have Firebase Admin SDK credentials set', () => {
    expect(process.env.FIREBASE_ADMIN_CLIENT_EMAIL).toContain('firebase-adminsdk');
    expect(process.env.FIREBASE_ADMIN_PRIVATE_KEY).toContain('BEGIN PRIVATE KEY');
  });

  it('should have correct project ID format', () => {
    expect(process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID).toMatch(/^[a-z0-9-]+$/);
  });
});
