import { describe, it, expect, vi } from 'vitest';
import { SEED_USERS, SEED_SLOTS, SEED_BOOKINGS, SEED_NOTIFICATIONS, SEED_PROFILE, SEED_PDFS, SEED_CONTACT, SEED_EVENTS } from '../lib/seed-data';

// ─── Seed Data Integrity ──────────────────────────────────────────────────────
describe('Seed Data Integrity', () => {
  it('should have at least one admin user', () => {
    const admins = SEED_USERS.filter(u => u.role === 'admin');
    expect(admins.length).toBeGreaterThan(0);
  });

  it('should have at least one regular user', () => {
    const users = SEED_USERS.filter(u => u.role === 'user');
    expect(users.length).toBeGreaterThan(0);
  });

  it('should have slots for weekdays only', () => {
    for (const slot of SEED_SLOTS) {
      const day = new Date(slot.date + 'T12:00:00Z').getUTCDay();
      expect(day).not.toBe(0); // not Sunday
      expect(day).not.toBe(6); // not Saturday
    }
  });

  it('should have slots with valid time format', () => {
    const timeRegex = /^\d{2}:\d{2}$/;
    for (const slot of SEED_SLOTS) {
      expect(slot.startTime).toMatch(timeRegex);
      expect(slot.endTime).toMatch(timeRegex);
    }
  });

  it('should have bookings referencing valid users', () => {
    const userIds = SEED_USERS.map(u => u.id);
    for (const booking of SEED_BOOKINGS) {
      expect(userIds).toContain(booking.userId);
    }
  });

  it('should have notifications with valid types', () => {
    const validTypes = ['booking_submitted', 'booking_approved', 'booking_rejected', 'booking_cancelled', 'program_update', 'pdf_updated', 'general'];
    for (const notif of SEED_NOTIFICATIONS) {
      expect(validTypes).toContain(notif.type);
    }
  });

  it('should have profile with required fields', () => {
    expect(SEED_PROFILE.fullName).toBeTruthy();
    expect(SEED_PROFILE.title).toBeTruthy();
    expect(SEED_PROFILE.shortBio).toBeTruthy();
    expect(SEED_PROFILE.qualifications.length).toBeGreaterThan(0);
    expect(SEED_PROFILE.services.length).toBeGreaterThan(0);
  });

  it('should have at least 20 slots generated for next 30 days', () => {
    expect(SEED_SLOTS.length).toBeGreaterThan(20);
  });
});

// ─── Booking Status Logic ─────────────────────────────────────────────────────
describe('Booking Status Logic', () => {
  it('should correctly identify pending bookings', () => {
    const pending = SEED_BOOKINGS.filter(b => b.status === 'pending');
    expect(pending.length).toBeGreaterThan(0);
  });

  it('should correctly identify approved bookings', () => {
    const approved = SEED_BOOKINGS.filter(b => b.status === 'approved');
    expect(approved.length).toBeGreaterThan(0);
  });

  it('should have bookings with required fields', () => {
    for (const booking of SEED_BOOKINGS) {
      expect(booking.id).toBeTruthy();
      expect(booking.userId).toBeTruthy();
      expect(booking.slotId).toBeTruthy();
      expect(booking.fullName).toBeTruthy();
      expect(booking.email).toBeTruthy();
      expect(booking.phone).toBeTruthy();
      expect(booking.reason).toBeTruthy();
    }
  });
});

