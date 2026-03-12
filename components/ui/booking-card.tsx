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
        pressed && onPress && { opacity: 0.75 },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.dateWrap}>
          <IconSymbol name="calendar" size={14} color={colors.muted} />
          <Text style={[styles.date, { color: colors.foreground }]}>{dateStr}</Text>
        </View>
        <StatusBadge status={booking.status} />
      </View>
      <Text style={[styles.time, { color: colors.muted }]}>{timeStr}</Text>
      {booking.reason && (
        <Text style={[styles.reason, { color: colors.muted }]} numberOfLines={2}>
          {booking.reason}
        </Text>
      )}
      {onPress && (
        <View style={styles.footer}>
          <IconSymbol name="chevron.right" size={14} color={colors.muted} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    marginBottom: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dateWrap: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  date: { fontSize: 14, fontWeight: '600' },
  time: { fontSize: 13 },
  reason: { fontSize: 13, lineHeight: 18 },
  footer: { alignItems: 'flex-end' },
});
