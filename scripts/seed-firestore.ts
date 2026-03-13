/**
 * Firestore Seed Script
 *
 * Run once to populate Firestore with initial data for the Silsila app.
 * Usage: npx tsx scripts/seed-firestore.ts
 *
 * Safe to re-run — uses setDoc with merge so existing data is not overwritten.
 *
 * Collection structure matches lib/firestore.ts:
 *   config/profile  — Sheikh profile
 *   config/contact  — Contact details
 *   config/pdfs     — PDF library (field: list)
 *   events/{id}     — Program events
 *   slots/{id}      — Booking slots
 */
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const keyPath = join(__dirname, '../server/firebase-admin-key.json');
const serviceAccount = JSON.parse(readFileSync(keyPath, 'utf-8'));

const app = initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore(app);

const now = new Date().toISOString();

async function seed() {
  console.log('🌱 Seeding Firestore...\n');

  // ── Profile (config/profile) ─────────────────────────────────────────────────
  await db.collection('config').doc('profile').set({
    sheikhName: 'Hazrat Sheikh Abdul Qadir Gilani ؓ',
    sheikhTitle: 'Ghawth al-Azam',
    bio: 'The Qadiri Silsila traces its spiritual lineage through Hazrat Ghawth al-Azam Shaykh Abdul Qadir Gilani (RA), the revered 12th-century Sufi saint of Baghdad. The silsila represents an unbroken chain of spiritual transmission from the Holy Prophet ﷺ through the Companions and the Awliya.',
    photoUrl: '',
    location: 'Baghdad, Iraq',
    established: '1166 CE',
    updatedAt: now,
  }, { merge: true });
  console.log('✅ Profile seeded (config/profile)');

  // ── Contact (config/contact) ──────────────────────────────────────────────────
  await db.collection('config').doc('contact').set({
    phone: '+92 300 0000000',
    email: 'contact@silsila.app',
    address: 'Khanqah Qadiriyya, Pakistan',
    whatsapp: '+92 300 0000000',
    facebook: 'https://facebook.com/silsilaapp',
    website: 'https://silsila.app',
    updatedAt: now,
  }, { merge: true });
  console.log('✅ Contact seeded (config/contact)');

  // ── PDFs (config/pdfs — field: list) ─────────────────────────────────────────
  const pdfs = [
    {
      id: 'pdf_1',
      title: 'Qasida Ghausia',
      description: 'The famous qasida of Hazrat Ghawth al-Azam',
      category: 'Wazaif',
      url: 'https://www.africau.edu/images/general/sample.pdf',
      fileSize: '1.2 MB',
      language: 'Arabic/Urdu',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'pdf_2',
      title: 'Panch Ganj',
      description: 'Five treasures — essential daily awrad of the Qadiri order',
      category: 'Awrad',
      url: 'https://www.africau.edu/images/general/sample.pdf',
      fileSize: '0.8 MB',
      language: 'Arabic/Urdu',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'pdf_3',
      title: 'Futuh al-Ghayb',
      description: 'Revelations of the Unseen — discourses of Ghawth al-Azam',
      category: 'Kitab',
      url: 'https://www.africau.edu/images/general/sample.pdf',
      fileSize: '3.4 MB',
      language: 'Arabic',
      createdAt: now,
      updatedAt: now,
    },
  ];

  await db.collection('config').doc('pdfs').set({ list: pdfs, updatedAt: now }, { merge: true });
  console.log('✅ PDFs seeded (config/pdfs)');

  // ── Events (events/{id}) ──────────────────────────────────────────────────────
  const events = [
    {
      id: 'evt_1',
      title: 'Urs Mubarak — Ghawth al-Azam',
      description: 'Annual Urs of Hazrat Ghawth al-Azam Shaykh Abdul Qadir Gilani (RA)',
      date: '2026-04-15',
      time: '09:00',
      location: 'Khanqah Qadiriyya',
      category: 'Urs',
      isPublic: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'evt_2',
      title: 'Weekly Dars — Futuh al-Ghayb',
      description: 'Weekly gathering for study of Futuh al-Ghayb',
      date: '2026-03-20',
      time: '18:00',
      location: 'Khanqah Qadiriyya',
      category: 'Dars',
      isPublic: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'evt_3',
      title: 'Milad un Nabi ﷺ',
      description: 'Celebration of the birth of the Holy Prophet ﷺ',
      date: '2026-09-05',
      time: '08:00',
      location: 'Khanqah Qadiriyya',
      category: 'Milad',
      isPublic: true,
      createdAt: now,
      updatedAt: now,
    },
  ];

  for (const event of events) {
    await db.collection('events').doc(event.id).set(event, { merge: true });
  }
  console.log('✅ Events seeded (events collection)');

  // ── Slots (slots/{id}) ────────────────────────────────────────────────────────
  const slots = [
    { id: 'slot_1', date: '2026-03-25', time: '10:00', duration: 30, isAvailable: true, isBlocked: false, createdAt: now, updatedAt: now },
    { id: 'slot_2', date: '2026-03-25', time: '11:00', duration: 30, isAvailable: true, isBlocked: false, createdAt: now, updatedAt: now },
    { id: 'slot_3', date: '2026-03-26', time: '14:00', duration: 30, isAvailable: true, isBlocked: false, createdAt: now, updatedAt: now },
    { id: 'slot_4', date: '2026-03-26', time: '15:00', duration: 30, isAvailable: true, isBlocked: false, createdAt: now, updatedAt: now },
    { id: 'slot_5', date: '2026-03-28', time: '09:00', duration: 30, isAvailable: true, isBlocked: false, createdAt: now, updatedAt: now },
    { id: 'slot_6', date: '2026-03-28', time: '10:00', duration: 30, isAvailable: true, isBlocked: false, createdAt: now, updatedAt: now },
    { id: 'slot_7', date: '2026-04-01', time: '09:00', duration: 30, isAvailable: true, isBlocked: false, createdAt: now, updatedAt: now },
    { id: 'slot_8', date: '2026-04-01', time: '10:00', duration: 30, isAvailable: true, isBlocked: false, createdAt: now, updatedAt: now },
    { id: 'slot_9', date: '2026-04-01', time: '11:00', duration: 30, isAvailable: true, isBlocked: false, createdAt: now, updatedAt: now },
  ];

  for (const slot of slots) {
    await db.collection('slots').doc(slot.id).set(slot, { merge: true });
  }
  console.log('✅ Slots seeded (slots collection)');

  console.log('\n✨ Firestore seeding complete!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
