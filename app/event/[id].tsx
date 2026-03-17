import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { DetailItem } from '@/components/ui/detail-item';
import { EmptyState } from '@/components/ui/empty-state';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';
import dayjs from 'dayjs';

// Category colors are intentional semantic indicators for event types
// They are used as badge colors, not for main text
const CATEGORY_COLORS: Record<string, string> = {
  workshop: '#7C3AED',
  seminar: '#0369A1',
  consultation: '#2D6A4F',
  webinar: '#B45309',
  other: '#6B7280',
};

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const { events } = useAppDataStore();
  const event = events.find(e => e.id === id);

  if (!event) {
    return (
      <ScreenContainer>
        <PageHeader title="Event" showBack />
        <EmptyState icon="calendar" title="Event not found" />
      </ScreenContainer>
    );
  }

  const catColor = CATEGORY_COLORS[event.category] ?? colors.primary;
  const categoryLabel =
    event.categoryLabel ??
    `${event.category.charAt(0).toUpperCase()}${event.category.slice(1)}`;
  const timeLabel = event.endTime ? `${event.startTime} – ${event.endTime}` : event.startTime;

  return (
    <ScreenContainer>
      <PageHeader title="Event Details" showBack />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Category badge */}
        <View style={styles.header}>
          <View style={[styles.catBadge, { backgroundColor: `${catColor}15` }]}>
            <Text style={[styles.catText, { color: catColor }]}>
              {categoryLabel}
            </Text>
          </View>
          <Text style={[styles.title, { color: colors.foreground }]}>{event.title}</Text>
        </View>

        {/* Details */}
        <View style={[styles.detailsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <DetailItem label="Date" value={dayjs(event.date).format('dddd, MMMM D, YYYY')} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <DetailItem label="Time" value={timeLabel} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <DetailItem label="Location" value={event.location} />
          {event.speaker && (
            <>
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <DetailItem label="Speaker / Host" value={event.speaker} />
            </>
          )}
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <DetailItem label="Status" value={event.status.charAt(0).toUpperCase() + event.status.slice(1)} />
        </View>

        {/* Description */}
        <View style={styles.descSection}>
          <Text style={[styles.descLabel, { color: colors.muted }]}>ABOUT THIS EVENT</Text>
          <Text style={[styles.descText, { color: colors.foreground }]}>{event.description}</Text>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
  header: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 20, gap: 12 },
  catBadge: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  catText: { fontSize: 12, fontWeight: '600', letterSpacing: 0.2 },
  title: { fontSize: 24, fontWeight: '700', lineHeight: 30, letterSpacing: -0.3 },
  detailsCard: { marginHorizontal: 20, borderRadius: 14, borderWidth: 1, paddingHorizontal: 16, marginBottom: 24 },
  divider: { height: 0.5 },
  descSection: { paddingHorizontal: 20, gap: 10 },
  descLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8 },
  descText: { fontSize: 15, lineHeight: 24 },
  bottomSpacer: { height: 16 },
});
