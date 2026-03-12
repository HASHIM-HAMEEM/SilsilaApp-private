import React, { useState } from 'react';
import { ScrollView, View, Text, Alert, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { StatusBadge } from '@/components/ui/status-badge';
import { DetailItem } from '@/components/ui/detail-item';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import { useToast } from '@/components/ui/toast';
import { BOOKING_CONFIG } from '@/constants/config';
import dayjs from 'dayjs';

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuthStore();
  const { bookings, slots, cancelBooking } = useAppDataStore();
  const { showToast } = useToast();
  const [canceling, setCanceling] = useState(false);

  const booking = bookings.find(b => b.id === id);
  const slot = booking ? slots.find(s => s.id === booking.slotId) : undefined;

  if (!booking) {
    return (
      <ScreenContainer>
        <PageHeader title="Booking Details" showBack />
        <EmptyState icon="calendar" title="Booking not found" />
      </ScreenContainer>
    );
  }

  const canCancel = booking.status === 'pending' || booking.status === 'approved';
  const isAdmin = user?.role === 'admin';

  const handleCancel = () => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this appointment?',
      [
        { text: 'Keep Booking', style: 'cancel' },
        {
          text: 'Cancel Booking',
          style: 'destructive',
          onPress: async () => {
            setCanceling(true);
            cancelBooking(booking.id, isAdmin ? 'admin' : 'user');
            showToast('Booking cancelled.', 'info');
            router.back();
          },
        },
      ]
    );
  };

  return (
    <ScreenContainer>
      <PageHeader title="Booking Details" showBack />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Status */}
        <View style={styles.statusRow}>
          <StatusBadge status={booking.status} />
          <Text style={[styles.bookingId, { color: colors.muted }]}>#{booking.id.slice(-6).toUpperCase()}</Text>
        </View>

        {/* Appointment details */}
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {slot && (
            <>
              <DetailItem label="Date" value={dayjs(slot.date).format('dddd, MMMM D, YYYY')} />
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <DetailItem label="Time" value={`${slot.startTime} – ${slot.endTime}`} />
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
            </>
          )}
          <DetailItem label="Name" value={booking.fullName} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <DetailItem label="Email" value={booking.email} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <DetailItem label="Phone" value={booking.phone} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <DetailItem label="Reason" value={booking.reason} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <DetailItem label="Submitted" value={dayjs(booking.createdAt).format('MMM D, YYYY [at] h:mm A')} />
        </View>

        {/* Admin note */}
        {booking.adminNote && (
          <View style={[styles.adminNote, { backgroundColor: colors.surface2, borderColor: colors.border }]}>
            <Text style={[styles.adminNoteLabel, { color: colors.muted }]}>NOTE FROM ADMIN</Text>
            <Text style={[styles.adminNoteText, { color: colors.foreground }]}>{booking.adminNote}</Text>
          </View>
        )}

        {/* Cancel button */}
        {canCancel && (
          <View style={styles.actions}>
            <Button
              label="Cancel Booking"
              onPress={handleCancel}
              variant="destructive"
              loading={canceling}
              fullWidth
            />
          </View>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
  statusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  bookingId: { fontSize: 13, fontWeight: '500' },
  card: { marginHorizontal: 20, borderRadius: 14, borderWidth: 1, paddingHorizontal: 16, marginBottom: 16 },
  divider: { height: 0.5 },
  adminNote: { marginHorizontal: 20, borderRadius: 12, padding: 14, borderWidth: 1, gap: 6, marginBottom: 16 },
  adminNoteLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.5 },
  adminNoteText: { fontSize: 14, lineHeight: 20 },
  actions: { paddingHorizontal: 20 },
  bottomSpacer: { height: 16 },
});
