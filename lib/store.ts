/**
 * Silsila App Store — Firebase-backed
 *
 * useAuthStore  → Firebase Authentication (email/password + Google)
 * useAppDataStore → Firestore real-time listeners
 *
 * The hook API is intentionally kept identical to the previous mock store
 * so all screens work without changes.
 */
import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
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
import {
  signInWithEmail,
  signUpWithEmail,
  signOut as fbSignOut,
  onAuthStateChange,
  saveUserProfile,
} from './firebase-auth';
import * as FS from './firestore';
import { SEED_PROFILE, SEED_PDFS, SEED_EVENTS, SEED_CONTACT } from './seed-data';

const ONBOARDING_STORAGE_KEY = 'silsila.onboarding_seen';
const LEGACY_ONBOARDING_STORAGE_KEY = 'pp_onboarded';

let authStateUnsubscribe: (() => void) | null = null;
let userDocUnsubscribe: (() => void) | null = null;

function stopUserSubscription() {
  userDocUnsubscribe?.();
  userDocUnsubscribe = null;
}

// ─── Auth Store ───────────────────────────────────────────────────────────────

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  hasSeenOnboarding: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (data: { fullName: string; email: string; phone: string; password: string }) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  updateCurrentUser: (data: { fullName: string; phone?: string }) => Promise<{ success: boolean; error?: string }>;
  setHasSeenOnboarding: () => Promise<void>;
  loadSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  hasSeenOnboarding: false,

  loadSession: async () => {
    // Check onboarding flag from AsyncStorage
    try {
      const [onboarded, legacyOnboarded] = await Promise.all([
        AsyncStorage.getItem(ONBOARDING_STORAGE_KEY),
        AsyncStorage.getItem(LEGACY_ONBOARDING_STORAGE_KEY),
      ]);
      const hasSeenOnboarding = onboarded === 'true' || legacyOnboarded === 'true';

      if (hasSeenOnboarding) {
        if (legacyOnboarded === 'true' && onboarded !== 'true') {
          await AsyncStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
        }
        set({ hasSeenOnboarding: true });
      }
    } catch { /* ignore */ }

    if (authStateUnsubscribe) {
      return;
    }

    // Subscribe to Firebase auth state — this handles session persistence automatically
    authStateUnsubscribe = onAuthStateChange((user, loading) => {
      stopUserSubscription();

      if (!user) {
        set({ user: null, isLoading: loading, isAuthenticated: false });
        return;
      }

      set({ user, isLoading: loading, isAuthenticated: true });
      userDocUnsubscribe = FS.subscribeToUser(user.id, (freshUser) => {
        if (freshUser) {
          set({ user: freshUser, isAuthenticated: true });
        }
      });
    });
  },

  signIn: async (email, password) => {
    const result = await signInWithEmail(email, password);
    if (result.success && result.user) {
      set({ user: result.user, isAuthenticated: true });
    }
    return { success: result.success, error: result.error };
  },

  signUp: async (data) => {
    const result = await signUpWithEmail(data);
    if (result.success && result.user) {
      set({ user: result.user, isAuthenticated: true });
    }
    return { success: result.success, error: result.error };
  },

  signOut: async () => {
    await fbSignOut();
    stopUserSubscription();
    set({ user: null, isAuthenticated: false });
  },

  updateCurrentUser: async (data) => {
    const currentUser = get().user;
    if (!currentUser) {
      return { success: false, error: 'No authenticated user found.' };
    }

    const nextUser: User = {
      ...currentUser,
      fullName: data.fullName.trim(),
      phone: data.phone?.trim() || undefined,
      updatedAt: new Date().toISOString(),
    };

    try {
      const savedUser = await saveUserProfile(nextUser);
      set({ user: savedUser, isAuthenticated: true });
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to update your profile.',
      };
    }
  },

  setHasSeenOnboarding: async () => {
    await AsyncStorage.multiSet([
      [ONBOARDING_STORAGE_KEY, 'true'],
      [LEGACY_ONBOARDING_STORAGE_KEY, 'true'],
    ]);
    set({ hasSeenOnboarding: true });
  },
}));

// ─── App Data Store ───────────────────────────────────────────────────────────

