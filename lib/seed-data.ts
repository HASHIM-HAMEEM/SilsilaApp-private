import type {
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
    fullName: 'Dr. Sarah Mitchell',
    email: 'admin@pureprofile.com',
    phone: '+1 (555) 000-0001',
    avatarUrl: undefined,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'user-001',
    role: 'user',
    fullName: 'James Carter',
    email: 'james@example.com',
    phone: '+1 (555) 123-4567',
    createdAt: '2024-06-01T00:00:00Z',
    updatedAt: '2024-06-01T00:00:00Z',
  },
  {
    id: 'user-002',
    role: 'user',
    fullName: 'Amelia Torres',
    email: 'amelia@example.com',
    phone: '+1 (555) 987-6543',
    createdAt: '2024-07-15T00:00:00Z',
    updatedAt: '2024-07-15T00:00:00Z',
  },
];

export const SEED_PROFILE: ProfileContent = {
  id: 'profile-001',
  fullName: 'Dr. Sarah Mitchell',
  title: 'Executive Coach & Leadership Consultant',
  shortBio: 'Helping leaders and organizations unlock their full potential through evidence-based coaching and strategic consulting.',
  longBio: `With over 15 years of experience working with Fortune 500 executives and emerging leaders, Dr. Sarah Mitchell brings a unique blend of academic rigor and real-world insight to every engagement.

Her approach is grounded in positive psychology, systems thinking, and deep listening. She has worked with clients across technology, finance, healthcare, and the nonprofit sector, helping them navigate complex transitions, build high-performing teams, and lead with clarity and purpose.

Dr. Mitchell holds a PhD in Organizational Psychology from Stanford University and is a certified Professional Certified Coach (PCC) through the International Coaching Federation.`,
  qualifications: [
    'PhD, Organizational Psychology — Stanford University',
    'Professional Certified Coach (PCC) — ICF',
    'Certified Executive Coach — Harvard Extension School',
    'Board Certified Coach (BCC)',
  ],
  services: [
    'Executive Coaching',
    'Leadership Development',
    'Team Effectiveness',
    'Organizational Strategy',
    'Career Transition Coaching',
    'Workshop Facilitation',
  ],
  imageUrl: undefined,
  socialLinks: [
    { platform: 'linkedin', url: 'https://linkedin.com/in/sarahmitchell', label: 'LinkedIn' },
    { platform: 'twitter', url: 'https://twitter.com/drsarahmitchell', label: 'Twitter' },
    { platform: 'website', url: 'https://sarahmitchell.com', label: 'Website' },
  ],
  updatedAt: '2025-01-15T00:00:00Z',
};

export const SEED_PDFS: PDFDocument[] = [
  {
    id: 'pdf-001',
    title: 'Leadership Foundations Guide',
    description: 'A comprehensive guide to building your leadership foundation — covering self-awareness, communication, and decision-making frameworks.',
    fileUrl: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF1.pdf',
    fileSize: 2400000,
    updatedAt: '2025-02-01T00:00:00Z',
    order: 1,
  },
  {
    id: 'pdf-002',
    title: 'Coaching Program Overview',
    description: 'An overview of the 12-week executive coaching program, including session structure, expected outcomes, and client testimonials.',
    fileUrl: 'https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF1.pdf',
    fileSize: 1800000,
    updatedAt: '2025-03-01T00:00:00Z',
    order: 2,
  },
];

export const SEED_EVENTS: ProgramEvent[] = [
  {
    id: 'event-001',
    title: 'Leadership in Uncertain Times',
    description: 'An interactive workshop exploring how leaders can maintain clarity, calm, and direction during periods of organizational change and uncertainty.',
    date: '2026-03-20',
    startTime: '10:00',
    endTime: '12:00',
    location: 'The Meridian Center, Room 3A',
    speaker: 'Dr. Sarah Mitchell',
    status: 'upcoming',
    category: 'workshop',
    createdAt: '2026-01-10T00:00:00Z',
    updatedAt: '2026-01-10T00:00:00Z',
  },
  {
    id: 'event-002',
    title: 'High-Performance Team Dynamics',
    description: 'A seminar on building and sustaining high-performance teams — covering trust, accountability, and psychological safety.',
    date: '2026-03-27',
    startTime: '14:00',
    endTime: '16:30',
    location: 'Online — Zoom',
    speaker: 'Dr. Sarah Mitchell',
    status: 'upcoming',
    category: 'seminar',
    createdAt: '2026-01-15T00:00:00Z',
    updatedAt: '2026-01-15T00:00:00Z',
  },
  {
    id: 'event-003',
    title: 'Coaching Fundamentals Webinar',
    description: 'Open to all — an introduction to coaching principles and how they apply to everyday leadership conversations.',
    date: '2026-04-05',
    startTime: '11:00',
    endTime: '12:00',
    location: 'Online — Google Meet',
    speaker: 'Dr. Sarah Mitchell',
    status: 'upcoming',
    category: 'webinar',
    createdAt: '2026-01-20T00:00:00Z',
    updatedAt: '2026-01-20T00:00:00Z',
  },
  {
    id: 'event-004',
    title: 'Strategic Vision Setting',
    description: 'A half-day workshop for senior leaders focused on crafting and communicating a compelling organizational vision.',
    date: '2026-04-15',
    startTime: '09:00',
    endTime: '13:00',
    location: 'The Meridian Center, Boardroom',
    speaker: 'Dr. Sarah Mitchell',
    status: 'upcoming',
    category: 'workshop',
    createdAt: '2026-02-01T00:00:00Z',
    updatedAt: '2026-02-01T00:00:00Z',
  },
];

