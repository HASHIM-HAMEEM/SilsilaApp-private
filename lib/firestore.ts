/**
 * Firestore service layer — typed collection helpers for all Silsila data models.
 * All reads use real-time onSnapshot listeners. All writes are atomic Firestore ops.
 */
import {
  collection,
  doc,
  getDoc,
  getDocs,
  runTransaction,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
  type FieldValue,
  type Unsubscribe,
  type DocumentData,
  type QueryConstraint,
} from 'firebase/firestore';
import { db } from './firebase';
import type {
  User,
  Booking,
  AppNotification,
  AppointmentSlot,
  ProfileContent,
  PDFDocument,
  ProgramEvent,
  ContactDetails,
} from '@/types';

// ─── Collection names ─────────────────────────────────────────────────────────
export const COLLECTIONS = {
  USERS: 'users',
  BOOKINGS: 'bookings',
  SLOTS: 'slots',
  EVENTS: 'events',
  NOTIFICATIONS: 'notifications',
  PROFILE: 'config', // single doc: config/profile
  CONTACT: 'config', // single doc: config/contact
  PDFS: 'config',    // single doc: config/pdfs
} as const;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && Object.getPrototypeOf(value) === Object.prototype;
}

function sanitizeForFirestore<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map(item => sanitizeForFirestore(item)) as T;
  }

  if (isPlainObject(value)) {
    const sanitizedEntries = Object.entries(value).flatMap(([key, item]) => {
      if (item === undefined) return [];
      return [[key, sanitizeForFirestore(item)]];
    });

    return Object.fromEntries(sanitizedEntries) as T;
  }

  return value;
}

function parseFileSize(value: unknown): number | undefined {
  if (typeof value === 'number') return value;
  if (typeof value !== 'string') return undefined;

  const normalized = value.trim().toUpperCase();
  const match = normalized.match(/^([\d.]+)\s*(B|KB|MB|GB)$/);
  if (!match) return undefined;

  const amount = Number(match[1]);
  const unit = match[2];
  const multiplier =
    unit === 'GB' ? 1024 * 1024 * 1024 :
    unit === 'MB' ? 1024 * 1024 :
    unit === 'KB' ? 1024 :
    1;

  return Number.isFinite(amount) ? Math.round(amount * multiplier) : undefined;
}

function mapLegacyCategory(rawCategory: unknown): { category: ProgramEvent['category']; categoryLabel?: string } {
  const label = typeof rawCategory === 'string' ? rawCategory.trim() : '';
  const normalized = label.toLowerCase();

  if (normalized === 'workshop' || normalized === 'seminar' || normalized === 'consultation' || normalized === 'webinar' || normalized === 'other') {
    return { category: normalized as ProgramEvent['category'] };
  }

  if (!label) {
    return { category: 'other' };
  }

  return { category: 'other', categoryLabel: label };
}

function splitLegacyTime(value: unknown): { startTime: string; endTime: string } {
  if (typeof value !== 'string' || !value.trim()) {
    return { startTime: '', endTime: '' };
  }

  const parts = value.split(/\s*[–-]\s*/).map(part => part.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return { startTime: parts[0] ?? '', endTime: parts[1] ?? '' };
  }

  return { startTime: value.trim(), endTime: '' };
}

