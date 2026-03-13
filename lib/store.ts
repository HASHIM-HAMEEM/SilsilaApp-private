import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { User, Booking, AppNotification, AppointmentSlot, ProfileContent, PDFDocument, ProgramEvent, ContactDetails } from '@/types';
import {
  SEED_USERS,
  SEED_PROFILE,
  SEED_PDFS,
  SEED_EVENTS,
  SEED_CONTACT,
  SEED_SLOTS,
  SEED_BOOKINGS,
  SEED_NOTIFICATIONS,
} from './seed-data';

// ─── Auth Store ───────────────────────────────────────────────────────────────

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  hasSeenOnboarding: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (data: { fullName: string; email: string; phone: string; password: string }) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  setHasSeenOnboarding: () => Promise<void>;
  loadSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  hasSeenOnboarding: false,

  loadSession: async () => {
    try {
      const [userJson, onboarded] = await Promise.all([
        AsyncStorage.getItem('pp_user'),
        AsyncStorage.getItem('pp_onboarded'),
      ]);
      if (userJson) {
        set({ user: JSON.parse(userJson), isAuthenticated: true });
      }
      if (onboarded === 'true') {
        set({ hasSeenOnboarding: true });
      }
    } catch {
      // ignore
    } finally {
      set({ isLoading: false });
    }
  },

  signIn: async (email, password) => {
    // Mock auth — find user by email
    const found = SEED_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      return { success: false, error: 'No account found with that email.' };
    }
    // In production: validate password with Firebase Auth
    if (password.length < 6) {
      return { success: false, error: 'Incorrect password.' };
    }
    await AsyncStorage.setItem('pp_user', JSON.stringify(found));
    set({ user: found, isAuthenticated: true });
    return { success: true };
  },

  signUp: async ({ fullName, email, phone }) => {
    const existing = SEED_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      role: 'user',
      fullName,
      email,
      phone,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem('pp_user', JSON.stringify(newUser));
    set({ user: newUser, isAuthenticated: true });
    return { success: true };
  },

  signOut: async () => {
    await AsyncStorage.removeItem('pp_user');
    set({ user: null, isAuthenticated: false });
  },

  setHasSeenOnboarding: async () => {
    await AsyncStorage.setItem('pp_onboarded', 'true');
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
  // Actions
  getBookingsForUser: (userId: string) => Booking[];
  getSlotById: (slotId: string) => AppointmentSlot | undefined;
  getAvailableSlotsForDate: (date: string) => AppointmentSlot[];
  createBooking: (data: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>) => Booking;
  cancelBooking: (bookingId: string, canceledBy: 'user' | 'admin', note?: string) => void;
  approveBooking: (bookingId: string) => void;
  rejectBooking: (bookingId: string, note: string) => void;
  markNotificationRead: (notifId: string) => void;
  getUnreadCount: (userId: string) => number;
  // Admin actions
  updateProfile: (data: Partial<ProfileContent>) => void;
  updateContact: (data: Partial<ContactDetails>) => void;
  updatePdf: (pdfId: string, data: Partial<PDFDocument>) => void;
  sendNotification: (data: { title: string; body: string; type: AppNotification['type'] }) => void;
  /** Send a notification to a specific user (used for booking status changes) */
  sendNotificationToUser: (userId: string, data: { title: string; body: string; type: AppNotification['type'] }) => void;
  createSlot: (data: Omit<AppointmentSlot, 'id' | 'createdAt' | 'updatedAt'>) => void;
  deleteSlot: (slotId: string) => void;
  createEvent: (data: Omit<ProgramEvent, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateEvent: (eventId: string, data: Partial<ProgramEvent>) => void;
  deleteEvent: (eventId: string) => void;
}

export const useAppDataStore = create<AppDataState>((set, get) => ({
  profile: SEED_PROFILE,
  pdfs: SEED_PDFS,
  events: SEED_EVENTS,
  contact: SEED_CONTACT,
  slots: SEED_SLOTS,
  bookings: SEED_BOOKINGS,
  notifications: SEED_NOTIFICATIONS,

  getBookingsForUser: (userId) => get().bookings.filter(b => b.userId === userId),

  getSlotById: (slotId) => get().slots.find(s => s.id === slotId),

  getAvailableSlotsForDate: (date) =>
    get().slots.filter(s => s.date === date && s.isAvailable && !s.isBlocked),

  createBooking: (data) => {
    const booking: Booking = {
      ...data,
      id: `booking-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    // Mark slot as unavailable
    set(state => ({
      bookings: [...state.bookings, booking],
      slots: state.slots.map(s =>
        s.id === data.slotId ? { ...s, isAvailable: false } : s
      ),
    }));
    return booking;
  },

  cancelBooking: (bookingId, canceledBy, note?) => {
    const { bookings, slots } = get();
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;
    const newStatus = canceledBy === 'user' ? 'cancelled_by_user' : 'cancelled_by_admin';
    set(state => ({
      bookings: state.bookings.map(b =>
        b.id === bookingId
          ? { ...b, status: newStatus, canceledAt: new Date().toISOString(), canceledBy, adminNote: note ?? b.adminNote, updatedAt: new Date().toISOString() }
          : b
      ),
      // Re-open slot if configured
      slots: state.slots.map(s =>
        s.id === booking.slotId ? { ...s, isAvailable: true } : s
      ),
    }));
  },

  approveBooking: (bookingId) => {
    set(state => ({
      bookings: state.bookings.map(b =>
        b.id === bookingId
          ? { ...b, status: 'approved', updatedAt: new Date().toISOString() }
          : b
      ),
    }));
  },

  rejectBooking: (bookingId, note) => {
    const booking = get().bookings.find(b => b.id === bookingId);
    if (!booking) return;
    set(state => ({
      bookings: state.bookings.map(b =>
        b.id === bookingId
          ? { ...b, status: 'rejected', adminNote: note, updatedAt: new Date().toISOString() }
          : b
      ),
      slots: state.slots.map(s =>
        s.id === booking.slotId ? { ...s, isAvailable: true } : s
      ),
    }));
  },

  markNotificationRead: (notifId) => {
    set(state => ({
      notifications: state.notifications.map(n =>
        n.id === notifId ? { ...n, isRead: true } : n
      ),
    }));
  },

  getUnreadCount: (userId) =>
    get().notifications.filter(n => n.userId === userId && !n.isRead).length,

  updateProfile: (data) => {
    set(state => ({
      profile: { ...state.profile, ...data, updatedAt: new Date().toISOString() },
    }));
  },

  updateContact: (data) => {
    set(state => ({
      contact: { ...state.contact, ...data, updatedAt: new Date().toISOString() },
    }));
  },

  createSlot: (data) => {
    const slot: AppointmentSlot = {
      ...data,
      id: `slot-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    set(state => ({ slots: [...state.slots, slot] }));
  },

  deleteSlot: (slotId) => {
    set(state => ({ slots: state.slots.filter(s => s.id !== slotId) }));
  },

  createEvent: (data) => {
    const event: ProgramEvent = {
      ...data,
      id: `event-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    set(state => ({ events: [...state.events, event] }));
  },

  updateEvent: (eventId: string, data: Partial<ProgramEvent>) => {
    set(state => ({
      events: state.events.map((e: ProgramEvent) =>
        e.id === eventId ? { ...e, ...data, updatedAt: new Date().toISOString() } : e
      ),
    }));
  },

   deleteEvent: (eventId: string) => {
    set(state => ({ events: state.events.filter((e: ProgramEvent) => e.id !== eventId) }));
  },

  updatePdf: (pdfId, data) => {
    set(state => ({
      pdfs: state.pdfs.map(p =>
        p.id === pdfId ? { ...p, ...data, updatedAt: new Date().toISOString() } : p
      ),
    }));
  },

   sendNotification: ({ title, body, type }) => {
    // Get all non-admin users from current bookings (proxy for registered users)
    const { bookings } = get();
    const userIds = [...new Set(bookings.map(b => b.userId))];
    const now = new Date().toISOString();
    const newNotifs: AppNotification[] = userIds.map(userId => ({
      id: `notif-${Date.now()}-${userId}`,
      userId,
      title,
      body,
      type,
      isRead: false,
      createdAt: now,
    }));
    set(state => ({ notifications: [...state.notifications, ...newNotifs] }));
  },

  sendNotificationToUser: (userId, { title, body, type }) => {
    const notif: AppNotification = {
      id: `notif-${Date.now()}-${userId}`,
      userId,
      title,
      body,
      type,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    set(state => ({ notifications: [...state.notifications, notif] }));
  },
}));