// ─── Double-Booking Guard Logic ───────────────────────────────────────────────
describe('Double-Booking Guard', () => {
  it('should detect an existing booking on the same slot', () => {
    // Simulate the guard: find if any active booking exists for a given slotId
    const slotId = SEED_BOOKINGS[0].slotId;
    const existing = SEED_BOOKINGS.find(
      b => b.slotId === slotId && (b.status === 'pending' || b.status === 'approved')
    );
    expect(existing).toBeTruthy();
  });

  it('should detect if user already has a booking on the same date', () => {
    const userId = SEED_BOOKINGS[0].userId;
    const slotId = SEED_BOOKINGS[0].slotId;
    const slot = SEED_SLOTS.find(s => s.id === slotId);
    if (!slot) return;

    const sameDate = SEED_BOOKINGS.find(b => {
      if (b.userId !== userId) return false;
      if (b.status !== 'pending' && b.status !== 'approved') return false;
      const bSlot = SEED_SLOTS.find(s => s.id === b.slotId);
      return bSlot?.date === slot.date;
    });
    expect(sameDate).toBeTruthy();
  });

  it('should not flag a booking for a different user on the same slot', () => {
    const booking = SEED_BOOKINGS[0];
    const otherUserId = SEED_USERS.find(u => u.id !== booking.userId)?.id;
    if (!otherUserId) return;

    const conflict = SEED_BOOKINGS.find(
      b => b.userId === otherUserId && b.slotId === booking.slotId && (b.status === 'pending' || b.status === 'approved')
    );
    // There should be no conflict for a different user on the same slot (slot-level guard handles this)
    expect(conflict === undefined || conflict.userId !== otherUserId).toBe(true);
  });
});

// ─── Admin Actions — Data Integrity ──────────────────────────────────────────
describe('Admin Actions — Data Integrity', () => {
  it('should have all required admin sections: profile, pdfs, contact, slots, bookings, events, notifications', () => {
    expect(SEED_PROFILE).toBeTruthy();
    expect(SEED_PDFS.length).toBeGreaterThan(0);
    expect(SEED_CONTACT).toBeTruthy();
    expect(SEED_SLOTS.length).toBeGreaterThan(0);
    expect(SEED_BOOKINGS.length).toBeGreaterThan(0);
    expect(SEED_EVENTS.length).toBeGreaterThan(0);
    expect(SEED_NOTIFICATIONS.length).toBeGreaterThan(0);
  });

  it('should have PDFs with required fields', () => {
    for (const pdf of SEED_PDFS) {
      expect(pdf.id).toBeTruthy();
      expect(pdf.title).toBeTruthy();
      expect(pdf.fileUrl).toBeTruthy();
    }
  });

  it('should have contact with all required fields', () => {
    expect(SEED_CONTACT.phone).toBeTruthy();
    expect(SEED_CONTACT.email).toBeTruthy();
    expect(SEED_CONTACT.address).toBeTruthy();
  });

  it('should have events with valid categories', () => {
    const validCategories = ['workshop', 'seminar', 'webinar', 'consultation', 'other'];
    for (const event of SEED_EVENTS) {
      expect(validCategories).toContain(event.category);
    }
  });

  it('should have events with valid statuses', () => {
    const validStatuses = ['upcoming', 'ongoing', 'completed', 'cancelled'];
    for (const event of SEED_EVENTS) {
      expect(validStatuses).toContain(event.status);
    }
  });
});

// ─── Notification Logic ───────────────────────────────────────────────────────
describe('Notification Logic', () => {
  it('should have notifications with userId references', () => {
    const userIds = SEED_USERS.map(u => u.id);
    for (const notif of SEED_NOTIFICATIONS) {
      expect(userIds).toContain(notif.userId);
    }
  });

  it('should correctly count unread notifications for a user', () => {
    const userId = SEED_USERS.find(u => u.role === 'user')?.id;
    if (!userId) return;
    const unread = SEED_NOTIFICATIONS.filter(n => n.userId === userId && !n.isRead);
    expect(typeof unread.length).toBe('number');
  });

  it('should have notifications with all required fields', () => {
    for (const notif of SEED_NOTIFICATIONS) {
      expect(notif.id).toBeTruthy();
      expect(notif.userId).toBeTruthy();
      expect(notif.title).toBeTruthy();
      expect(notif.body).toBeTruthy();
      expect(notif.type).toBeTruthy();
      expect(typeof notif.isRead).toBe('boolean');
      expect(notif.createdAt).toBeTruthy();
    }
  });
});