function normalizeProfileData(data: DocumentData): ProfileContent {
  if ('fullName' in data && 'title' in data && 'shortBio' in data) {
    return {
      id: String(data.id ?? 'profile'),
      fullName: String(data.fullName ?? ''),
      title: String(data.title ?? ''),
      shortBio: String(data.shortBio ?? ''),
      longBio: String(data.longBio ?? ''),
      qualifications: Array.isArray(data.qualifications) ? data.qualifications.map(String) : [],
      services: Array.isArray(data.services) ? data.services.map(String) : [],
      imageUrl: typeof data.imageUrl === 'string' && data.imageUrl ? data.imageUrl : undefined,
      socialLinks: Array.isArray(data.socialLinks) ? data.socialLinks : [],
      updatedAt: String(data.updatedAt ?? new Date(0).toISOString()),
    };
  }

  const bio = String(data.bio ?? '');
  const shortBio = bio ? bio.split('. ').slice(0, 2).join('. ').trim() : '';
  const qualifications = [
    typeof data.sheikhTitleEn === 'string' ? data.sheikhTitleEn : null,
    typeof data.silsilaNameEn === 'string' ? data.silsilaNameEn : null,
    typeof data.established === 'string' ? `Established ${data.established}` : null,
  ].filter((value): value is string => Boolean(value));

  const services = [
    'Mulaqat and spiritual guidance',
    'Program events and dars',
    'Access to shajra and awrad documents',
  ];

  return {
    id: String(data.id ?? 'profile'),
    fullName: String(data.sheikhNameEn ?? data.sheikhName ?? 'Silsila'),
    title: String(data.sheikhTitleEn ?? data.silsilaNameEn ?? ''),
    shortBio,
    longBio: bio,
    qualifications,
    services,
    imageUrl: typeof data.photoUrl === 'string' && data.photoUrl ? data.photoUrl : undefined,
    socialLinks: [],
    updatedAt: String(data.updatedAt ?? new Date(0).toISOString()),
  };
}

function normalizeContactData(data: DocumentData): ContactDetails {
  if ('workingHours' in data || 'socialLinks' in data || 'mapUrl' in data) {
    return {
      id: String(data.id ?? 'contact'),
      phone: String(data.phone ?? ''),
      email: String(data.email ?? ''),
      whatsapp: typeof data.whatsapp === 'string' && data.whatsapp ? data.whatsapp : undefined,
      address: String(data.address ?? ''),
      mapUrl: typeof data.mapUrl === 'string' && data.mapUrl ? data.mapUrl : undefined,
      website: typeof data.website === 'string' && data.website ? data.website : undefined,
      workingHours: Array.isArray(data.workingHours) ? data.workingHours : [],
      socialLinks: Array.isArray(data.socialLinks) ? data.socialLinks : [],
      updatedAt: String(data.updatedAt ?? new Date(0).toISOString()),
    };
  }

  const socialLinks: ContactDetails['socialLinks'] = [];
  if (typeof data.website === 'string' && data.website) {
    socialLinks.push({ platform: 'website', url: data.website, label: 'Website' });
  }
  if (typeof data.facebook === 'string' && data.facebook) {
    socialLinks.push({ platform: 'facebook', url: data.facebook, label: 'Facebook' });
  }

  const address = String(data.address ?? '');
  const mapUrl =
    typeof data.mapUrl === 'string' && data.mapUrl
      ? data.mapUrl
      : address
        ? `https://maps.google.com/?q=${encodeURIComponent(address)}`
        : undefined;

  return {
    id: String(data.id ?? 'contact'),
    phone: String(data.phone ?? ''),
    email: String(data.email ?? ''),
    whatsapp: typeof data.whatsapp === 'string' && data.whatsapp ? data.whatsapp : undefined,
    address,
    mapUrl,
    website: typeof data.website === 'string' && data.website ? data.website : undefined,
    workingHours: [],
    socialLinks,
    updatedAt: String(data.updatedAt ?? new Date(0).toISOString()),
  };
}

function normalizePdfData(data: DocumentData, index: number): PDFDocument {
  return {
    id: String(data.id ?? `pdf-${index + 1}`),
    title: String(data.title ?? data.titleEn ?? `Document ${index + 1}`),
    description: String(data.description ?? data.descriptionEn ?? ''),
    fileUrl: String(data.fileUrl ?? data.url ?? ''),
    storagePath: typeof data.storagePath === 'string' && data.storagePath ? data.storagePath : undefined,
    fileSize: parseFileSize(data.fileSize),
    updatedAt: String(data.updatedAt ?? data.createdAt ?? new Date(0).toISOString()),
    order: index + 1,
  };
}

