import React, { useState, useMemo } from 'react';
import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { BookingCard } from '@/components/ui/booking-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import type { BookingStatus } from '@/types';
import dayjs from 'dayjs';

type Tab = 'upcoming' | 'pending' | 'past' | 'canceled';

const TABS: Array<{ key: Tab; label: string }> = [
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'pending', label: 'Pending' },
  { key: 'past', label: 'Past' },
  { key: 'canceled', label: 'Canceled' },
];

const CANCELED_STATUSES: BookingStatus[] = ['cancelled_by_user', 'cancelled_by_admin', 'rejected'];

export default function MyAppointmentsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuthStore();
  const { bookings, slots, getBookingsForUser } = useAppDataStore();
  const [activeTab, setActiveTab] = useState<Tab>('upcoming');

  const userBookings = user ? getBookingsForUser(user.id) : [];
  const today = dayjs().format('YYYY-MM-DD');

  const filteredBookings = useMemo(() => {
    return userBookings.filter(b => {
      const slot = slots.find(s => s.id === b.slotId);
      const slotDate = slot?.date ?? '';
      switch (activeTab) {
        case 'upcoming':
          return b.status === 'approved' && slotDate >= today;
        case 'pending':
          return b.status === 'pending';
        case 'past':
          return b.status === 'completed' || (b.status === 'approved' && slotDate < today);
        case 'canceled':
          return CANCELED_STATUSES.includes(b.status);
        default:
          return false;
      }
    }).sort((a, b) => {
      const slotA = slots.find(s => s.id === a.slotId);
      const slotB = slots.find(s => s.id === b.slotId);
      return (slotA?.date ?? '').localeCompare(slotB?.date ?? '');
    });
  }, [userBookings, activeTab, slots, today]);

  const emptyMessages: Record<Tab, { title: string; description: string }> = {
    upcoming: { title: 'No upcoming appointments', description: 'Your approved upcoming appointments will appear here.' },
    pending: { title: 'No pending requests', description: 'Appointment requests awaiting approval will appear here.' },
    past: { title: 'No past appointments', description: 'Your completed appointments will appear here.' },
    canceled: { title: 'No canceled appointments', description: 'Canceled or rejected appointments will appear here.' },
  };

  return (
    <ScreenContainer>
      <PageHeader title="My Appointments" showBack />

      {/* Tabs */}
      <View style={[styles.tabBar, { borderBottomColor: colors.border }]}>
        {TABS.map(tab => (
          <Pressable
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={({ pressed }) => [
              styles.tab,
              activeTab === tab.key && { borderBottomColor: colors.primary, borderBottomWidth: 2 },
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text style={[
              styles.tabLabel,
              { color: activeTab === tab.key ? colors.primary : colors.muted },
            ]}>
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {filteredBookings.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyState
            icon="calendar.badge.clock"
            title={emptyMessages[activeTab].title}
            description={emptyMessages[activeTab].description}
            actionLabel={activeTab === 'upcoming' || activeTab === 'pending' ? 'Book a Time' : undefined}
            onAction={() => router.push('/(tabs)/book' as any)}
          />
        </View>
      ) : (
        <FlatList
          data={filteredBookings}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const slot = slots.find(s => s.id === item.slotId);
            return (
              <BookingCard
                booking={item}
                slot={slot}
                onPress={() => router.push(`/booking/${item.id}` as any)}
              />
            );
          }}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: { flexDirection: 'row', borderBottomWidth: 0.5 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabLabel: { fontSize: 13, fontWeight: '600' },
  list: { padding: 20 },
  emptyWrap: { flex: 1, justifyContent: 'center' },
});
