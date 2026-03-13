import {
  User,
  ProfileContent,
  PDFDocument,
  ProgramEvent,
  ContactDetails,
  AppointmentSlot,
  Booking,
  AppNotification,
} from '@/types';

export const SEED_USERS: User[] = [
  {
    id: 'admin-001',
    role: 'admin',
    fullName: 'Sheikh Dawood Qadiri',
    email: 'admin@silsila.app',
    phone: '+92 300 0000001',
    avatarUrl: undefined,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-001',
    role: 'user',
    fullName: 'Abdullah Ahmed',
    email: 'abdullah@example.com',
    phone: '+92 300 1234567',
    createdAt: '2024-06-01T00:00:00Z',
    updatedAt: '2024-06-01T00:00:00Z',
  },
  {
    id: 'user-002',
    role: 'user',
    fullName: 'Muhammad Usman',
    email: 'usman@example.com',
    phone: '+92 321 9876543',
    createdAt: '2024-07-15T00:00:00Z',
    updatedAt: '2024-07-15T00:00:00Z',
  },
];

export const SEED_PROFILE: ProfileContent = {
  id: 'profile-001',
  fullName: 'Sheikh Dawood Qadiri',
  title: 'Pir-e-Tariqat — Silsila Aliyya Qadiriyya Radawiyya Nuriyya',
  shortBio: 'Spiritual guide and scholar of the Qadiriyya Sufi order, carrying the blessed chain of the Ghawth al-Azam Shaykh Abd al-Qadir al-Jilani رضی اللہ عنہ.',
  longBio: `Sheikh Dawood Qadiri (دامت برکاتہم العالیہ) is the Pir-e-Tariqat of the Silsila Aliyya Qadiriyya Radawiyya Nuriyya. He carries the blessed spiritual chain (shajra) that traces back through the great masters of the Qadiriyya order to the Ghawth al-Azam, Shaykh Muhyi al-Din Abd al-Qadir al-Jilani رضی اللہ عنہ, and from him to the Prophet Muhammad ﷺ.

The Sheikh is a hafiz of the Holy Quran and a scholar of Islamic sciences. He has dedicated his life to the spiritual guidance (tarbiyah) of mureedeen, teaching the path of tasawwuf, and preserving the authentic Sunni Sufi tradition of the Ahl al-Sunnah wa al-Jama'ah.

He holds regular dars (lessons), halaqas (circles of remembrance), and accepts mureedeen into the silsila through the blessed bay'ah. His guidance is rooted in the Quran, Sunnah, and the teachings of the Awliya Allah.`,
  qualifications: [
    'Hafiz al-Quran al-Karim',
    'Alim of Islamic Sciences',
    'Pir-e-Tariqat — Silsila Aliyya Qadiriyya',
    'Authorized Khalifa of the Qadiriyya order',
    'Scholar of Ahl al-Sunnah wa al-Jama\'ah',
  ],
  services: [
    'Spiritual Guidance (Tarbiyah)',
    'Bay\'ah (Initiation into the Silsila)',
    'Dars-e-Quran & Hadith',
    'Halaqa-e-Zikr',
    'Individual Mulaqat (Consultation)',
    'Ruqyah & Spiritual Healing',
  ],
  imageUrl: undefined,
  socialLinks: [
    { platform: 'website', url: 'https://silsila.app', label: 'Website' },
  ],
  updatedAt: '2025-01-15T00:00:00Z',
};

export const SEED_PDFS: PDFDocument[] = [
  {
    id: 'pdf-001',
    title: 'شجرۂ طیّبہ — Shajra Tayyiba',
    description: 'The blessed spiritual lineage (silsila) of the Qadiriyya Radawiyya Nuriyya order — from the Prophet ﷺ to Sheikh Dawood Qadiri. Includes the full Arabic silsila, Darood Ghawthiyya, Panch Ganj Qadiri, and guidance for daily recitation.',
    fileUrl: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF1.pdf',
    fileSize: 2400000,
    updatedAt: '2025-02-01T00:00:00Z',
    order: 1,
  },
  {
    id: 'pdf-002',
    title: 'Silsila Guide — Mureed Handbook',
    description: 'A comprehensive guide for mureedeen covering the obligations of bay\'ah, daily awrad (litanies), adab (etiquette) with the Sheikh, and the path of spiritual purification (tazkiyah al-nafs).',
    fileUrl: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF1.pdf',
    fileSize: 1800000,
    updatedAt: '2025-03-01T00:00:00Z',
    order: 2,
  },
];

