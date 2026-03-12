import React, { useState } from 'react';
import { ScrollView, View, Text, Pressable, FlatList, TextInput, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeader } from '@/components/ui/section-header';
import { BookingCard } from '@/components/ui/booking-card';
import { StatusBadge } from '@/components/ui/status-badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import { useToast } from '@/components/ui/toast';
import type { Booking } from '@/types';
import dayjs from 'dayjs';

type AdminTab = 'bookings' | 'slots' | 'events';

export default function AdminScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuthStore();
  const { bookings, slots, events, approveBooking, rejectBooking, cancelBooking, createSlot, deleteSlot } = useAppDataStore();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<AdminTab>('bookings');
  const [rejectNote, setRejectNote] = useState('');
  const [rejectingId, setRejectingId] = useState<string | null>(null);

  // Guard: only admin can access
  if (!user || user.role !== 'admin') {
    return (
      <ScreenContainer>
        <PageHeader title="Admin" showBack />
        <EmptyState icon="lock.fill" title="Access Denied" description="You don't have permission to view this area." />
      </ScreenContainer>
    );
  }

  const pendingBookings = bookings.filter(b => b.status === 'pending').sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const allBookings = [...bookings].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const upcomingSlots = slots.filter(s => s.date >= dayjs().format('YYYY-MM-DD')).sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));

  const handleApprove = (bookingId: string) => {
    approveBooking(bookingId);
    showToast('Booking approved!', 'success');
  };

  const handleReject = (bookingId: string) => {
    if (!rejectNote.trim()) {
      showToast('Please provide a reason for rejection.', 'error');
      return;
    }
    rejectBooking(bookingId, rejectNote.trim());
    setRejectingId(null);
    setRejectNote('');
    showToast('Booking rejected.', 'info');
  };

  const handleDeleteSlot = (slotId: string) => {
    Alert.alert('Delete Slot', 'Are you sure you want to delete this time slot?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { deleteSlot(slotId); showToast('Slot deleted.', 'info'); } },
    ]);
  };

  const handleCreateSlot = () => {
    // Create a slot for tomorrow at 10:00 AM as demo
    const tomorrow = dayjs().add(1, 'day').format('YYYY-MM-DD');
    createSlot({
      date: tomorrow,
      startTime: '10:00',
      endTime: '11:00',
      isAvailable: true,
      isBlocked: false,
      createdBy: user.id,
    });
    showToast('New slot created for tomorrow at 10:00 AM.', 'success');
  };

  const TABS: Array<{ key: AdminTab; label: string; count?: number }> = [
    { key: 'bookings', label: 'Bookings', count: pendingBookings.length },
    { key: 'slots', label: 'Slots' },
    { key: 'events', label: 'Events' },
  ];

  return (
    <ScreenContainer>
      <PageHeader title="Admin Dashboard" showBack />

      {/* Stats row */}
      <View style={styles.statsRow}>
        {[
          { label: 'Pending', value: pendingBookings.length, color: colors.warning },
          { label: 'Total Bookings', value: allBookings.length, color: colors.primary },
          { label: 'Slots Available', value: upcomingSlots.filter(s => s.isAvailable).length, color: colors.success },
        ].map(stat => (
          <View key={stat.label} style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
            <Text style={[styles.statLabel, { color: colors.muted }]}>{stat.label}</Text>
          </View>
        ))}
      </View>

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
            <Text style={[styles.tabLabel, { color: activeTab === tab.key ? colors.primary : colors.muted }]}>
              {tab.label}
              {tab.count ? ` (${tab.count})` : ''}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Bookings tab */}
        {activeTab === 'bookings' && (
          <View style={styles.section}>
            {pendingBookings.length > 0 && (
              <>
                <SectionHeader title="Pending Approval" />
                {pendingBookings.map(booking => {
                  const slot = slots.find(s => s.id === booking.slotId);
                  return (
                    <View key={booking.id} style={[styles.bookingItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                      <BookingCard booking={booking} slot={slot} onPress={() => router.push(`/booking/${booking.id}` as any)} />
                      {rejectingId === booking.id ? (
                        <View style={styles.rejectForm}>
                          <TextInput
                            value={rejectNote}
                            onChangeText={setRejectNote}
                            placeholder="Reason for rejection…"
                            placeholderTextColor={colors.muted}
                            multiline
                            style={[styles.rejectInput, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]}
                          />
                          <View style={styles.rejectActions}>
                            <Button label="Cancel" onPress={() => { setRejectingId(null); setRejectNote(''); }} variant="ghost" />
                            <Button label="Reject" onPress={() => handleReject(booking.id)} variant="destructive" />
                          </View>
                        </View>
                      ) : (
                        <View style={styles.adminActions}>
                          <Button label="Approve" onPress={() => handleApprove(booking.id)} variant="primary" />
                          <Button label="Reject" onPress={() => setRejectingId(booking.id)} variant="destructive" />
                        </View>
                      )}
                    </View>
                  );
                })}
              </>
            )}

            <SectionHeader title="All Bookings" />
            {allBookings.length === 0 ? (
              <EmptyState icon="calendar" title="No bookings yet" />
            ) : (
              allBookings.map(booking => {
                const slot = slots.find(s => s.id === booking.slotId);
                return (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    slot={slot}
                    onPress={() => router.push(`/booking/${booking.id}` as any)}
                  />
                );
              })
            )}
          </View>
        )}

        {/* Slots tab */}
        {activeTab === 'slots' && (
          <View style={styles.section}>
            <View style={styles.slotActions}>
              <Button label="+ Add Slot (Tomorrow 10 AM)" onPress={handleCreateSlot} fullWidth />
            </View>
            {upcomingSlots.length === 0 ? (
              <EmptyState icon="clock" title="No upcoming slots" description="Create time slots for users to book." />
            ) : (
              upcomingSlots.map(slot => (
                <View key={slot.id} style={[styles.slotRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <View>
                    <Text style={[styles.slotDate, { color: colors.foreground }]}>
                      {dayjs(slot.date).format('ddd, MMM D, YYYY')}
                    </Text>
                    <Text style={[styles.slotTime, { color: colors.muted }]}>
                      {slot.startTime} – {slot.endTime}
                    </Text>
                  </View>
                  <View style={styles.slotRight}>
                    <View style={[styles.slotStatus, { backgroundColor: slot.isAvailable && !slot.isBlocked ? '#DCFCE7' : '#FEE2E2' }]}>
                      <Text style={{ fontSize: 11, fontWeight: '600', color: slot.isAvailable && !slot.isBlocked ? '#15803D' : '#B91C1C' }}>
                        {slot.isAvailable && !slot.isBlocked ? 'Available' : 'Booked'}
                      </Text>
                    </View>
                    <Pressable
                      onPress={() => handleDeleteSlot(slot.id)}
                      style={({ pressed }) => [styles.deleteBtn, pressed && { opacity: 0.6 }]}
                    >
                      <IconSymbol name="trash" size={16} color={colors.error} />
                    </Pressable>
                  </View>
                </View>
              ))
            )}
          </View>
        )}

        {/* Events tab */}
        {activeTab === 'events' && (
          <View style={styles.section}>
            {events.length === 0 ? (
              <EmptyState icon="calendar" title="No events" />
            ) : (
              events.map(event => (
                <Pressable
                  key={event.id}
                  onPress={() => router.push(`/event/${event.id}` as any)}
                  style={({ pressed }) => [
                    styles.eventRow,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    pressed && { opacity: 0.75 },
                  ]}
                >
                  <View style={styles.eventInfo}>
                    <Text style={[styles.eventTitle, { color: colors.foreground }]}>{event.title}</Text>
                    <Text style={[styles.eventDate, { color: colors.muted }]}>
                      {dayjs(event.date).format('MMM D, YYYY')} · {event.startTime}
                    </Text>
                  </View>
                  <View style={[styles.slotStatus, { backgroundColor: event.status === 'upcoming' ? '#EFF6FF' : '#F0FDF4' }]}>
                    <Text style={{ fontSize: 11, fontWeight: '600', color: event.status === 'upcoming' ? '#1D4ED8' : '#15803D' }}>{event.status}</Text>
                  </View>
                </Pressable>
              ))
            )}
          </View>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  statsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 20, paddingVertical: 12 },
  statCard: { flex: 1, padding: 12, borderRadius: 12, borderWidth: 1, alignItems: 'center', gap: 4 },
  statValue: { fontSize: 22, fontWeight: '700' },
  statLabel: { fontSize: 11, textAlign: 'center' },
  tabBar: { flexDirection: 'row', borderBottomWidth: 0.5 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabLabel: { fontSize: 13, fontWeight: '600' },
  scroll: { paddingBottom: 32 },
  section: { paddingHorizontal: 20, paddingTop: 8 },
  bookingItem: { borderRadius: 14, borderWidth: 1, padding: 4, marginBottom: 12, overflow: 'hidden' },
  adminActions: { flexDirection: 'row', gap: 10, padding: 12 },
  rejectForm: { padding: 12, gap: 10 },
  rejectInput: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 14, minHeight: 80, textAlignVertical: 'top' },
  rejectActions: { flexDirection: 'row', gap: 10, justifyContent: 'flex-end' },
  slotActions: { marginBottom: 12 },
  slotRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  slotDate: { fontSize: 14, fontWeight: '600' },
  slotTime: { fontSize: 13, marginTop: 2 },
  slotRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  slotStatus: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  deleteBtn: { padding: 6 },
  eventRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  eventInfo: { flex: 1 },
  eventTitle: { fontSize: 14, fontWeight: '600' },
  eventDate: { fontSize: 12, marginTop: 2 },
  bottomSpacer: { height: 16 },
});