interface AppDataState {
  profile: ProfileContent;
  pdfs: PDFDocument[];
  events: ProgramEvent[];
  contact: ContactDetails;
  slots: AppointmentSlot[];
  bookings: Booking[];
  notifications: AppNotification[];
  _unsubscribers: (() => void)[];
  // Lifecycle
  initListeners: (userId?: string | null, isAdmin?: boolean) => void;
  destroyListeners: () => void;
  // Queries
  getBookingsForUser: (userId: string) => Booking[];
  getSlotById: (slotId: string) => AppointmentSlot | undefined;
  getAvailableSlotsForDate: (date: string) => AppointmentSlot[];
  getUnreadCount: (userId: string) => number;
  // User actions
  createBooking: (data: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Booking>;
  cancelBooking: (bookingId: string, canceledBy: 'user' | 'admin', note?: string) => Promise<void>;
  markNotificationRead: (notifId: string) => Promise<void>;
  // Admin actions
  approveBooking: (bookingId: string) => Promise<void>;
  rejectBooking: (bookingId: string, note: string) => Promise<void>;
  updateProfile: (data: Partial<ProfileContent>) => Promise<void>;
  updateContact: (data: Partial<ContactDetails>) => Promise<void>;
  updatePdf: (pdfId: string, data: Partial<PDFDocument>) => Promise<void>;
  savePdfs: (items: PDFDocument[]) => Promise<void>;
  sendNotification: (data: { title: string; body: string; type: AppNotification['type'] }) => Promise<void>;
  sendNotificationToUser: (userId: string, data: { title: string; body: string; type: AppNotification['type'] }) => Promise<void>;
  createSlot: (data: Omit<AppointmentSlot, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  deleteSlot: (slotId: string) => Promise<void>;
  createEvent: (data: Omit<ProgramEvent, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateEvent: (eventId: string, data: Partial<ProgramEvent>) => Promise<void>;
  deleteEvent: (eventId: string) => Promise<void>;
}

export const useAppDataStore = create<AppDataState>((set, get) => ({
  // ── Initial state (seed data as fallback until Firestore loads) ──────────
  profile: SEED_PROFILE,
  pdfs: SEED_PDFS,
  events: SEED_EVENTS,
  contact: SEED_CONTACT,
  slots: [],
  bookings: [],
  notifications: [],
  _unsubscribers: [],

  // ── Lifecycle ─────────────────────────────────────────────────────────────
  initListeners: (userId, isAdmin = false) => {
    // Destroy any existing listeners first
    get().destroyListeners();

    const unsubs: (() => void)[] = [];

    // Profile (public)
    unsubs.push(FS.subscribeToProfile(p => {
      if (p) set({ profile: p });
    }));

    // Contact (public)
    unsubs.push(FS.subscribeToContact(c => {
      if (c) set({ contact: c });
    }));

    // PDFs (public)
    unsubs.push(FS.subscribeToPdfs(pdfs => {
      set({ pdfs });
    }));

    // Events (public)
    unsubs.push(FS.subscribeToEvents(events => {
      set({ events });
    }));

    // Slots (public)
    unsubs.push(FS.subscribeToSlots(slots => {
      set({ slots });
    }));

    // Bookings — admin sees all, user sees own
    if (userId) {
      unsubs.push(FS.subscribeToBookings(bookings => {
        set({ bookings });
      }, isAdmin ? undefined : userId));

      // Notifications — filtered by userId
      unsubs.push(FS.subscribeToNotifications(userId, notifs => {
        set({ notifications: notifs });
      }));
    } else {
      set({ bookings: [], notifications: [] });
    }

    set({ _unsubscribers: unsubs });
  },

  destroyListeners: () => {
    get()._unsubscribers.forEach(u => u());
    set({ _unsubscribers: [] });
  },

  // ── Queries ───────────────────────────────────────────────────────────────
  getBookingsForUser: (userId) => get().bookings.filter(b => b.userId === userId),
  getSlotById: (slotId) => get().slots.find(s => s.id === slotId),
  getAvailableSlotsForDate: (date) =>
    get().slots.filter(s => s.date === date && s.isAvailable && !s.isBlocked),
  getUnreadCount: (userId) =>
    get().notifications.filter(n => n.userId === userId && !n.isRead).length,

  // ── User actions ──────────────────────────────────────────────────────────
  createBooking: async (data) => {
    const id = await FS.createBooking(data);
    const booking: Booking = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return booking;
  },

  cancelBooking: async (bookingId, canceledBy, note) => {
    const booking = get().bookings.find(b => b.id === bookingId);
    if (!booking) return;
    const newStatus = canceledBy === 'user' ? 'cancelled_by_user' : 'cancelled_by_admin';
    await FS.updateBooking(bookingId, {
      status: newStatus,
      canceledAt: new Date().toISOString(),
      canceledBy,
      adminNote: note ?? booking.adminNote,
    });
    // Re-open slot
    await FS.updateSlot(booking.slotId, { isAvailable: true });
  },

  markNotificationRead: async (notifId) => {
    await FS.markNotificationRead(notifId);
  },

  // ── Admin actions ─────────────────────────────────────────────────────────
  approveBooking: async (bookingId) => {
    await FS.updateBooking(bookingId, { status: 'approved' });
  },

  rejectBooking: async (bookingId, note) => {
    const booking = get().bookings.find(b => b.id === bookingId);
    if (!booking) return;
    await FS.updateBooking(bookingId, { status: 'rejected', adminNote: note });
    // Re-open slot
    await FS.updateSlot(booking.slotId, { isAvailable: true });
  },

  updateProfile: async (data) => {
    const current = get().profile;
    const updated = { ...current, ...data, updatedAt: new Date().toISOString() };
    await FS.setProfile(updated);
  },

  updateContact: async (data) => {
    const current = get().contact;
    const updated = { ...current, ...data, updatedAt: new Date().toISOString() };
    await FS.setContact(updated);
  },

  updatePdf: async (pdfId, data) => {
    const pdfs = get().pdfs.map(p =>
      p.id === pdfId ? { ...p, ...data, updatedAt: new Date().toISOString() } : p
    );
    await FS.setPdfs(pdfs);
  },

  savePdfs: async (items) => {
    await FS.setPdfs(items);
  },

  sendNotification: async ({ title, body, type }) => {
    const userIds = await FS.getAllUserIds();
    await Promise.all(
      userIds.map(uid =>
        FS.createNotification({ userId: uid, title, body, type, isRead: false })
      )
    );
  },

  sendNotificationToUser: async (userId, { title, body, type }) => {
    await FS.createNotification({ userId, title, body, type, isRead: false });
  },

  createSlot: async (data) => {
    await FS.createSlot(data);
  },

  deleteSlot: async (slotId) => {
    await FS.deleteSlot(slotId);
  },

  createEvent: async (data) => {
    await FS.createEvent(data);
  },

  updateEvent: async (eventId, data) => {
    await FS.updateEvent(eventId, data);
  },

  deleteEvent: async (eventId) => {
    await FS.deleteEvent(eventId);
  },
}));