function normalizeEventData(data: DocumentData, id: string): ProgramEvent {
  const { category, categoryLabel } = mapLegacyCategory(data.category);
  const { startTime, endTime } =
    typeof data.startTime === 'string'
      ? { startTime: data.startTime, endTime: typeof data.endTime === 'string' ? data.endTime : '' }
      : splitLegacyTime(data.time);

  const status =
    data.status === 'upcoming' || data.status === 'ongoing' || data.status === 'completed' || data.status === 'cancelled'
      ? data.status
      : (typeof data.date === 'string' && data.date >= new Date().toISOString().slice(0, 10) ? 'upcoming' : 'completed');

  return {
    id,
    title: String(data.title ?? ''),
    description: String(data.description ?? ''),
    date: String(data.date ?? ''),
    startTime,
    endTime,
    location: String(data.location ?? ''),
    speaker: typeof data.speaker === 'string' && data.speaker ? data.speaker : undefined,
    status,
    category,
    categoryLabel,
    imageUrl: typeof data.imageUrl === 'string' && data.imageUrl ? data.imageUrl : undefined,
    createdAt: String(data.createdAt ?? new Date(0).toISOString()),
    updatedAt: String(data.updatedAt ?? data.createdAt ?? new Date(0).toISOString()),
  };
}

function normalizeSlotData(data: DocumentData, id: string): AppointmentSlot {
  const { startTime, endTime } =
    typeof data.startTime === 'string'
      ? { startTime: data.startTime, endTime: typeof data.endTime === 'string' ? data.endTime : '' }
      : splitLegacyTime(data.time);

  return {
    id,
    date: String(data.date ?? ''),
    startTime,
    endTime,
    isAvailable: data.isAvailable !== false,
    isBlocked: Boolean(data.isBlocked),
    createdBy: String(data.createdBy ?? 'system'),
    createdAt: String(data.createdAt ?? new Date(0).toISOString()),
    updatedAt: String(data.updatedAt ?? data.createdAt ?? new Date(0).toISOString()),
  };
}

// ─── Helper: convert Firestore Timestamps to ISO strings ─────────────────────
function normalizeTimestamps<T extends DocumentData>(data: T): T {
  const result: DocumentData = {};
  for (const [key, value] of Object.entries(data)) {
    if (value instanceof Timestamp) {
      result[key] = value.toDate().toISOString();
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      result[key] = normalizeTimestamps(value as DocumentData);
    } else {
      result[key] = value;
    }
  }
  return result as T;
}

// ─── Users ────────────────────────────────────────────────────────────────────
export async function getUser(uid: string): Promise<User | null> {
  const snap = await getDoc(doc(db, COLLECTIONS.USERS, uid));
  if (!snap.exists()) return null;
  return normalizeTimestamps({ id: snap.id, ...snap.data() } as User);
}

export async function createUser(uid: string, data: Omit<User, 'id'>): Promise<void> {
  await setDoc(doc(db, COLLECTIONS.USERS, uid), sanitizeForFirestore({
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }));
}

export async function setUser(uid: string, data: Omit<User, 'id'>): Promise<void> {
  await setDoc(doc(db, COLLECTIONS.USERS, uid), sanitizeForFirestore({
    ...data,
    updatedAt: serverTimestamp(),
  }));
}

export async function updateUser(uid: string, data: Partial<User>): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.USERS, uid), sanitizeForFirestore({
    ...data,
    updatedAt: serverTimestamp(),
  }));
}

export function subscribeToUser(uid: string, callback: (user: User | null) => void): Unsubscribe {
  return onSnapshot(doc(db, COLLECTIONS.USERS, uid), (snap) => {
    if (!snap.exists()) {
      callback(null);
      return;
    }
    callback(normalizeTimestamps({ id: snap.id, ...snap.data() } as User));
  });
}

