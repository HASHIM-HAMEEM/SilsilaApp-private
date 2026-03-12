import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { StatusBadge } from './status-badge';
import { IconSymbol } from './icon-symbol';
import type { Booking, AppointmentSlot } from '@/types';
import dayjs from 'dayjs';

interface BookingCardProps {
  booking: Booking;
  slot?: AppointmentSlot;
  onPress?: () => void;
}

export function BookingCard({ booking, slot, onPress }: BookingCardProps) {
  const colors = useColors();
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
          <IconSymbol name="calendar" size={13} color={colors.muted} />
          <Text style={[styles.date, { color: colors.foreground }]}>{dateStr}</Text>
        </View>
        <StatusBadge status={booking.status} />
      </View>

      {/* Time */}
      <Text style={[styles.time, { color: colors.muted }]}>{timeStr}</Text>

      {/* Reason */}
      {booking.reason ? (
        <Text style={[styles.reason, { color: colors.muted }]} numberOfLines={2}>
          {booking.reason}
        </Text>
      ) : null}

      {/* Chevron */}
      {onPress && (
        <View style={styles.footer}>
          <IconSymbol name="chevron.right" size={13} color={colors.muted} />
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
    // No shadow — Notion-style flat
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dateWrap: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  date: { fontSize: 14, fontWeight: '600', letterSpacing: -0.1 },
  time: { fontSize: 13, fontWeight: '400' },
  reason: { fontSize: 13, lineHeight: 18 },
  footer: { alignItems: 'flex-end', marginTop: 2 },
});
