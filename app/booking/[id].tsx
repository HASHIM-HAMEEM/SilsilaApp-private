import React, { useState } from 'react';
import { ScrollView, View, Text, Alert, TextInput, StyleSheet } from 'react-native';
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
import dayjs from 'dayjs';

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuthStore();
  const { bookings, slots, cancelBooking, approveBooking, rejectBooking, sendNotificationToUser } = useAppDataStore();
  const { showToast } = useToast();

  const [canceling, setCanceling] = useState(false);
  const [approving, setApproving] = useState(false);
  const [rejectNote, setRejectNote] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [cancelNote, setCancelNote] = useState('');
  const [showCancelForm, setShowCancelForm] = useState(false);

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

  const isAdmin = user?.role === 'admin';
  const isPending = booking.status === 'pending';
  const isApproved = booking.status === 'approved';
  const canAdminAct = isAdmin && (isPending || isApproved);
  const canUserCancel = !isAdmin && (isPending || isApproved);

  const slotDateStr = slot ? dayjs(slot.date).format('dddd, MMMM D, YYYY') : '';
  const slotTimeStr = slot ? `${slot.startTime} – ${slot.endTime}` : '';

  // ── Admin: Approve ──────────────────────────────────────────────────────────
  const handleApprove = () => {
    Alert.alert('Approve Booking', `Approve Mulaqat for ${booking.fullName}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Approve',
        onPress: async () => {
          setApproving(true);
          try {
            await approveBooking(booking.id);
            await sendNotificationToUser(booking.userId, {
              title: 'Mulaqat Approved',
              body: `Your Mulaqat on ${slotDateStr} at ${slotTimeStr} has been approved. Jazakallah Khair.`,
              type: 'booking_approved',
            });
            showToast('Booking approved and user notified.', 'success');
            router.back();
          } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to approve the booking.';
            showToast(message, 'error');
          } finally {
            setApproving(false);
          }
        },
      },
    ]);
  };

  // ── Admin: Reject ───────────────────────────────────────────────────────────
  const handleReject = async () => {
    if (!rejectNote.trim()) {
      showToast('Please provide a rejection reason.', 'error');
      return;
    }
    try {
      await rejectBooking(booking.id, rejectNote.trim());
      await sendNotificationToUser(booking.userId, {
        title: 'Mulaqat Request Declined',
        body: `Your Mulaqat request has been declined. Reason: ${rejectNote.trim()}`,
        type: 'booking_rejected',
      });
      showToast('Booking rejected and user notified.', 'info');
      setShowRejectForm(false);
      setRejectNote('');
      router.back();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to reject the booking.';
      showToast(message, 'error');
    }
  };

  // ── Admin: Cancel ───────────────────────────────────────────────────────────
  const handleAdminCancel = async () => {
    if (!cancelNote.trim()) {
      showToast('Please provide a cancellation reason.', 'error');
      return;
    }
    try {
      await cancelBooking(booking.id, 'admin', cancelNote.trim());
      await sendNotificationToUser(booking.userId, {
        title: 'Mulaqat Cancelled',
        body: `Your Mulaqat on ${slotDateStr} has been cancelled by admin. Note: ${cancelNote.trim()}`,
        type: 'booking_cancelled',
      });
      showToast('Booking cancelled and user notified.', 'info');
      setShowCancelForm(false);
      setCancelNote('');
      router.back();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to cancel the booking.';
      showToast(message, 'error');
    }
  };

  // ── User: Cancel ────────────────────────────────────────────────────────────
  const handleUserCancel = () => {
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
            try {
              await cancelBooking(booking.id, 'user');
              showToast('Booking cancelled.', 'info');
              router.back();
            } catch (error) {
              const message = error instanceof Error ? error.message : 'Failed to cancel the booking.';
              showToast(message, 'error');
            } finally {
              setCanceling(false);
            }
          },
        },
      ]
    );
  };

  return (
    <ScreenContainer>
      <PageHeader title="Booking Details" showBack />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Status row */}
        <View style={styles.statusRow}>
          <StatusBadge status={booking.status} />
          <Text style={[styles.bookingId, { color: colors.muted }]}>#{booking.id.slice(-6).toUpperCase()}</Text>
        </View>

        {/* Appointment details card */}
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {slot && (
            <>
              <DetailItem label="Date" value={slotDateStr} />
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <DetailItem label="Time" value={slotTimeStr} />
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
        {booking.adminNote ? (
          <View style={[styles.adminNote, { backgroundColor: colors.surface2, borderColor: colors.border }]}>
            <Text style={[styles.adminNoteLabel, { color: colors.muted }]}>NOTE FROM ADMIN</Text>
            <Text style={[styles.adminNoteText, { color: colors.foreground }]}>{booking.adminNote}</Text>
          </View>
        ) : null}

        {/* ── ADMIN ACTIONS ── */}
        {isAdmin && canAdminAct && !showRejectForm && !showCancelForm && (
          <View style={styles.adminActions}>
            {isPending && (
              <Button label="Approve" onPress={handleApprove} variant="primary" loading={approving} fullWidth />
            )}
            {isPending && (
              <Button label="Reject" onPress={() => setShowRejectForm(true)} variant="destructive" fullWidth />
            )}
            {(isPending || isApproved) && (
              <Button label="Cancel Booking" onPress={() => setShowCancelForm(true)} variant="ghost" fullWidth />
            )}
          </View>
        )}

        {/* Admin: Reject form */}
        {isAdmin && showRejectForm && (
          <View style={[styles.noteForm, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.noteFormLabel, { color: colors.foreground }]}>Reason for Rejection</Text>
            <TextInput
              value={rejectNote}
              onChangeText={setRejectNote}
              placeholder="Explain why this request is being declined…"
              placeholderTextColor={colors.muted}
              multiline
              numberOfLines={3}
              style={[styles.noteInput, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]}
            />
            <View style={styles.noteActions}>
              <Button label="Back" onPress={() => { setShowRejectForm(false); setRejectNote(''); }} variant="ghost" size="sm" />
              <Button label="Confirm Reject" onPress={handleReject} variant="destructive" size="sm" />
            </View>
          </View>
        )}

        {/* Admin: Cancel form */}
        {isAdmin && showCancelForm && (
          <View style={[styles.noteForm, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.noteFormLabel, { color: colors.foreground }]}>Reason for Cancellation</Text>
            <TextInput
              value={cancelNote}
              onChangeText={setCancelNote}
              placeholder="Explain why this appointment is being cancelled…"
              placeholderTextColor={colors.muted}
              multiline
              numberOfLines={3}
              style={[styles.noteInput, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]}
            />
            <View style={styles.noteActions}>
              <Button label="Back" onPress={() => { setShowCancelForm(false); setCancelNote(''); }} variant="ghost" size="sm" />
              <Button label="Confirm Cancel" onPress={handleAdminCancel} variant="destructive" size="sm" />
            </View>
          </View>
        )}

        {/* ── USER CANCEL ── */}
        {canUserCancel && (
          <View style={styles.actions}>
            <Button
              label="Cancel Booking"
              onPress={handleUserCancel}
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
  statusRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 12,
  },
  bookingId: { fontSize: 13, fontWeight: '500' },
  card: { marginHorizontal: 20, borderRadius: 14, borderWidth: 1, paddingHorizontal: 16, marginBottom: 16 },
  divider: { height: 0.5 },
  adminNote: { marginHorizontal: 20, borderRadius: 12, padding: 14, borderWidth: 1, gap: 6, marginBottom: 16 },
  adminNoteLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.5 },
  adminNoteText: { fontSize: 14, lineHeight: 20 },
  adminActions: { paddingHorizontal: 20, gap: 10, marginBottom: 16 },
  noteForm: { marginHorizontal: 20, borderRadius: 12, padding: 16, borderWidth: 1, gap: 12, marginBottom: 16 },
  noteFormLabel: { fontSize: 14, fontWeight: '600' },
  noteInput: {
    borderWidth: 1, borderRadius: 10, padding: 12,
    fontSize: 14, lineHeight: 20, minHeight: 80, textAlignVertical: 'top',
  },
  noteActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  actions: { paddingHorizontal: 20 },
  bottomSpacer: { height: 16 },
});
