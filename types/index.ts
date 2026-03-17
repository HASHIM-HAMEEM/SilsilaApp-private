// ─── User & Auth ────────────────────────────────────────────────────────────

export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  role: UserRole;
  fullName: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Profile Content ─────────────────────────────────────────────────────────

export interface SocialLink {
  platform: 'twitter' | 'linkedin' | 'instagram' | 'facebook' | 'website';
  url: string;
  label?: string;
}

export interface ProfileContent {
  id: string;
  fullName: string;
  title: string;
  shortBio: string;
  longBio: string;
  qualifications: string[];
  services: string[];
  imageUrl?: string;
  socialLinks: SocialLink[];
  updatedAt: string;
}

// ─── PDF Documents ────────────────────────────────────────────────────────────

export interface PDFDocument {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  storagePath?: string;
  fileSize?: number; // bytes
  updatedAt: string;
  order: number;
}

// ─── Program Events ───────────────────────────────────────────────────────────

export type EventStatus = 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
export type EventCategory = 'workshop' | 'seminar' | 'consultation' | 'webinar' | 'other';

export interface ProgramEvent {
  id: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  location: string;
  speaker?: string;
  status: EventStatus;
  category: EventCategory;
  categoryLabel?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Contact Details ──────────────────────────────────────────────────────────

export interface WorkingHours {
  days: string; // e.g. "Mon–Fri"
  hours: string; // e.g. "9:00 AM – 5:00 PM"
}

export interface ContactDetails {
  id: string;
  phone: string;
  email: string;
  whatsapp?: string;
  address: string;
  mapUrl?: string;
  website?: string;
  workingHours: WorkingHours[];
  socialLinks: SocialLink[];
  updatedAt: string;
}

// ─── Appointment Slots ────────────────────────────────────────────────────────

export interface AppointmentSlot {
  id: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  isAvailable: boolean;
  isBlocked: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Bookings ─────────────────────────────────────────────────────────────────

export type BookingStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'cancelled_by_user'
  | 'cancelled_by_admin'
  | 'completed';

export interface Booking {
  id: string;
  userId: string;
  slotId: string;
  slot?: AppointmentSlot;
  fullName: string;
  email: string;
  phone: string;
  reason: string;
  status: BookingStatus;
  adminNote?: string;
  createdAt: string;
  updatedAt: string;
  canceledAt?: string;
  canceledBy?: 'user' | 'admin';
}

// ─── Notifications ────────────────────────────────────────────────────────────

export type NotificationType =
  | 'booking_submitted'
  | 'booking_approved'
  | 'booking_rejected'
  | 'booking_cancelled'
  | 'program_update'
  | 'pdf_updated'
  | 'general';

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
  relatedId?: string; // booking ID, event ID, etc.
}

// ─── Booking Config ───────────────────────────────────────────────────────────

export interface BookingConfig {
  cancellationDeadlineHours: number;
  slotDurationMinutes: number;
  futureBookingWindowDays: number;
  canceledSlotsAutoReopen: boolean;
  weekendsEnabled: boolean;
}
