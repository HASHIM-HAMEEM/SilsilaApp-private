import { describe, it, expect, beforeEach } from 'vitest';
import { SEED_USERS, SEED_SLOTS, SEED_BOOKINGS, SEED_NOTIFICATIONS, SEED_PROFILE } from '../lib/seed-data';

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
