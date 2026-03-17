import { readFileSync } from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';

const workspaceRoot = path.resolve(__dirname, '..');
const envExample = readFileSync(path.join(workspaceRoot, '.env.example'), 'utf8');
const googleServices = JSON.parse(
  readFileSync(path.join(workspaceRoot, 'google-services.json'), 'utf8'),
) as {
  project_info?: { project_id?: string; storage_bucket?: string };
  client?: Array<{
    client_info?: { android_client_info?: { package_name?: string } };
  }>;
};

describe('Firebase configuration contract', () => {
  it('documents all required Expo Firebase env vars', () => {
    expect(envExample).toContain('EXPO_PUBLIC_FIREBASE_API_KEY=');
    expect(envExample).toContain('EXPO_PUBLIC_FIREBASE_PROJECT_ID=');
    expect(envExample).toContain('EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=');
    expect(envExample).toContain('EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=');
    expect(envExample).toContain('EXPO_PUBLIC_FIREBASE_APP_ID=');
  });

  it('documents at least one supported Firebase Admin credential source', () => {
    const supportsPath = envExample.includes('GOOGLE_APPLICATION_CREDENTIALS=');
    const supportsInlineJson = envExample.includes('FIREBASE_ADMIN_CREDENTIALS_JSON=');
    const supportsDiscreteFields =
      envExample.includes('FIREBASE_ADMIN_PROJECT_ID=') &&
      envExample.includes('FIREBASE_ADMIN_CLIENT_EMAIL=') &&
      envExample.includes('FIREBASE_ADMIN_PRIVATE_KEY=');

    expect(supportsPath || supportsInlineJson || supportsDiscreteFields).toBe(true);
  });

  it('matches the committed Android Firebase client config', () => {
    expect(googleServices.project_info?.project_id).toBe('silsilaapp-a1481');
    expect(googleServices.project_info?.storage_bucket).toBe('silsilaapp-a1481.firebasestorage.app');
    expect(googleServices.client?.[0]?.client_info?.android_client_info?.package_name).toBe('com.silsila');
  });
});
