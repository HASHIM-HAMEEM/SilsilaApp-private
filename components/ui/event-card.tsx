import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import { IconSymbol } from './icon-symbol';
import type { ProgramEvent } from '@/types';
import dayjs from 'dayjs';

interface EventCardProps {
  event: ProgramEvent;
  onPress?: () => void;
  compact?: boolean;
}

// Category colors are intentional semantic indicators for event types
// Used as accent stripe and badge colors, not for main text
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
  const { fs } = useResponsive();
  const catColor = CATEGORY_COLORS[event.category] ?? colors.primary;
  const dateStr = dayjs(event.date).format('ddd, MMM D');
  const categoryLabel = event.categoryLabel ?? CATEGORY_LABELS[event.category] ?? event.category;
  const timeLabel = event.endTime ? `${event.startTime} – ${event.endTime}` : event.startTime;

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
        <Text style={[styles.title, { color: colors.foreground, fontSize: fs(15) }]} numberOfLines={2}>
          {event.title}
        </Text>

        {/* Meta row */}
        <View style={styles.metaRow}>
          <View style={[styles.catPill, { backgroundColor: `${catColor}14` }]}>
            <Text style={[styles.catText, { color: catColor, fontSize: fs(11) }]}>
              {categoryLabel}
            </Text>
          </View>
          <Text style={[styles.dateText, { color: colors.muted, fontSize: fs(12) }]}>{dateStr}</Text>
        </View>

        {/* Detail rows — only in full mode */}
        {!compact && (
          <View style={styles.detailRows}>
            <View style={styles.detailRow}>
              <IconSymbol name="clock" size={fs(12)} color={colors.muted} />
              <Text style={[styles.detailText, { color: colors.muted, fontSize: fs(12) }]}>
                {timeLabel}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <IconSymbol name="location.fill" size={fs(12)} color={colors.muted} />
              <Text style={[styles.detailText, { color: colors.muted, fontSize: fs(12) }]} numberOfLines={1}>
                {event.location}
              </Text>
            </View>
          </View>
        )}
      </View>

      {onPress && (
        <View style={styles.chevronWrap}>
          <IconSymbol name="chevron.right" size={fs(14)} color={colors.muted} />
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
  },
  accent: { width: 3 },
  body: { flex: 1, paddingHorizontal: 14, paddingVertical: 13, gap: 6 },
  title: { fontWeight: '600', lineHeight: 21, letterSpacing: -0.1 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  catPill: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 5 },
  catText: { fontWeight: '600', letterSpacing: 0.1 },
  dateText: { fontWeight: '400' },
  detailRows: { gap: 4, marginTop: 2 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  detailText: { flex: 1 },
  chevronWrap: { justifyContent: 'center', paddingRight: 12 },
});
