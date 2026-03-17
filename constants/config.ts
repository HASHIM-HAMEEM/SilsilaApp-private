import type { BookingConfig } from '@/types';

/** Booking business rules — adjust as needed */
export const BOOKING_CONFIG: BookingConfig = {
  /** Hours before appointment that user can still cancel */
  cancellationDeadlineHours: 24,
  /** Duration of each appointment slot in minutes */
  slotDurationMinutes: 60,
  /** How many days ahead users can book */
  futureBookingWindowDays: 90,
  /** Whether canceled/rejected slots become available again */
  canceledSlotsAutoReopen: true,
  /** Whether Saturday and Sunday are bookable */
  weekendsEnabled: false,
};

export const APP_CONFIG = {
  name: 'Silsila',
  tagline: 'Mulaqat, events, and documents in one place.',
  supportEmail: 'support@silsila.app',
  version: '1.0.0',
};
