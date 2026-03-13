/**
 * Firestore service layer — typed collection helpers for all Silsila data models.
 * All reads use real-time onSnapshot listeners. All writes are atomic Firestore ops.
 */
import {
  collection,
  doc,
  getDoc,
  getDocs,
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
  await setDoc(doc(db, COLLECTIONS.USERS, uid), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateUser(uid: string, data: Partial<User>): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.USERS, uid), {
    ...data,
    updatedAt: serverTimestamp(),
  });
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
  const ref = await addDoc(collection(db, COLLECTIONS.BOOKINGS), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateBooking(bookingId: string, data: Partial<Booking>): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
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
  const ref = await addDoc(collection(db, COLLECTIONS.SLOTS), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateSlot(slotId: string, data: Partial<AppointmentSlot>): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.SLOTS, slotId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteSlot(slotId: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTIONS.SLOTS, slotId));
}

export function subscribeToSlots(callback: (slots: AppointmentSlot[]) => void): Unsubscribe {
  const q = query(collection(db, COLLECTIONS.SLOTS), orderBy('date', 'asc'));
  return onSnapshot(q, (snap) => {
    const slots = snap.docs.map(d =>
      normalizeTimestamps({ id: d.id, ...d.data() } as AppointmentSlot)
    );
    callback(slots);
  });
}

// ─── Events ───────────────────────────────────────────────────────────────────
export async function createEvent(data: Omit<ProgramEvent, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  const ref = await addDoc(collection(db, COLLECTIONS.EVENTS), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateEvent(eventId: string, data: Partial<ProgramEvent>): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.EVENTS, eventId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteEvent(eventId: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTIONS.EVENTS, eventId));
}

export function subscribeToEvents(callback: (events: ProgramEvent[]) => void): Unsubscribe {
  const q = query(collection(db, COLLECTIONS.EVENTS), orderBy('date', 'asc'));
  return onSnapshot(q, (snap) => {
    const events = snap.docs.map(d =>
      normalizeTimestamps({ id: d.id, ...d.data() } as ProgramEvent)
    );
    callback(events);
  });
}

// ─── Notifications ────────────────────────────────────────────────────────────
export async function createNotification(data: Omit<AppNotification, 'id' | 'createdAt'>): Promise<string> {
  const ref = await addDoc(collection(db, COLLECTIONS.NOTIFICATIONS), {
    ...data,
    createdAt: serverTimestamp(),
  });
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
  return normalizeTimestamps(snap.data() as ProfileContent);
}

export async function setProfile(data: ProfileContent): Promise<void> {
  await setDoc(doc(db, COLLECTIONS.PROFILE, 'profile'), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export function subscribeToProfile(callback: (profile: ProfileContent | null) => void): Unsubscribe {
  return onSnapshot(doc(db, COLLECTIONS.PROFILE, 'profile'), (snap) => {
    if (!snap.exists()) { callback(null); return; }
    callback(normalizeTimestamps(snap.data() as ProfileContent));
  });
}

export async function getContact(): Promise<ContactDetails | null> {
  const snap = await getDoc(doc(db, COLLECTIONS.CONTACT, 'contact'));
  if (!snap.exists()) return null;
  return normalizeTimestamps(snap.data() as ContactDetails);
}

export async function setContact(data: ContactDetails): Promise<void> {
  await setDoc(doc(db, COLLECTIONS.CONTACT, 'contact'), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export function subscribeToContact(callback: (contact: ContactDetails | null) => void): Unsubscribe {
  return onSnapshot(doc(db, COLLECTIONS.CONTACT, 'contact'), (snap) => {
    if (!snap.exists()) { callback(null); return; }
    callback(normalizeTimestamps(snap.data() as ContactDetails));
  });
}

export async function getPdfs(): Promise<PDFDocument[]> {
  const snap = await getDoc(doc(db, COLLECTIONS.PDFS, 'pdfs'));
  if (!snap.exists()) return [];
  return (snap.data().list ?? []) as PDFDocument[];
}

export async function setPdfs(pdfs: PDFDocument[]): Promise<void> {
  await setDoc(doc(db, COLLECTIONS.PDFS, 'pdfs'), {
    list: pdfs,
    updatedAt: serverTimestamp(),
  });
}

export function subscribeToPdfs(callback: (pdfs: PDFDocument[]) => void): Unsubscribe {
  return onSnapshot(doc(db, COLLECTIONS.PDFS, 'pdfs'), (snap) => {
    if (!snap.exists()) { callback([]); return; }
    callback((snap.data().list ?? []) as PDFDocument[]);
  });
}

// ─── Batch: send notification to all users ───────────────────────────────────
export async function getAllUserIds(): Promise<string[]> {
  const snap = await getDocs(query(collection(db, COLLECTIONS.USERS), where('role', '==', 'user')));
  return snap.docs.map(d => d.id);
}
