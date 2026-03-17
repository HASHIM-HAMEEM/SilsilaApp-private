/**
 * Firestore seed script for the current Silsila mobile schema.
 *
 * Usage:
 *   npx tsx scripts/seed-firestore.ts
 */
import { getAdminFirestore } from '../server/firebase-admin';
import {
  SEED_CONTACT,
  SEED_EVENTS,
  SEED_PDFS,
  SEED_PROFILE,
  SEED_SLOTS,
} from '../lib/seed-data';

const db = getAdminFirestore();

async function seed() {
  console.log('Seeding Firestore with the current app schema...');

  await db.collection('config').doc('profile').set(SEED_PROFILE);
  console.log('  profile -> config/profile');

  await db.collection('config').doc('contact').set(SEED_CONTACT);
  console.log('  contact -> config/contact');

  await db.collection('config').doc('pdfs').set({
    list: SEED_PDFS,
    updatedAt: new Date().toISOString(),
  });
  console.log('  pdfs -> config/pdfs');

  for (const event of SEED_EVENTS) {
    await db.collection('events').doc(event.id).set(event);
  }
  console.log(`  events -> ${SEED_EVENTS.length} documents`);

  for (const slot of SEED_SLOTS) {
    await db.collection('slots').doc(slot.id).set(slot);
  }
  console.log(`  slots -> ${SEED_SLOTS.length} documents`);

  console.log('Firestore seed complete.');
}

seed().catch((error) => {
  console.error('Firestore seed failed:', error);
  process.exit(1);
});