// ─── Bookings ─────────────────────────────────────────────────────────────────
export async function createBooking(data: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  const bookingRef = doc(collection(db, COLLECTIONS.BOOKINGS));
  const slotRef = doc(db, COLLECTIONS.SLOTS, data.slotId);

  await runTransaction(db, async (transaction) => {
    const slotSnap = await transaction.get(slotRef);

    if (!slotSnap.exists()) {
      throw new Error('Selected slot no longer exists.');
    }

    const slot = slotSnap.data() as AppointmentSlot;
    if (!slot.isAvailable || slot.isBlocked) {
      throw new Error('This time slot is no longer available.');
    }

    transaction.set(bookingRef, sanitizeForFirestore({
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }));
    transaction.update(slotRef, sanitizeForFirestore({
      isAvailable: false,
      updatedAt: serverTimestamp() as FieldValue,
    }));
  });

  return bookingRef.id;
}

export async function updateBooking(bookingId: string, data: Partial<Booking>): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId), sanitizeForFirestore({
    ...data,
    updatedAt: serverTimestamp(),
  }));
}

export function subscribeToBookings(
  callback: (bookings: Booking[]) => void,
  userId?: string, // if provided, filter by user; otherwise get all (admin)
): Unsubscribe {
  const constraints: QueryConstraint[] = [orderBy('createdAt', 'desc')];
  if (userId) {
    constraints.unshift(where('userId', '==', userId));
  }
  const q = query(collection(db, COLLECTIONS.BOOKINGS), ...constraints);
  return onSnapshot(q, (snap) => {
    const bookings = snap.docs.map(d =>
      normalizeTimestamps({ id: d.id, ...d.data() } as Booking)
    );
    callback(bookings);
  });
}

export async function getBooking(bookingId: string): Promise<Booking | null> {
  const snap = await getDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId));
  if (!snap.exists()) return null;
  return normalizeTimestamps({ id: snap.id, ...snap.data() } as Booking);
}

// ─── Slots ────────────────────────────────────────────────────────────────────
export async function createSlot(data: Omit<AppointmentSlot, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  const ref = await addDoc(collection(db, COLLECTIONS.SLOTS), sanitizeForFirestore({
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }));
  return ref.id;
}

export async function updateSlot(slotId: string, data: Partial<AppointmentSlot>): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.SLOTS, slotId), sanitizeForFirestore({
    ...data,
    updatedAt: serverTimestamp(),
  }));
}

export async function deleteSlot(slotId: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTIONS.SLOTS, slotId));
}

export function subscribeToSlots(callback: (slots: AppointmentSlot[]) => void): Unsubscribe {
  const q = query(collection(db, COLLECTIONS.SLOTS), orderBy('date', 'asc'));
  return onSnapshot(q, (snap) => {
    const slots = snap.docs.map(d => normalizeSlotData(normalizeTimestamps(d.data()), d.id));
    callback(slots);
  });
}

// ─── Events ───────────────────────────────────────────────────────────────────
export async function createEvent(data: Omit<ProgramEvent, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  const ref = await addDoc(collection(db, COLLECTIONS.EVENTS), sanitizeForFirestore({
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  }));
  return ref.id;
}

export async function updateEvent(eventId: string, data: Partial<ProgramEvent>): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.EVENTS, eventId), sanitizeForFirestore({
    ...data,
    updatedAt: serverTimestamp(),
  }));
}

export async function deleteEvent(eventId: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTIONS.EVENTS, eventId));
}

export function subscribeToEvents(callback: (events: ProgramEvent[]) => void): Unsubscribe {
  const q = query(collection(db, COLLECTIONS.EVENTS), orderBy('date', 'asc'));
  return onSnapshot(q, (snap) => {
    const events = snap.docs.map(d => normalizeEventData(normalizeTimestamps(d.data()), d.id));
    callback(events);
  });
}

