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
  workshop:     '#7C3AED',
  seminar:      '#0B6E99',
  consultation: '#2D6A4F',
  webinar:      '#AD5700',
  other:        '#9B9A97',
};

const CATEGORY_LABELS: Record<string, string> = {
  workshop: 'Workshop', seminar: 'Seminar', consultation: 'Consultation',
  webinar: 'Webinar', other: 'Other',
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
        pressed && onPress && { backgroundColor: colors.surface2 },
      ]}
    >
      {/* Left accent stripe */}
      <View style={[styles.accent, { backgroundColor: catColor }]} />

      <View style={styles.body}>
        {/* Title */}
        <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={2}>
          {event.title}
        </Text>

        {/* Meta row */}
        <View style={styles.metaRow}>
          <View style={[styles.catPill, { backgroundColor: `${catColor}14` }]}>
            <Text style={[styles.catText, { color: catColor }]}>
              {CATEGORY_LABELS[event.category] ?? event.category}
            </Text>
          </View>
          <Text style={[styles.dateText, { color: colors.muted }]}>{dateStr}</Text>
        </View>

        {/* Detail rows — only in full mode */}
        {!compact && (
          <View style={styles.detailRows}>
            <View style={styles.detailRow}>
              <IconSymbol name="clock" size={12} color={colors.muted} />
              <Text style={[styles.detailText, { color: colors.muted }]}>
                {event.startTime} – {event.endTime}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <IconSymbol name="location.fill" size={12} color={colors.muted} />
              <Text style={[styles.detailText, { color: colors.muted }]} numberOfLines={1}>
                {event.location}
              </Text>
            </View>
          </View>
        )}
      </View>

      {onPress && (
        <View style={styles.chevronWrap}>
          <IconSymbol name="chevron.right" size={14} color={colors.muted} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 10,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 10,
    // No shadow — Notion-style flat
  },
  accent: { width: 3 },
  body: { flex: 1, paddingHorizontal: 14, paddingVertical: 13, gap: 6 },
  title: { fontSize: 15, fontWeight: '600', lineHeight: 21, letterSpacing: -0.1 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  catPill: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 5 },
  catText: { fontSize: 11, fontWeight: '600', letterSpacing: 0.1 },
  dateText: { fontSize: 12, fontWeight: '400' },
  detailRows: { gap: 4, marginTop: 2 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  detailText: { fontSize: 12, flex: 1 },
  chevronWrap: { justifyContent: 'center', paddingRight: 12 },
});