export const SEED_CONTACT: ContactDetails = {
  id: 'contact-001',
  phone: '+1 (555) 234-5678',
  email: 'hello@sarahmitchell.com',
  whatsapp: '+15552345678',
  address: '123 Meridian Avenue, Suite 400, San Francisco, CA 94105',
  mapUrl: 'https://maps.google.com/?q=123+Meridian+Avenue+San+Francisco',
  website: 'https://sarahmitchell.com',
  workingHours: [
    { days: 'Monday – Friday', hours: '9:00 AM – 5:00 PM' },
    { days: 'Saturday', hours: 'By appointment only' },
  ],
  socialLinks: [
    { platform: 'linkedin', url: 'https://linkedin.com/in/sarahmitchell', label: 'LinkedIn' },
    { platform: 'twitter', url: 'https://twitter.com/drsarahmitchell', label: 'Twitter' },
    { platform: 'instagram', url: 'https://instagram.com/drsarahmitchell', label: 'Instagram' },
  ],
  updatedAt: '2025-06-01T00:00:00Z',
};

// Generate slots for the next 30 days (weekdays only)
function generateSlots(): AppointmentSlot[] {
  const slots: AppointmentSlot[] = [];
  const today = new Date();
  let slotId = 1;

  for (let i = 1; i <= 30; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) continue; // skip weekends

    const dateStr = date.toISOString().split('T')[0];
    const times = [
      { start: '09:00', end: '10:00' },
      { start: '10:30', end: '11:30' },
      { start: '14:00', end: '15:00' },
      { start: '15:30', end: '16:30' },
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
    fullName: 'James Carter',
    email: 'james@example.com',
    phone: '+1 (555) 123-4567',
    reason: 'I am looking for executive coaching support as I transition into a VP role.',
    status: 'approved',
    createdAt: '2026-02-10T09:00:00Z',
    updatedAt: '2026-02-11T10:00:00Z',
  },
  {
    id: 'booking-002',
    userId: 'user-001',
    slotId: 'slot-005',
    fullName: 'James Carter',
    email: 'james@example.com',
    phone: '+1 (555) 123-4567',
    reason: 'Follow-up session to review progress on leadership goals.',
    status: 'pending',
    createdAt: '2026-03-01T11:00:00Z',
    updatedAt: '2026-03-01T11:00:00Z',
  },
  {
    id: 'booking-003',
    userId: 'user-002',
    slotId: 'slot-003',
    fullName: 'Amelia Torres',
    email: 'amelia@example.com',
    phone: '+1 (555) 987-6543',
    reason: 'Career transition coaching — exploring a move from corporate to nonprofit sector.',
    status: 'rejected',
    adminNote: 'This slot was already filled. Please rebook for a later date.',
    createdAt: '2026-02-20T14:00:00Z',
    updatedAt: '2026-02-21T09:00:00Z',
  },
  {
    id: 'booking-004',
    userId: 'user-002',
    slotId: 'slot-010',
    fullName: 'Amelia Torres',
    email: 'amelia@example.com',
    phone: '+1 (555) 987-6543',
    reason: 'Initial consultation for team effectiveness program.',
    status: 'pending',
    createdAt: '2026-03-05T10:00:00Z',
    updatedAt: '2026-03-05T10:00:00Z',
  },
];

export const SEED_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-001',
    userId: 'user-001',
    title: 'Booking Approved',
    body: 'Your appointment on March 13 at 9:00 AM has been approved. We look forward to seeing you.',
    type: 'booking_approved',
    isRead: false,
    createdAt: '2026-02-11T10:00:00Z',
    relatedId: 'booking-001',
  },
  {
    id: 'notif-002',
    userId: 'user-001',
    title: 'Booking Request Received',
    body: 'Your appointment request for March 18 at 2:00 PM is awaiting approval.',
    type: 'booking_submitted',
    isRead: true,
    createdAt: '2026-03-01T11:00:00Z',
    relatedId: 'booking-002',
  },
  {
    id: 'notif-003',
    userId: 'user-001',
    title: 'New Workshop Added',
    body: 'A new workshop "Leadership in Uncertain Times" has been added to the program calendar.',
    type: 'program_update',
    isRead: true,
    createdAt: '2026-01-10T00:00:00Z',
    relatedId: 'event-001',
  },
];