// ─── Notifications ────────────────────────────────────────────────────────────
export async function createNotification(data: Omit<AppNotification, 'id' | 'createdAt'>): Promise<string> {
  const ref = await addDoc(collection(db, COLLECTIONS.NOTIFICATIONS), sanitizeForFirestore({
    ...data,
    createdAt: serverTimestamp(),
  }));
  return ref.id;
}

export async function markNotificationRead(notifId: string): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.NOTIFICATIONS, notifId), { isRead: true });
}

export function subscribeToNotifications(
  userId: string,
  callback: (notifications: AppNotification[]) => void,
): Unsubscribe {
  const q = query(
    collection(db, COLLECTIONS.NOTIFICATIONS),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
  );
  return onSnapshot(q, (snap) => {
    const notifs = snap.docs.map(d =>
      normalizeTimestamps({ id: d.id, ...d.data() } as AppNotification)
    );
    callback(notifs);
  });
}

// ─── Config (Profile, Contact, PDFs) ─────────────────────────────────────────
export async function getProfile(): Promise<ProfileContent | null> {
  const snap = await getDoc(doc(db, COLLECTIONS.PROFILE, 'profile'));
  if (!snap.exists()) return null;
  return normalizeProfileData(normalizeTimestamps(snap.data()));
}

export async function setProfile(data: ProfileContent): Promise<void> {
  await setDoc(doc(db, COLLECTIONS.PROFILE, 'profile'), sanitizeForFirestore({
    ...data,
    updatedAt: serverTimestamp(),
  }));
}

export function subscribeToProfile(callback: (profile: ProfileContent | null) => void): Unsubscribe {
  return onSnapshot(doc(db, COLLECTIONS.PROFILE, 'profile'), (snap) => {
    if (!snap.exists()) { callback(null); return; }
    callback(normalizeProfileData(normalizeTimestamps(snap.data())));
  });
}

export async function getContact(): Promise<ContactDetails | null> {
  const snap = await getDoc(doc(db, COLLECTIONS.CONTACT, 'contact'));
  if (!snap.exists()) return null;
  return normalizeContactData(normalizeTimestamps(snap.data()));
}

export async function setContact(data: ContactDetails): Promise<void> {
  await setDoc(doc(db, COLLECTIONS.CONTACT, 'contact'), sanitizeForFirestore({
    ...data,
    updatedAt: serverTimestamp(),
  }));
}

export function subscribeToContact(callback: (contact: ContactDetails | null) => void): Unsubscribe {
  return onSnapshot(doc(db, COLLECTIONS.CONTACT, 'contact'), (snap) => {
    if (!snap.exists()) { callback(null); return; }
    callback(normalizeContactData(normalizeTimestamps(snap.data())));
  });
}

export async function getPdfs(): Promise<PDFDocument[]> {
  const snap = await getDoc(doc(db, COLLECTIONS.PDFS, 'pdfs'));
  if (!snap.exists()) return [];
  return (snap.data().list ?? []).map((item: DocumentData, index: number) =>
    normalizePdfData(normalizeTimestamps(item), index)
  );
}

export async function setPdfs(pdfs: PDFDocument[]): Promise<void> {
  await setDoc(doc(db, COLLECTIONS.PDFS, 'pdfs'), sanitizeForFirestore({
    list: pdfs,
    updatedAt: serverTimestamp(),
  }));
}

export function subscribeToPdfs(callback: (pdfs: PDFDocument[]) => void): Unsubscribe {
  return onSnapshot(doc(db, COLLECTIONS.PDFS, 'pdfs'), (snap) => {
    if (!snap.exists()) { callback([]); return; }
    callback((snap.data().list ?? []).map((item: DocumentData, index: number) =>
      normalizePdfData(normalizeTimestamps(item), index)
    ));
  });
}

// ─── Batch: send notification to all users ───────────────────────────────────
export async function getAllUserIds(): Promise<string[]> {
  const snap = await getDocs(query(collection(db, COLLECTIONS.USERS), where('role', '==', 'user')));
  return snap.docs.map(d => d.id);
}
