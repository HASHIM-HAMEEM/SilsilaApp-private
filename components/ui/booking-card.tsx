import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import { StatusBadge } from './status-badge';
import { IconSymbol } from './icon-symbol';
import type { Booking, AppointmentSlot } from '@/types';
import dayjs from 'dayjs';

interface BookingCardProps {
  booking: Booking;
  slot?: AppointmentSlot;
  onPress?: () => void;
  /** When true, shows the requester's name (for admin all-bookings view) */
  showUser?: boolean;
}

export function BookingCard({ booking, slot, onPress, showUser }: BookingCardProps) {
  const colors = useColors();
  const { fs } = useResponsive();
  const dateStr = slot ? dayjs(slot.date).format('ddd, MMM D, YYYY') : '—';
  const timeStr = slot ? `${slot.startTime} – ${slot.endTime}` : '—';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && onPress && { backgroundColor: colors.surface2 },
      ]}
    >
      {/* Header: date + status */}
      <View style={styles.header}>
        <View style={styles.dateWrap}>
          <IconSymbol name="calendar" size={fs(13)} color={colors.muted} />
          <Text style={[styles.date, { color: colors.foreground, fontSize: fs(14) }]}>{dateStr}</Text>
        </View>
        <StatusBadge status={booking.status} />
      </View>

      {/* Requester name (admin view) */}
      {showUser && (
        <Text style={[styles.userName, { color: colors.primary, fontSize: fs(13) }]}>
          {booking.fullName}
        </Text>
      )}

      {/* Time */}
      <Text style={[styles.time, { color: colors.muted, fontSize: fs(13) }]}>{timeStr}</Text>

      {/* Reason */}
      {booking.reason ? (
        <Text style={[styles.reason, { color: colors.muted, fontSize: fs(13) }]} numberOfLines={2}>
          {booking.reason}
        </Text>
      ) : null}

      {/* Chevron */}
      {onPress && (
        <View style={styles.footer}>
          <IconSymbol name="chevron.right" size={fs(13)} color={colors.muted} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    marginBottom: 10,
    gap: 6,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 },
  dateWrap: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 },
  date: { fontWeight: '600', letterSpacing: -0.1, flexShrink: 1 },
  time: { fontWeight: '400' },
  reason: { lineHeight: 18 },
  footer: { alignItems: 'flex-end', marginTop: 2 },
  userName: { fontWeight: '600' },
});
