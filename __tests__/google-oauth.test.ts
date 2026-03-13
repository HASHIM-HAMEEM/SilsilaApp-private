import { describe, it, expect } from 'vitest';

describe('Google OAuth Client IDs', () => {
  it('should have EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID set', () => {
    const clientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
    expect(clientId).toBeDefined();
    expect(clientId).toContain('.apps.googleusercontent.com');
    expect(clientId).toContain('1041566214485');
  });

  it('should have EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID set', () => {
    const clientId = process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;
    expect(clientId).toBeDefined();
    expect(clientId).toContain('.apps.googleusercontent.com');
    expect(clientId).toContain('1041566214485');
  });

  it('web client ID should be type-3 (web) client', () => {
    const webClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
    // Type-3 clients from google-services.json have no android_info
    // Web client ID ends with the project number prefix
    expect(webClientId).toBe('1041566214485-fp6akgi38elblehkvd2tjvqb2ijh81dn.apps.googleusercontent.com');
  });
});