export const SEED_EVENTS: ProgramEvent[] = [
  {
    id: 'event-001',
    title: 'Halaqa-e-Zikr — Weekly Circle of Remembrance',
    description: 'Weekly halaqa of zikr and spiritual discourse. Open to all mureedeen and those seeking the path. The Sheikh will lead the zikr and deliver a brief bayan (discourse) on tasawwuf.',
    date: '2026-03-20',
    startTime: '20:00',
    endTime: '22:00',
    location: 'Khanqah Qadiriyya, Main Hall',
    speaker: 'Sheikh Dawood Qadiri',
    status: 'upcoming',
    category: 'workshop',
    createdAt: '2026-01-12T00:00:00Z',
    updatedAt: '2026-01-12T00:00:00Z',
  },
  {
    id: 'event-002',
    title: 'Dars-e-Quran — Tafsir Session',
    description: 'Monthly Tafsir session covering selected verses of the Holy Quran with spiritual commentary (tafsir sufi). All are welcome.',
    date: '2026-03-27',
    startTime: '10:00',
    endTime: '12:00',
    location: 'Khanqah Qadiriyya, Dars Hall',
    speaker: 'Sheikh Dawood Qadiri',
    status: 'upcoming',
    category: 'seminar',
    createdAt: '2026-01-15T00:00:00Z',
    updatedAt: '2026-01-15T00:00:00Z',
  },
  {
    id: 'event-003',
    title: 'Urs Sharif — Annual Commemoration',
    description: 'Annual Urs Sharif in honor of the Awliya Allah of the silsila. Program includes Quran recitation, Naat Sharif, Zikr, and Bayan. All mureedeen and devotees are invited.',
    date: '2026-04-07',
    startTime: '09:00',
    endTime: '17:00',
    location: 'Khanqah Qadiriyya',
    speaker: 'Sheikh Dawood Qadiri',
    status: 'upcoming',
    category: 'webinar',
    createdAt: '2026-01-20T00:00:00Z',
    updatedAt: '2026-01-20T00:00:00Z',
  },
  {
    id: 'event-004',
    title: 'Bay\'ah Ceremony — New Mureedeen',
    description: 'Formal bay\'ah ceremony for those who have been accepted into the silsila. Attendance by invitation only after prior Mulaqat with the Sheikh.',
    date: '2026-04-15',
    startTime: '11:00',
    endTime: '13:00',
    location: 'Khanqah Qadiriyya, Inner Hall',
    speaker: 'Sheikh Dawood Qadiri',
    status: 'upcoming',
    category: 'workshop',
    createdAt: '2026-02-02T00:00:00Z',
    updatedAt: '2026-02-02T00:00:00Z',
  },
];

export const SEED_CONTACT: ContactDetails = {
  id: 'contact-001',
  phone: '+92 300 0000001',
  email: 'contact@silsila.app',
  whatsapp: '+923000000001',
  address: 'Khanqah Qadiriyya, Lahore, Pakistan',
  mapUrl: 'https://maps.google.com/?q=Lahore+Pakistan',
  website: 'https://silsila.app',
  workingHours: [
    { days: 'Saturday – Thursday', hours: 'After Fajr – 10:00 AM' },
    { days: 'Friday', hours: 'After Jumu\'ah – by arrangement' },
  ],
  socialLinks: [
    { platform: 'website', url: 'https://silsila.app', label: 'Website' },
  ],
  updatedAt: '2025-06-01T00:00:00Z',
};

// Generate slots for the next 30 days (excluding Fridays and Sundays)
function generateSlots(): AppointmentSlot[] {
  const slots: AppointmentSlot[] = [];
  // Use UTC noon to ensure consistent date parsing across all timezones
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const d = now.getUTCDate();
  let slotId = 1;

  for (let i = 1; i <= 30; i++) {
    const date = new Date(Date.UTC(y, m, d + i, 12, 0, 0)); // noon UTC avoids DST edge cases
    const dateStr = date.toISOString().split('T')[0];
    // Parse the date string directly to get the correct weekday regardless of timezone
    const [dy, dm, dd] = dateStr.split('-').map(Number);
    // Use Date constructor with explicit year/month/day at noon local to get correct weekday
    const localDate = new Date(dy, dm - 1, dd, 12, 0, 0);
    const dayOfWeek = localDate.getDay(); // 0=Sun, 6=Sat — uses local timezone
    // Skip Saturday (6) and Sunday (0)
    if (dayOfWeek === 0 || dayOfWeek === 6) continue;
    const times = [
      { start: '08:00', end: '09:00' },
      { start: '09:30', end: '10:30' },
      { start: '16:00', end: '17:00' },
      { start: '20:30', end: '21:30' },
    ];

    for (const t of times) {
      slots.push({
        id: `slot-${String(slotId).padStart(3, '0')}`,
        date: dateStr,
        startTime: t.start,
        endTime: t.end,
        isAvailable: true,
        isBlocked: false,
        createdBy: 'admin-001',
        createdAt: '2026-01-01T00:00:00Z',
        updatedAt: '2026-01-01T00:00:00Z',
      });
      slotId++;
    }
  }
  return slots;
}

