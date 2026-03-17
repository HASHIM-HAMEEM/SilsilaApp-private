/**
 * Create Admin User Script
 *
 * Creates the admin@silsila.app user in Firebase Auth and sets their role
 * to 'admin' in Firestore. Also creates test users.
 *
 * Usage: npx tsx scripts/create-admin-user.ts
 */
import { getAdminAuth, getAdminFirestore } from '../server/firebase-admin';

const auth = getAdminAuth();
const db = getAdminFirestore();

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
  const userRef = db.collection('users').doc(uid);
  const existingSnap = await userRef.get();
  const existingData = existingSnap.data() ?? {};

  const userDoc = {
    role,
    fullName: displayName,
    email,
    ...(existingData.phone ? { phone: existingData.phone } : {}),
    ...(existingData.avatarUrl ? { avatarUrl: existingData.avatarUrl } : {}),
    createdAt: existingData.createdAt ?? now,
    updatedAt: now,
  };

  await userRef.set(userDoc);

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
