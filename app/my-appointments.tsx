import React, { useState, useMemo } from 'react';
import { useResponsive } from '@/hooks/use-responsive';
import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { BookingCard } from '@/components/ui/booking-card';
import { EmptyState } from '@/components/ui/empty-state';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import type { BookingStatus } from '@/types';
import dayjs from 'dayjs';

type Tab = 'upcoming' | 'pending' | 'past' | 'canceled';

const TABS: Array<{ key: Tab; label: string }> = [
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'pending',  label: 'Pending' },
  { key: 'past',     label: 'Past' },
  { key: 'canceled', label: 'Canceled' },
];

const CANCELED_STATUSES: BookingStatus[] = ['cancelled_by_user', 'cancelled_by_admin', 'rejected'];

const EMPTY_MESSAGES: Record<Tab, { title: string; description: string }> = {
  upcoming: { title: 'No upcoming appointments', description: 'Your approved upcoming appointments will appear here.' },
  pending:  { title: 'No pending requests',       description: 'Appointment requests awaiting approval will appear here.' },
  past:     { title: 'No past appointments',      description: 'Your completed appointments will appear here.' },
  canceled: { title: 'No canceled appointments',  description: 'Canceled or rejected appointments will appear here.' },
};

export default function MyAppointmentsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuthStore();
  const { slots, bookings, getBookingsForUser } = useAppDataStore();
  const [activeTab, setActiveTab] = useState<Tab>('pending');
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();
  const innerWidth = isTablet ? Math.min(contentWidth, width) : width;

  const isAdmin = user?.role === 'admin';
  // Admin sees all bookings; regular users see only their own
  const userBookings = isAdmin ? bookings : (user ? getBookingsForUser(user.id) : []);
  const today = dayjs().format('YYYY-MM-DD');

  const tabCounts = useMemo(() => {
    const counts: Record<Tab, number> = { upcoming: 0, pending: 0, past: 0, canceled: 0 };
    userBookings.forEach(b => {
      const slot = slots.find(s => s.id === b.slotId);
      const slotDate = slot?.date ?? '';
      if (b.status === 'approved' && slotDate >= today) counts.upcoming++;
      else if (b.status === 'pending') counts.pending++;
      else if (b.status === 'completed' || (b.status === 'approved' && slotDate < today)) counts.past++;
      else if (CANCELED_STATUSES.includes(b.status)) counts.canceled++;
    });
    return counts;
  }, [userBookings, slots, today]);

  const filteredBookings = useMemo(() => {
    return userBookings.filter(b => {
      const slot = slots.find(s => s.id === b.slotId);
      const slotDate = slot?.date ?? '';
      switch (activeTab) {
        case 'upcoming': return b.status === 'approved' && slotDate >= today;
        case 'pending':  return b.status === 'pending';
        case 'past':     return b.status === 'completed' || (b.status === 'approved' && slotDate < today);
        case 'canceled': return CANCELED_STATUSES.includes(b.status);
        default: return false;
      }
    }).sort((a, b) => {
      const slotA = slots.find(s => s.id === a.slotId);
      const slotB = slots.find(s => s.id === b.slotId);
      return (slotA?.date ?? '').localeCompare(slotB?.date ?? '');
    });
  }, [userBookings, activeTab, slots, today]);

  return (
    <ScreenContainer>
      <View style={{ width: innerWidth, alignSelf: isTablet ? 'center' : undefined, flex: 1 }}>
      {/* ── Header ── */}
      <View style={[styles.header, { paddingHorizontal: hPad }]}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
        >
          <IconSymbol name="chevron.left" size={fs(16)} color={colors.primary} />
          <Text style={[styles.backText, { color: colors.primary, fontSize: fs(14) }]}>Back</Text>
        </Pressable>
      </View>

      <View style={[styles.pageHead, { paddingHorizontal: hPad }]}>
        <Text style={[styles.pageTitle, { color: colors.foreground, fontSize: fs(28) }]}>
          {isAdmin ? 'All Mulaqat' : 'My Mulaqat'}
        </Text>
        {isAdmin && (
          <Text style={[styles.adminSubtitle, { color: colors.muted, fontSize: fs(13) }]}>
            All mureedeen bookings
          </Text>
        )}
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border, marginHorizontal: hPad }]} />

      {/* ── Tab bar — Notion-style underline tabs ── */}
      <View style={[styles.tabBar, { borderBottomColor: colors.border, paddingHorizontal: hPad }]}>
        {TABS.map(tab => {
          const isActive = activeTab === tab.key;
          const count = tabCounts[tab.key];
          return (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={({ pressed }) => [
                styles.tab,
                isActive && [styles.tabActive, { borderBottomColor: colors.foreground }],
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text style={[styles.tabLabel, { color: isActive ? colors.foreground : colors.muted, fontSize: fs(13) }]}>
                {tab.label}
              </Text>
              {count > 0 && (
                <View style={[
                  styles.tabBadge,
                  { backgroundColor: isActive ? colors.foreground : colors.surface2 },
                ]}>
                  <Text style={[styles.tabBadgeText, { color: isActive ? colors.background : colors.muted }]}>
                    {count}
                  </Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>

      {filteredBookings.length === 0 ? (
        <View style={[styles.emptyWrap, { paddingHorizontal: hPad }]}>
          <EmptyState
            icon="calendar.badge.clock"
            title={EMPTY_MESSAGES[activeTab].title}
            description={EMPTY_MESSAGES[activeTab].description}
            actionLabel={activeTab === 'upcoming' || activeTab === 'pending' ? 'Book a Time' : undefined}
            onAction={() => router.push('/(tabs)/book' as any)}
          />
        </View>
      ) : (
        <FlatList
          data={filteredBookings}
          keyExtractor={item => item.id}
          contentContainerStyle={[styles.list, { paddingHorizontal: hPad, paddingBottom: 40 }]}
          showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
            const slot = slots.find(s => s.id === item.slotId);
            return (
              <BookingCard
                booking={item}
                slot={slot}
                showUser={isAdmin}
                onPress={() => router.push(`/booking/${item.id}` as any)}
              />
            );
          }}
        />
      )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 16, paddingBottom: 4,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backText: { fontWeight: '500' },

  pageHead: { paddingTop: 8, paddingBottom: 12 },
  pageTitle: { fontWeight: '700', letterSpacing: -0.5 },
  adminSubtitle: { marginTop: 2 },

  divider: { height: StyleSheet.hairlineWidth, marginBottom: 0 },

  // Tab bar — Notion-style
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  tab: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingVertical: 12, paddingHorizontal: 2, marginRight: 20,
    borderBottomWidth: 2, borderBottomColor: 'transparent',
  },
  tabActive: {},
  tabLabel: { fontWeight: '600' },
  tabBadge: {
    minWidth: 18, height: 18, borderRadius: 9,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4,
  },
  tabBadgeText: { fontSize: 10, fontWeight: '700' },

  list: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 },
  emptyWrap: { flex: 1, justifyContent: 'center' },
});