export const SEED_SLOTS: AppointmentSlot[] = generateSlots();

export const SEED_BOOKINGS: Booking[] = [
  {
    id: 'booking-001',
    userId: 'user-001',
    slotId: 'slot-001',
    fullName: 'Abdullah Ahmed',
    email: 'abdullah@example.com',
    phone: '+92 300 1234567',
    reason: 'I wish to seek the Sheikh\'s guidance on the path of tasawwuf and request bay\'ah into the silsila.',
    status: 'approved',
    createdAt: '2026-02-10T09:00:00Z',
    updatedAt: '2026-02-11T10:00:00Z',
  },
  {
    id: 'booking-002',
    userId: 'user-001',
    slotId: 'slot-005',
    fullName: 'Abdullah Ahmed',
    email: 'abdullah@example.com',
    phone: '+92 300 1234567',
    reason: 'Follow-up Mulaqat to discuss spiritual progress and receive further guidance on daily awrad.',
    status: 'pending',
    createdAt: '2026-03-02T11:00:00Z',
    updatedAt: '2026-03-02T11:00:00Z',
  },
  {
    id: 'booking-003',
    userId: 'user-002',
    slotId: 'slot-003',
    fullName: 'Muhammad Usman',
    email: 'usman@example.com',
    phone: '+92 321 9876543',
    reason: 'Seeking spiritual consultation regarding a personal matter and guidance on istikhara.',
    status: 'rejected',
    adminNote: 'This time slot was already taken. Please book another available slot.',
    createdAt: '2026-02-20T14:00:00Z',
    updatedAt: '2026-02-23T09:00:00Z',
  },
  {
    id: 'booking-004',
    userId: 'user-002',
    slotId: 'slot-010',
    fullName: 'Muhammad Usman',
    email: 'usman@example.com',
    phone: '+92 321 9876543',
    reason: 'Initial Mulaqat — wish to learn about the silsila and the path of the Qadiriyya order.',
    status: 'pending',
    createdAt: '2026-03-05T10:00:00Z',
    updatedAt: '2026-03-05T10:00:00Z',
  },
];

export const SEED_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-001',
    userId: 'user-001',
    title: 'Mulaqat Approved ✓',
    body: 'Your Mulaqat request has been approved. Please arrive 10 minutes early and perform wudu before the meeting. Assalamu Alaikum.',
    type: 'booking_approved',
    isRead: false,
    createdAt: '2026-02-11T10:00:00Z',
    relatedId: 'booking-001',
  },
  {
    id: 'notif-002',
    userId: 'user-001',
    title: 'Mulaqat Request Received',
    body: 'Your Mulaqat request has been received and is awaiting the Sheikh\'s approval. Jazak Allah Khayran.',
    type: 'booking_submitted',
    isRead: true,
    createdAt: '2026-03-02T11:00:00Z',
    relatedId: 'booking-002',
  },
  {
    id: 'notif-003',
    userId: 'user-001',
    title: 'New Halaqa Announced',
    body: 'A new Halaqa-e-Zikr has been added to the program calendar for March 20. All mureedeen are welcome.',
    type: 'program_update',
    isRead: true,
    createdAt: '2026-01-12T00:00:00Z',
    relatedId: 'event-001',
  },
  {
    id: 'notif-004',
    userId: 'user-001',
    title: 'Urs Sharif Reminder',
    body: 'The annual Urs Sharif is on April 5th. Please make arrangements to attend and share with other mureedeen. Barakallahu Feekum.',
    type: 'program_update',
    isRead: false,
    createdAt: '2026-03-10T08:00:00Z',
    relatedId: 'event-003',
  },
];
