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
  // Accurate data from SHAJRADAWOODISAHAB.pdf
  await db.collection('config').doc('profile').set({
    sheikhName: 'حضرت الشیخ عبدالرشید داؤدی',
    sheikhNameEn: 'Hazrat Ash-Shaikh Abdur Rashid Dawoodi',
    sheikhTitle: 'قادری رضوی برکاتی نورانی مدظلہ العالی',
    sheikhTitleEn: 'Qadri Razvi Barkati Noorani — Mada Zillahul Aali',
    silsilaName: 'سلسلہ عالیہ قادریہ برکاتیہ رضویہ نوریہ',
    silsilaNameEn: 'Silsila Aliya Qadiriyya Barakatiyya Razawiyya Nooriyya',
    bio: 'Hazrat Ash-Shaikh Abdur Rashid Dawoodi is the current Pir-e-Tariqat of the Silsila Aliya Qadiriyya Barakatiyya Razawiyya Nooriyya. The silsila traces an unbroken spiritual chain from the Holy Prophet ﷺ through Hazrat Ali ؓ, the Imams of the Ahl al-Bayt, Hazrat Ghawth al-Azam Sheikh Abdul Qadir Gilani ؓ, Aala Hazrat Imam Ahmad Raza Khan Barelwi ؓ, and through the Nooriyya branch to the present Sheikh.',
    photoUrl: '',
    phone: '9419493114',
    location: 'Khanqah Qadiriyya',
    khanqah: 'خوش آمد مسجد و مدرسہ و خانقاہ',
    updatedAt: now,
  }, { merge: true });
  console.log('✅ Profile seeded (config/profile)');

  // ── Contact (config/contact) ──────────────────────────────────────────────────
  await db.collection('config').doc('contact').set({
    phone: '9419493114',
    email: 'contact@silsila.app',
    address: 'Khanqah Qadiriyya',
    whatsapp: '9419493114',
    facebook: '',
    website: '',
    updatedAt: now,
  }, { merge: true });
  console.log('✅ Contact seeded (config/contact)');

  // ── PDFs (config/pdfs — field: list) ─────────────────────────────────────────
  // The Shajra PDF is the main document — URL to be updated once hosted
  const pdfs = [
    {
      id: 'pdf_shajra',
      title: 'شجرہ طیبہ',
      titleEn: 'Shajra Tayyiba',
      description: 'سلسلہ عالیہ قادریہ برکاتیہ رضویہ نوریہ — مکمل شجرہ، درود غوثیہ، پنج گنج قادری',
      descriptionEn: 'Complete Shajra Tayyiba of Silsila Aliya Qadiriyya Barakatiyya Razawiyya Nooriyya — includes Darood Ghawthiyya and Panch Ganj Qadiri',
      category: 'Shajra',
      url: '', // To be updated with hosted PDF URL
      fileSize: '2.1 MB',
      language: 'Urdu/Arabic',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'pdf_darood_ghawthiyya',
      title: 'درود غوثیہ',
      titleEn: 'Darood Ghawthiyya',
      description: 'اَللّٰھُمَّ صَلِّ عَلیٰ سَیِّدِنَا وَمَوْلَانَا مُحَمَّدٍ مَّعْدِنِ الْجُوْدِ وَالْکَرَمِ وَاٰلِہٖ وَبَارِکْ وَسَلِّمْ',
      descriptionEn: 'Darood Ghawthiyya — the blessed Darood of the Qadiri order',
      category: 'Awrad',
      url: '',
      fileSize: '0.5 MB',
      language: 'Arabic/Urdu',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'pdf_panch_ganj',
      title: 'پنج گنج قادری',
      titleEn: 'Panch Ganj Qadiri',
      description: 'پانچ نمازوں کے بعد پڑھے جانے والے اسماء الحسنیٰ — یا عزیز، یا کریم، یا جبار، یا ستار، یا غفار',
      descriptionEn: 'Five Names of Allah to be recited after each of the five daily prayers — the Five Treasures of the Qadiri path',
      category: 'Awrad',
      url: '',
      fileSize: '0.3 MB',
      language: 'Arabic/Urdu',
      createdAt: now,
      updatedAt: now,
    },
  ];

  await db.collection('config').doc('pdfs').set({ list: pdfs, updatedAt: now }, { merge: true });
  console.log('✅ PDFs seeded (config/pdfs)');

  // ── Events (events/{id}) ──────────────────────────────────────────────────────
  // Events based on Urs dates from the Shajra PDF
  const events = [
    {
      id: 'evt_urs_barkat',
      title: 'عرس شریف حضرت شاہ برکت اللہ ؓ',
      titleEn: 'Urs Sharif — Hazrat Shah Barkat Allah RA',
      description: '۹، ۱۰، ۱۱ رجب المرجب — سالانہ عرس مبارک',
      descriptionEn: '9, 10, 11 Rajab al-Murajjab — Annual Urs Mubarak',
      date: '2026-01-28', // Approximate — 9 Rajab 1447 AH
      startTime: '09:00',
      endTime: '21:00',
      location: 'Khanqah Qadiriyya',
      category: 'Urs',
      isPublic: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'evt_urs_muzaffar',
      title: 'عرس شریف مظفر کوبرلی شریف',
      titleEn: 'Urs Sharif — Muzaffar Kobrali Sharif',
      description: '۲۲، ۲۳، ۲۴، ۲۵ رجب المرجب — سالانہ عرس مبارک',
      descriptionEn: '22, 23, 24, 25 Rajab al-Murajjab — Annual Urs Mubarak',
      date: '2026-02-10', // Approximate — 22 Rajab 1447 AH
      startTime: '09:00',
      endTime: '21:00',
      location: 'Khanqah Qadiriyya',
      category: 'Urs',
      isPublic: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'evt_dars',
      title: 'ہفتہ وار درس',
      titleEn: 'Weekly Dars',
      description: 'ہفتہ وار درس و تدریس — فتوح الغیب اور دیگر کتب',
      descriptionEn: 'Weekly gathering for study of Futuh al-Ghayb and other texts',
      date: '2026-03-20',
      startTime: '18:00',
      endTime: '20:00',
      location: 'Khanqah Qadiriyya',
      category: 'Dars',
      isPublic: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'evt_milad',
      title: 'محفل میلاد النبی ﷺ',
      titleEn: 'Mehfil Milad un Nabi ﷺ',
      description: 'حضور نبی کریم ﷺ کی ولادت باسعادت کی خوشی میں محفل میلاد',
      descriptionEn: 'Celebration of the blessed birth of the Holy Prophet ﷺ',
      date: '2026-09-05',
      startTime: '08:00',
      endTime: '12:00',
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
  // Slots use startTime/endTime (30-min blocks) to match AppointmentSlot type
  const mkSlot = (id: string, date: string, start: string, end: string) => ({
    id, date, startTime: start, endTime: end, isAvailable: true, isBlocked: false, createdAt: now, updatedAt: now,
  });
  const slots = [
    mkSlot('slot_1',  '2026-03-25', '10:00', '10:30'),
    mkSlot('slot_2',  '2026-03-25', '11:00', '11:30'),
    mkSlot('slot_3',  '2026-03-26', '14:00', '14:30'),
    mkSlot('slot_4',  '2026-03-26', '15:00', '15:30'),
    mkSlot('slot_5',  '2026-03-28', '09:00', '09:30'),
    mkSlot('slot_6',  '2026-03-28', '10:00', '10:30'),
    mkSlot('slot_7',  '2026-04-01', '09:00', '09:30'),
    mkSlot('slot_8',  '2026-04-01', '10:00', '10:30'),
    mkSlot('slot_9',  '2026-04-01', '11:00', '11:30'),
    mkSlot('slot_10', '2026-04-05', '10:00', '10:30'),
    mkSlot('slot_11', '2026-04-05', '11:00', '11:30'),
    mkSlot('slot_12', '2026-04-08', '14:00', '14:30'),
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
