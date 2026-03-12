import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { IconSymbol } from './icon-symbol';
import type { ProgramEvent } from '@/types';
import dayjs from 'dayjs';

interface EventCardProps {
  event: ProgramEvent;
  onPress?: () => void;
  compact?: boolean;
}

const CATEGORY_COLORS: Record<string, string> = {
  workshop: '#7C3AED',
  seminar: '#0369A1',
  consultation: '#2D6A4F',
  webinar: '#B45309',
  other: '#6B7280',
};

export function EventCard({ event, onPress, compact }: EventCardProps) {
  const colors = useColors();
  const catColor = CATEGORY_COLORS[event.category] ?? colors.primary;
  const dateStr = dayjs(event.date).format('ddd, MMM D');

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && onPress && { opacity: 0.75 },
      ]}
    >
      <View style={[styles.accent, { backgroundColor: catColor }]} />
      <View style={styles.content}>
        <View style={styles.meta}>
          <View style={[styles.catBadge, { backgroundColor: `${catColor}18` }]}>
            <Text style={[styles.catLabel, { color: catColor }]}>
              {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
            </Text>
          </View>
          <Text style={[styles.date, { color: colors.muted }]}>{dateStr}</Text>
        </View>
        <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={2}>
          {event.title}
        </Text>
        {!compact && (
          <>
            <View style={styles.row}>
              <IconSymbol name="clock" size={12} color={colors.muted} />
              <Text style={[styles.detail, { color: colors.muted }]}>
                {event.startTime} – {event.endTime}
              </Text>
            </View>
            <View style={styles.row}>
              <IconSymbol name="location.fill" size={12} color={colors.muted} />
              <Text style={[styles.detail, { color: colors.muted }]} numberOfLines={1}>
                {event.location}
              </Text>
            </View>
          </>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  accent: { width: 4 },
  content: { flex: 1, padding: 14, gap: 6 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  catBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  catLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.2 },
  date: { fontSize: 12 },
  title: { fontSize: 15, fontWeight: '600', lineHeight: 21 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  detail: { fontSize: 12, flex: 1 },
});
