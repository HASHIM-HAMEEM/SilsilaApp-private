/**
 * Backfill Firestore user documents from Firebase Auth users.
 *
 * Usage:
 *   npx tsx scripts/sync-auth-users.ts
 */
import { getAdminAuth, getAdminFirestore } from '../server/firebase-admin';

const ADMIN_EMAIL = 'admin@silsila.app';

async function main() {
  const auth = getAdminAuth();
  const db = getAdminFirestore();

  const usersCollection = db.collection('users');
  const synced: string[] = [];
  let pageToken: string | undefined;

  do {
    const page = await auth.listUsers(1000, pageToken);
    pageToken = page.pageToken;

    for (const authUser of page.users) {
      const docRef = usersCollection.doc(authUser.uid);
      const existing = await docRef.get();
      const existingData = existing.data() ?? {};

      const email = authUser.email ?? String(existingData.email ?? '');
      const fullName =
        authUser.displayName ??
        String(existingData.fullName ?? existingData.displayName ?? email.split('@')[0] ?? 'User');
      const role =
        String(existingData.role ?? '').trim() ||
        (email.toLowerCase() === ADMIN_EMAIL ? 'admin' : 'user');

      await docRef.set(
        {
          role,
          fullName,
          email,
          ...(authUser.phoneNumber ? { phone: authUser.phoneNumber } : existingData.phone ? { phone: existingData.phone } : {}),
          ...(authUser.photoURL ? { avatarUrl: authUser.photoURL } : existingData.avatarUrl ? { avatarUrl: existingData.avatarUrl } : {}),
          createdAt: existingData.createdAt ?? new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        { merge: true },
      );

      synced.push(authUser.email ?? authUser.uid);
    }
  } while (pageToken);

  console.log(`Synced ${synced.length} auth users into Firestore.`);
}

main().catch((error) => {
  console.error('Failed to sync auth users:', error);
  process.exit(1);
});
