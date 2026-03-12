import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { EventCard } from '@/components/ui/event-card';
import { EmptyState } from '@/components/ui/empty-state';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';
import dayjs from 'dayjs';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarScreen() {
  const router = useRouter();
  const colors = useColors();
  const { events } = useAppDataStore();
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [currentMonth, setCurrentMonth] = useState(dayjs().startOf('month'));

  // Build calendar grid
  const calendarDays = useMemo(() => {
    const start = currentMonth.startOf('month');
    const end = currentMonth.endOf('month');
    const days: Array<{ date: string; inMonth: boolean }> = [];

    // Pad start
    for (let i = 0; i < start.day(); i++) {
      days.push({ date: start.subtract(start.day() - i, 'day').format('YYYY-MM-DD'), inMonth: false });
    }
    // Month days
    for (let d = 1; d <= end.date(); d++) {
      days.push({ date: currentMonth.date(d).format('YYYY-MM-DD'), inMonth: true });
    }
    // Pad end
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({ date: end.add(i, 'day').format('YYYY-MM-DD'), inMonth: false });
    }
    return days;
  }, [currentMonth]);

  // Event dates set for dot indicators
  const eventDates = useMemo(() => new Set(events.map(e => e.date)), [events]);

  // Events for selected date
  const selectedEvents = useMemo(
    () => events.filter(e => e.date === selectedDate).sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [events, selectedDate]
  );

  const today = dayjs().format('YYYY-MM-DD');

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <PageHeader title="Program" />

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
            <EmptyState
              icon="calendar"
              title="No events"
              description="There are no events scheduled for this day."
            />
          ) : (
            <View style={styles.eventsList}>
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

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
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
  eventsTitle: { fontSize: 17, fontWeight: '700', marginBottom: 16 },
  eventsList: {},
  bottomSpacer: { height: 16 },
});
