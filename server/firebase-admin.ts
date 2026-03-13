/**
 * Firebase Admin SDK — server-side initialization.
 * Used for privileged Firestore writes and future push notification delivery.
 */
import admin from 'firebase-admin';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

let _app: admin.app.App | null = null;

export function getAdminApp(): admin.app.App {
  if (_app) return _app;

  if (admin.apps.length > 0) {
    _app = admin.apps[0]!;
    return _app;
  }

  try {
    const keyPath = join(__dirname, 'firebase-admin-key.json');
    const serviceAccount = JSON.parse(readFileSync(keyPath, 'utf-8'));

    _app = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: serviceAccount.project_id,
    });

    console.log('[Firebase Admin] Initialized for project:', serviceAccount.project_id);
  } catch (err) {
    console.error('[Firebase Admin] Failed to initialize:', err);
    throw err;
  }

  return _app!;
}

export function getAdminFirestore() {
  return getAdminApp().firestore();
}

export function getAdminAuth() {
  return getAdminApp().auth();
}
