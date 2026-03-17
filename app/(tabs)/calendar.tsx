import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { EventCard } from '@/components/ui/event-card';
import { EmptyState } from '@/components/ui/empty-state';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';
import { useResponsive } from '@/hooks/use-responsive';
import type { EventCategory } from '@/types';
import dayjs from 'dayjs';

const DAYS_OF_WEEK = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

type CategoryFilter = EventCategory | 'all';

const CATEGORY_FILTERS: Array<{ key: CategoryFilter; label: string }> = [
  { key: 'all',          label: 'All' },
  { key: 'workshop',     label: 'Workshops' },
  { key: 'seminar',      label: 'Seminars' },
  { key: 'webinar',      label: 'Webinars' },
  { key: 'consultation', label: 'Consults' },
  { key: 'other',        label: 'Other' },
];

// Category colors are intentional semantic indicators for event types
// They are used as dot/badge colors, not for main text
const CATEGORY_COLORS: Record<string, string> = {
  workshop: '#7C3AED', seminar: '#0B6E99', consultation: '#2D6A4F',
  webinar: '#AD5700', other: '#9B9A97',
};

export default function CalendarScreen() {
  const router = useRouter();
  const colors = useColors();
  const { events } = useAppDataStore();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();

  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [currentMonth, setCurrentMonth] = useState(dayjs().startOf('month'));
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  // Calendar width is the content width minus horizontal padding
  const calWidth = isTablet ? Math.min(contentWidth, width) - hPad * 2 : width - hPad * 2;
  const cellSize = Math.floor(calWidth / 7);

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

  const filteredEvents = useMemo(
    () => categoryFilter === 'all' ? events : events.filter(e => e.category === categoryFilter),
    [events, categoryFilter],
  );

  const eventDateMap = useMemo(() => {
    const map: Record<string, string[]> = {};
    filteredEvents.forEach(e => {
      if (!map[e.date]) map[e.date] = [];
      const c = CATEGORY_COLORS[e.category] ?? colors.primary;
      if (!map[e.date].includes(c)) map[e.date].push(c);
    });
    return map;
  }, [filteredEvents, colors.primary]);

  const selectedEvents = useMemo(
    () => filteredEvents.filter(e => e.date === selectedDate).sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [filteredEvents, selectedDate],
  );

  const upcomingEvents = useMemo(
    () => [...filteredEvents]
      .filter(e => e.date >= dayjs().format('YYYY-MM-DD'))
      .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime)),
    [filteredEvents],
  );

  const today = dayjs().format('YYYY-MM-DD');
  const innerWidth = isTablet ? Math.min(contentWidth, width) : width;

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.inner, { width: innerWidth, alignSelf: isTablet ? 'center' : undefined }]}>

          {/* ── Page heading ── */}
          <View style={[styles.pageHead, { paddingHorizontal: hPad }]}>
            <Text style={[styles.pageTitle, { color: colors.foreground, fontSize: fs(28) }]}>Program</Text>
          </View>

          {/* ── Category filter ── */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScroll}
            contentContainerStyle={[styles.filterContent, { paddingHorizontal: hPad }]}
          >
            {CATEGORY_FILTERS.map(f => {
              const isActive = categoryFilter === f.key;
              return (
                <Pressable
                  key={f.key}
                  onPress={() => setCategoryFilter(f.key)}
                  style={({ pressed }) => [
                    styles.filterChip,
                    {
                      backgroundColor: isActive ? colors.foreground : colors.surface,
                      borderColor: isActive ? colors.foreground : colors.border,
                    },
                    pressed && { opacity: 0.7 },
                  ]}
                >
                  <Text style={[styles.filterChipText, {
                    color: isActive ? colors.background : colors.muted,
                    fontSize: fs(13),
                  }]}>
                    {f.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* ── Calendar card ── */}
          <View style={[
            styles.calendarCard,
            {
              marginHorizontal: hPad,
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}>
            {/* Month nav */}
            <View style={styles.monthNav}>
              <Pressable
                onPress={() => setCurrentMonth(m => m.subtract(1, 'month'))}
                style={({ pressed }) => [
                  styles.navBtn,
                  { backgroundColor: colors.background },
                  pressed && { opacity: 0.6 },
                ]}
              >
                <IconSymbol name="chevron.left" size={fs(16)} color={colors.foreground} />
              </Pressable>
              <Text style={[styles.monthLabel, { color: colors.foreground, fontSize: fs(15) }]}>
                {currentMonth.format('MMMM YYYY')}
              </Text>
              <Pressable
                onPress={() => setCurrentMonth(m => m.add(1, 'month'))}
                style={({ pressed }) => [
                  styles.navBtn,
                  { backgroundColor: colors.background },
                  pressed && { opacity: 0.6 },
                ]}
              >
                <IconSymbol name="chevron.right" size={fs(16)} color={colors.foreground} />
              </Pressable>
            </View>

            {/* Day-of-week headers */}
            <View style={styles.weekRow}>
              {DAYS_OF_WEEK.map(d => (
                <Text key={d} style={[styles.weekDay, { color: colors.muted, fontSize: fs(11), width: cellSize }]}>
                  {d}
                </Text>
              ))}
            </View>

            {/* Calendar grid */}
            <View style={styles.grid}>
              {calendarDays.map(({ date, inMonth }, i) => {
                const isToday = date === today;
                const isSelected = date === selectedDate;
                const dots = eventDateMap[date] ?? [];
                return (
                  <Pressable
                    key={i}
                    onPress={() => inMonth && setSelectedDate(date)}
                    style={({ pressed }) => [
                      styles.dayCell,
                      {
                        width: cellSize,
                        height: cellSize,
                        borderRadius: Math.floor(cellSize * 0.35),
                      },
                      isSelected && { backgroundColor: colors.foreground },
                      isToday && !isSelected && { borderWidth: 1.5, borderColor: colors.foreground },
                      pressed && inMonth && { opacity: 0.6 },
                    ]}
                  >
                    <Text style={[
                      styles.dayNum,
                      {
                        color: !inMonth ? colors.muted : isSelected ? colors.background : colors.foreground,
                        opacity: inMonth ? 1 : 0.55,
                        fontSize: fs(13),
                      },
                    ]}>
                      {dayjs(date).date()}
                    </Text>
                    {dots.length > 0 && inMonth && (
                      <View style={styles.dotsRow}>
                        {dots.slice(0, 3).map((c, di) => (
                          <View
                            key={di}
                            style={[
                              styles.eventDot,
                              { backgroundColor: isSelected ? 'rgba(255,255,255,0.7)' : c },
                            ]}
                          />
                        ))}
                      </View>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* ── Selected day events ── */}
          <View style={[styles.section, { paddingHorizontal: hPad }]}>
            <Text style={[styles.sectionLabel, { color: colors.muted, fontSize: fs(11) }]}>
              {dayjs(selectedDate).format('dddd, MMMM D').toUpperCase()}
            </Text>
            {selectedEvents.length === 0 ? (
              <View style={styles.emptyDay}>
                <Text style={[styles.emptyDayText, { color: colors.muted, fontSize: fs(14) }]}>
                  No events on this day.
                </Text>
              </View>
            ) : (
              <View style={styles.eventList}>
                {selectedEvents.map(event => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onPress={() => router.push(`/event/${event.id}` as any)}
                  />
                ))}
              </View>
            )}
          </View>

          {/* ── All upcoming ── */}
          <View style={[styles.section, { paddingHorizontal: hPad }]}>
            <Text style={[styles.sectionLabel, { color: colors.muted, fontSize: fs(11) }]}>
              UPCOMING{categoryFilter !== 'all' ? ` · ${CATEGORY_FILTERS.find(f => f.key === categoryFilter)?.label?.toUpperCase()}` : ''}
            </Text>
            {upcomingEvents.length === 0 ? (
              <EmptyState
                icon="calendar"
                title="No upcoming events"
                description={categoryFilter !== 'all' ? 'No events in this category.' : 'Check back later for new events.'}
              />
            ) : (
              <View style={styles.eventList}>
                {upcomingEvents.map(event => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onPress={() => router.push(`/event/${event.id}` as any)}
                  />
                ))}
              </View>
            )}
          </View>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {},
  inner: {},
  pageHead: { paddingTop: 20, paddingBottom: 12 },
  pageTitle: { fontWeight: '700', letterSpacing: -0.5 },
  filterScroll: { flexGrow: 0 },
  filterContent: { paddingBottom: 16, gap: 8 },
  filterChip: {
    paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, borderWidth: StyleSheet.hairlineWidth,
  },
  filterChipText: { fontWeight: '500' },
  calendarCard: {
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    marginBottom: 24,
    paddingBottom: 8,
  },
  monthNav: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 14, paddingVertical: 12,
  },
  navBtn: { width: 32, height: 32, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  monthLabel: { fontWeight: '600', letterSpacing: -0.2 },
  weekRow: { flexDirection: 'row', paddingHorizontal: 0, paddingBottom: 4 },
  weekDay: { textAlign: 'center', fontWeight: '600', letterSpacing: 0.3 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  dayNum: { fontWeight: '500' },
  dotsRow: { flexDirection: 'row', gap: 2 },
  eventDot: { width: 4, height: 4, borderRadius: 2 },
  section: { marginBottom: 24 },
  sectionLabel: { fontWeight: '600', letterSpacing: 0.8, marginBottom: 12 },
  emptyDay: { paddingVertical: 8 },
  emptyDayText: {},
  eventList: { gap: 0 },
});
