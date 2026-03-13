/**
 * Create Admin User Script
 *
 * Creates the admin@silsila.app user in Firebase Auth and sets their role
 * to 'admin' in Firestore. Also creates test users.
 *
 * Usage: npx tsx scripts/create-admin-user.ts
 */
import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const keyPath = join(__dirname, '../server/firebase-admin-key.json');
const serviceAccount = JSON.parse(readFileSync(keyPath, 'utf-8'));

const app = initializeApp({ credential: cert(serviceAccount) });
const auth = getAuth(app);
const db = getFirestore(app);

const now = new Date().toISOString();

const USERS = [
  {
    email: 'admin@silsila.app',
    password: 'Admin@123456',
    displayName: 'Sheikh Admin',
    role: 'admin',
  },
  {
    email: 'abdullah@example.com',
    password: 'User@123456',
    displayName: 'Abdullah Khan',
    role: 'user',
  },
  {
    email: 'usman@example.com',
    password: 'User@123456',
    displayName: 'Usman Ali',
    role: 'user',
  },
];

async function createOrUpdateUser(userData: (typeof USERS)[0]) {
  const { email, password, displayName, role } = userData;

  let uid: string;

  try {
    // Try to get existing user
    const existing = await auth.getUserByEmail(email);
    uid = existing.uid;
    // Update password and display name
    await auth.updateUser(uid, { password, displayName });
    console.log(`  ↻ Updated existing user: ${email} (uid: ${uid})`);
  } catch {
    // User doesn't exist, create them
    const created = await auth.createUser({ email, password, displayName });
    uid = created.uid;
    console.log(`  + Created new user: ${email} (uid: ${uid})`);
  }

  // Set custom claims for role
  await auth.setCustomUserClaims(uid, { role });

  // Write user document to Firestore
  await db.collection('users').doc(uid).set(
    {
      uid,
      email,
      displayName,
      role,
      createdAt: now,
      updatedAt: now,
    },
    { merge: true },
  );

  console.log(`  ✅ Role '${role}' set for ${email}`);
  return uid;
}

async function main() {
  console.log('👤 Creating/updating users...\n');

  for (const user of USERS) {
    await createOrUpdateUser(user);
    console.log('');
  }

  console.log('✨ All users created/updated successfully!');
  console.log('\nLogin credentials:');
  console.log('  Admin:   admin@silsila.app / Admin@123456');
  console.log('  User 1:  abdullah@example.com / User@123456');
  console.log('  User 2:  usman@example.com / User@123456');

  process.exit(0);
}

main().catch((err) => {
  console.error('❌ Failed:', err);
  process.exit(1);
});
