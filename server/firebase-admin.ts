/**
 * Firebase Admin SDK — server-side initialization.
 * Used for privileged Firestore writes and future push notification delivery.
 */
import admin from 'firebase-admin';
import { readFileSync } from 'fs';

let _app: admin.app.App | null = null;

type ServiceAccount = admin.ServiceAccount;

type ServiceAccountJson = admin.ServiceAccount & {
  project_id?: string;
  client_email?: string;
  private_key?: string;
};

function parseServiceAccountJson(value: string): ServiceAccount {
  const parsed = JSON.parse(value) as ServiceAccountJson;

  return {
    projectId: parsed.projectId ?? parsed.project_id,
    clientEmail: parsed.clientEmail ?? parsed.client_email,
    privateKey: (parsed.privateKey ?? parsed.private_key)?.replace(/\\n/g, '\n'),
  };
}

function resolveServiceAccount(): ServiceAccount {
  const inlineCredentials = process.env.FIREBASE_ADMIN_CREDENTIALS_JSON;
  if (inlineCredentials) {
    return parseServiceAccountJson(inlineCredentials);
  }

  const credentialPath =
    process.env.FIREBASE_ADMIN_CREDENTIALS_PATH ??
    process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (credentialPath) {
    return parseServiceAccountJson(readFileSync(credentialPath, 'utf-8'));
  }

  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID ?? process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (projectId && clientEmail && privateKey) {
    return {
      projectId,
      clientEmail,
      privateKey,
    };
  }

  throw new Error(
    'Firebase Admin credentials are missing. Set FIREBASE_ADMIN_CREDENTIALS_JSON, GOOGLE_APPLICATION_CREDENTIALS, or the FIREBASE_ADMIN_PROJECT_ID / FIREBASE_ADMIN_CLIENT_EMAIL / FIREBASE_ADMIN_PRIVATE_KEY trio.',
  );
}

export function getAdminApp(): admin.app.App {
  if (_app) return _app;

  if (admin.apps.length > 0) {
    _app = admin.apps[0]!;
    return _app;
  }

  try {
    const serviceAccount = resolveServiceAccount();

    _app = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      projectId: serviceAccount.projectId,
      storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ?? process.env.FIREBASE_STORAGE_BUCKET,
    });

    console.log('[Firebase Admin] Initialized for project:', serviceAccount.projectId);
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
