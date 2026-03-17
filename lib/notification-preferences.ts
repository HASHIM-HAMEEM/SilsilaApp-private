import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import type { AppNotification } from '@/types';

const STORAGE_KEY = '@silsila_notification_preferences';

export type NotificationPreferences = {
  bookingUpdates: boolean;
  programEvents: boolean;
  generalAnnouncements: boolean;
};

const DEFAULT_PREFERENCES: NotificationPreferences = {
  bookingUpdates: true,
  programEvents: true,
  generalAnnouncements: true,
};

export function allowsNotification(
  type: AppNotification['type'],
  preferences: NotificationPreferences,
): boolean {
  if (type === 'booking_submitted' || type === 'booking_approved' || type === 'booking_rejected' || type === 'booking_cancelled') {
    return preferences.bookingUpdates;
  }

  if (type === 'program_update' || type === 'pdf_updated') {
    return preferences.programEvents;
  }

  return preferences.generalAnnouncements;
}

export function useNotificationPreferences() {
  const [preferences, setPreferences] = useState<NotificationPreferences>(DEFAULT_PREFERENCES);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (value) {
          const parsed = JSON.parse(value) as Partial<NotificationPreferences>;
          setPreferences({
            bookingUpdates: parsed.bookingUpdates ?? DEFAULT_PREFERENCES.bookingUpdates,
            programEvents: parsed.programEvents ?? DEFAULT_PREFERENCES.programEvents,
            generalAnnouncements: parsed.generalAnnouncements ?? DEFAULT_PREFERENCES.generalAnnouncements,
          });
        }
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  const updatePreferences = (next: NotificationPreferences) => {
    setPreferences(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
  };

  return { preferences, updatePreferences, loaded };
}
