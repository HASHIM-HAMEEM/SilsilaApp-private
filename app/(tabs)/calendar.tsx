import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { EventCard } from '@/components/ui/event-card';
import { EmptyState } from '@/components/ui/empty-state';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';
import type { EventCategory } from '@/types';
import dayjs from 'dayjs';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

type CategoryFilter = EventCategory | 'all';

const CATEGORY_FILTERS: Array<{ key: CategoryFilter; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'workshop', label: 'Workshops' },
  { key: 'seminar', label: 'Seminars' },
  { key: 'webinar', label: 'Webinars' },
  { key: 'consultation', label: 'Consults' },
  { key: 'other', label: 'Other' },
];

export default function CalendarScreen() {
  const router = useRouter();
  const colors = useColors();
  const { events } = useAppDataStore();
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [currentMonth, setCurrentMonth] = useState(dayjs().startOf('month'));
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  // Build calendar grid
  const calendarDays = useMemo(() => {
    const start = currentMonth.startOf('month');
    const end = currentMonth.endOf('month');
    const days: Array<{ date: string; inMonth: boolean }> = [];

    for (let i = 0; i < start.day(); i++) {
      days.push({ date: start.subtract(start.day() - i, 'day').format('YYYY-MM-DD'), inMonth: false });
    }
    for (let d = 1; d <= end.date(); d++) {
      days.push({ date: currentMonth.date(d).format('YYYY-MM-DD'), inMonth: true });
    }
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({ date: end.add(i, 'day').format('YYYY-MM-DD'), inMonth: false });
    }
    return days;
  }, [currentMonth]);

  // Filtered events (by category)
  const filteredEvents = useMemo(
    () => categoryFilter === 'all' ? events : events.filter(e => e.category === categoryFilter),
    [events, categoryFilter]
  );

  // Event dates set for dot indicators (filtered)
  const eventDates = useMemo(() => new Set(filteredEvents.map(e => e.date)), [filteredEvents]);

  // Events for selected date (filtered)
  const selectedEvents = useMemo(
    () => filteredEvents.filter(e => e.date === selectedDate).sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [filteredEvents, selectedDate]
  );

  // All upcoming filtered events (for the list below)
  const upcomingEvents = useMemo(
    () => [...filteredEvents].filter(e => e.date >= dayjs().format('YYYY-MM-DD')).sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime)),
    [filteredEvents]
  );

  const today = dayjs().format('YYYY-MM-DD');

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <PageHeader title="Program" />

        {/* Category filter chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
          {CATEGORY_FILTERS.map(f => {
            const isActive = categoryFilter === f.key;
            return (
              <Pressable
                key={f.key}
                onPress={() => setCategoryFilter(f.key)}
                style={({ pressed }) => [
                  styles.filterChip,
                  {
                    backgroundColor: isActive ? colors.primary : colors.surface2,
                    borderColor: isActive ? colors.primary : colors.border,
                  },
                  pressed && { opacity: 0.7 },
                ]}
              >
                <Text style={[styles.filterChipText, { color: isActive ? '#FFF' : colors.muted }]}>{f.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Month navigation */}
        <View style={styles.monthNav}>
          <Pressable
            onPress={() => setCurrentMonth(m => m.subtract(1, 'month'))}
            style={({ pressed }) => [styles.navBtn, { backgroundColor: colors.surface2 }, pressed && { opacity: 0.6 }]}
          >
            <IconSymbol name="chevron.left" size={18} color={colors.foreground} />
          </Pressable>
          <Text style={[styles.monthLabel, { color: colors.foreground }]}>
            {currentMonth.format('MMMM YYYY')}
          </Text>
          <Pressable
            onPress={() => setCurrentMonth(m => m.add(1, 'month'))}
            style={({ pressed }) => [styles.navBtn, { backgroundColor: colors.surface2 }, pressed && { opacity: 0.6 }]}
          >
            <IconSymbol name="chevron.right" size={18} color={colors.foreground} />
          </Pressable>
        </View>

        {/* Day-of-week headers */}
        <View style={styles.weekRow}>
          {DAYS_OF_WEEK.map(d => (
            <Text key={d} style={[styles.weekDay, { color: colors.muted }]}>{d}</Text>
          ))}
        </View>

        {/* Calendar grid */}
        <View style={styles.grid}>
          {calendarDays.map(({ date, inMonth }, i) => {
            const isToday = date === today;
            const isSelected = date === selectedDate;
            const hasEvent = eventDates.has(date);
            return (
              <Pressable
                key={i}
                onPress={() => inMonth && setSelectedDate(date)}
                style={({ pressed }) => [
                  styles.dayCell,
                  isSelected && { backgroundColor: colors.primary },
                  isToday && !isSelected && { borderWidth: 1.5, borderColor: colors.primary },
                  pressed && inMonth && { opacity: 0.7 },
                ]}
              >
                <Text style={[
                  styles.dayNum,
                  { color: !inMonth ? colors.border : isSelected ? '#FFF' : colors.foreground },
                ]}>
                  {dayjs(date).date()}
                </Text>
                {hasEvent && inMonth && (
                  <View style={[styles.eventDot, { backgroundColor: isSelected ? 'rgba(255,255,255,0.7)' : colors.primary }]} />
                )}
              </Pressable>
            );
          })}
        </View>

        {/* Events for selected date */}
        <View style={styles.eventsSection}>
          <Text style={[styles.eventsTitle, { color: colors.foreground }]}>
            {dayjs(selectedDate).format('dddd, MMMM D')}
          </Text>
          {selectedEvents.length === 0 ? (
            <View style={styles.noEventsRow}>
              <Text style={[styles.noEventsText, { color: colors.muted }]}>No events on this day.</Text>
            </View>
          ) : (
            <View style={styles.eventsList}>
              {selectedEvents.map(event => (
                <EventCard key={event.id} event={event} onPress={() => router.push(`/event/${event.id}` as any)} />
              ))}
            </View>
          )}
        </View>

        {/* All upcoming events */}
        <View style={styles.upcomingSection}>
          <Text style={[styles.eventsTitle, { color: colors.foreground }]}>
            Upcoming {categoryFilter !== 'all' ? `· ${CATEGORY_FILTERS.find(f => f.key === categoryFilter)?.label}` : ''}
          </Text>
          {upcomingEvents.length === 0 ? (
            <EmptyState
              icon="calendar"
              title="No upcoming events"
              description={categoryFilter !== 'all' ? 'No events in this category.' : 'Check back later for new events.'}
            />
          ) : (
            <View style={styles.eventsList}>
              {upcomingEvents.map(event => (
                <EventCard key={event.id} event={event} onPress={() => router.push(`/event/${event.id}` as any)} />
              ))}
            </View>
          )}
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
  filterScroll: { flexGrow: 0 },
  filterContent: { paddingHorizontal: 20, paddingVertical: 8, gap: 8 },
  filterChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  filterChipText: { fontSize: 13, fontWeight: '600' },
  monthNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 8 },
  navBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  monthLabel: { fontSize: 17, fontWeight: '700' },
  weekRow: { flexDirection: 'row', paddingHorizontal: 12, paddingBottom: 4 },
  weekDay: { flex: 1, textAlign: 'center', fontSize: 11, fontWeight: '600', letterSpacing: 0.3 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12 },
  dayCell: { width: `${100 / 7}%`, aspectRatio: 1, alignItems: 'center', justifyContent: 'center', borderRadius: 20 },
  dayNum: { fontSize: 14, fontWeight: '500' },
  eventDot: { width: 4, height: 4, borderRadius: 2, marginTop: 2 },
  eventsSection: { paddingHorizontal: 20, paddingTop: 20 },
  eventsTitle: { fontSize: 17, fontWeight: '700', marginBottom: 12 },
  noEventsRow: { paddingVertical: 12 },
  noEventsText: { fontSize: 14 },
  eventsList: { gap: 0 },
  upcomingSection: { paddingHorizontal: 20, paddingTop: 24 },
  bottomSpacer: { height: 16 },
});
