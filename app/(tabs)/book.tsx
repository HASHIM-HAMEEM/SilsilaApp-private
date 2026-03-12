import React, { useState, useMemo } from 'react';
import { ScrollView, View, Text, Pressable, TextInput, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { SlotChip } from '@/components/ui/slot-chip';
import { EmptyState } from '@/components/ui/empty-state';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import { useToast } from '@/components/ui/toast';
import { BOOKING_CONFIG } from '@/constants/config';
import type { AppointmentSlot } from '@/types';
import dayjs from 'dayjs';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function BookScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user, isAuthenticated } = useAuthStore();
  const { slots, bookings, createBooking } = useAppDataStore();
  const { showToast } = useToast();

  const [step, setStep] = useState<'date' | 'slot' | 'form' | 'success'>('date');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState<AppointmentSlot | null>(null);
  const [currentWeekStart, setCurrentWeekStart] = useState(dayjs().startOf('week'));

  // Form state
  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Build week days
  const weekDays = useMemo(() => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = currentWeekStart.add(i, 'day');
      const dateStr = d.format('YYYY-MM-DD');
      const isWeekend = d.day() === 0 || d.day() === 6;
      const isPast = d.isBefore(dayjs(), 'day');
      const hasSlots = slots.some(s => s.date === dateStr && s.isAvailable && !s.isBlocked);
      days.push({ date: dateStr, day: d, isWeekend, isPast, hasSlots });
    }
    return days;
  }, [currentWeekStart, slots]);

  // Available slots for selected date
  const availableSlots = useMemo(
    () => slots.filter(s => s.date === selectedDate && s.isAvailable && !s.isBlocked)
      .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [slots, selectedDate]
  );

  const today = dayjs().format('YYYY-MM-DD');

  const handleSelectDate = (date: string) => {
    setSelectedDate(date);
    setSelectedSlot(null);
    setStep('slot');
  };

  const handleSelectSlot = (slot: AppointmentSlot) => {
    setSelectedSlot(slot);
    setStep('form');
  };

  const validateForm = () => {
    const e: Record<string, string> = {};
    if (!fullName.trim()) e.fullName = 'Full name is required.';
    if (!email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email.';
    if (!phone.trim()) e.phone = 'Phone number is required.';
    if (!reason.trim()) e.reason = 'Please provide a reason for your appointment.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!isAuthenticated || !user) {
      router.push('/(auth)/sign-in' as any);
      return;
    }
    if (!selectedSlot || !validateForm()) return;

    // Double-booking guard: check if user already has an active booking for this slot
    const existingBooking = bookings.find(
      b => b.slotId === selectedSlot.id && (b.status === 'pending' || b.status === 'approved')
    );
    if (existingBooking) {
      showToast('This time slot has already been booked.', 'error');
      return;
    }

    // Check if user already has a pending/approved booking on the same date
    const sameDate = bookings.find(b => {
      if (b.userId !== user.id) return false;
      if (b.status !== 'pending' && b.status !== 'approved') return false;
      const bSlot = slots.find(s => s.id === b.slotId);
      return bSlot?.date === selectedSlot.date;
    });
    if (sameDate) {
      Alert.alert(
        'Already Booked',
        'You already have an active booking on this date. Would you like to proceed anyway?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Proceed', onPress: () => submitBooking() },
        ]
      );
      return;
    }

    submitBooking();
  };

  const submitBooking = async () => {
    if (!selectedSlot || !user) return;
    setLoading(true);
    try {
      createBooking({
        userId: user.id,
        slotId: selectedSlot.id,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        reason: reason.trim(),
        status: 'pending',
      });
      setStep('success');
    } catch {
      showToast('Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const resetFlow = () => {
    setStep('date');
    setSelectedDate('');
    setSelectedSlot(null);
    setReason('');
    setErrors({});
  };

  if (!isAuthenticated) {
    return (
      <ScreenContainer>
        <PageHeader title="Book a Time" />
        <View style={styles.authGate}>
          <EmptyState
            icon="calendar.badge.plus"
            title="Sign in to book"
            description="You need to be signed in to request an appointment."
            actionLabel="Sign In"
            onAction={() => router.push('/(auth)/sign-in' as any)}
          />
        </View>
      </ScreenContainer>
    );
  }

  if (step === 'success') {
    return (
      <ScreenContainer>
        <PageHeader title="Book a Time" />
        <View style={styles.successContainer}>
          <View style={[styles.successIcon, { backgroundColor: colors.primaryMuted }]}>
            <IconSymbol name="checkmark.circle.fill" size={48} color={colors.primary} />
          </View>
          <Text style={[styles.successTitle, { color: colors.foreground }]}>Request Sent</Text>
          <Text style={[styles.successDesc, { color: colors.muted }]}>
            Your appointment request has been submitted and is awaiting approval. You'll be notified once it's reviewed.
          </Text>
          {selectedSlot && (
            <View style={[styles.successCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.successCardDate, { color: colors.foreground }]}>
                {dayjs(selectedSlot.date).format('dddd, MMMM D, YYYY')}
              </Text>
              <Text style={[styles.successCardTime, { color: colors.muted }]}>
                {selectedSlot.startTime} – {selectedSlot.endTime}
              </Text>
            </View>
          )}
          <View style={styles.successActions}>
            <Button label="View My Appointments" onPress={() => { resetFlow(); router.push('/my-appointments' as any); }} fullWidth />
            <Button label="Book Another" onPress={resetFlow} variant="secondary" fullWidth />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <PageHeader title="Book a Time" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {/* Step indicator */}
          <View style={styles.steps}>
            {['Date', 'Time', 'Details'].map((s, i) => {
              const stepIndex = ['date', 'slot', 'form'].indexOf(step);
              const active = i <= stepIndex;
              return (
                <React.Fragment key={s}>
                  <View style={styles.stepItem}>
                    <View style={[styles.stepDot, { backgroundColor: active ? colors.primary : colors.border }]}>
                      {i < stepIndex ? (
                        <IconSymbol name="checkmark" size={10} color="#FFF" />
                      ) : (
                        <Text style={[styles.stepNum, { color: active ? '#FFF' : colors.muted }]}>{i + 1}</Text>
                      )}
                    </View>
                    <Text style={[styles.stepLabel, { color: active ? colors.foreground : colors.muted }]}>{s}</Text>
                  </View>
                  {i < 2 && <View style={[styles.stepLine, { backgroundColor: i < stepIndex ? colors.primary : colors.border }]} />}
                </React.Fragment>
              );
            })}
          </View>

          {/* Step: Date */}
          {step === 'date' && (
            <View style={styles.dateSection}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Select a Date</Text>
              <Text style={[styles.sectionDesc, { color: colors.muted }]}>Choose a day to see available time slots.</Text>

              {/* Week navigation */}
              <View style={styles.weekNav}>
                <Pressable
                  onPress={() => setCurrentWeekStart(w => w.subtract(1, 'week'))}
                  style={({ pressed }) => [styles.weekNavBtn, { backgroundColor: colors.surface2 }, pressed && { opacity: 0.6 }]}
                >
                  <IconSymbol name="chevron.left" size={16} color={colors.foreground} />
                </Pressable>
                <Text style={[styles.weekLabel, { color: colors.muted }]}>
                  {currentWeekStart.format('MMM D')} – {currentWeekStart.add(6, 'day').format('MMM D, YYYY')}
                </Text>
                <Pressable
                  onPress={() => setCurrentWeekStart(w => w.add(1, 'week'))}
                  style={({ pressed }) => [styles.weekNavBtn, { backgroundColor: colors.surface2 }, pressed && { opacity: 0.6 }]}
                >
                  <IconSymbol name="chevron.right" size={16} color={colors.foreground} />
                </Pressable>
              </View>

              <View style={styles.weekDays}>
                {weekDays.map(({ date, day, isWeekend, isPast, hasSlots }) => {
                  const disabled = isPast || (isWeekend && !BOOKING_CONFIG.weekendsEnabled) || !hasSlots;
                  const isSelected = date === selectedDate;
                  const isToday = date === today;
                  return (
                    <Pressable
                      key={date}
                      onPress={() => !disabled && handleSelectDate(date)}
                      disabled={disabled}
                      style={({ pressed }) => [
                        styles.dayBtn,
                        { borderColor: isSelected ? colors.primary : colors.border, backgroundColor: isSelected ? colors.primary : colors.surface },
                        isToday && !isSelected && { borderColor: colors.primary },
                        disabled && styles.dayBtnDisabled,
                        pressed && !disabled && { opacity: 0.75 },
                      ]}
                    >
                      <Text style={[styles.dayBtnLabel, { color: disabled ? colors.border : isSelected ? '#FFF' : colors.muted }]}>
                        {DAYS_OF_WEEK[day.day()]}
                      </Text>
                      <Text style={[styles.dayBtnNum, { color: disabled ? colors.border : isSelected ? '#FFF' : colors.foreground }]}>
                        {day.date()}
                      </Text>
                      {hasSlots && !disabled && (
                        <View style={[styles.slotDot, { backgroundColor: isSelected ? 'rgba(255,255,255,0.7)' : colors.primary }]} />
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          {/* Step: Slot */}
          {step === 'slot' && (
            <View style={styles.slotSection}>
              <View style={styles.slotHeader}>
                <Pressable onPress={() => setStep('date')} style={({ pressed }) => pressed && { opacity: 0.6 }}>
                  <IconSymbol name="chevron.left" size={18} color={colors.primary} />
                </Pressable>
                <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
                  {dayjs(selectedDate).format('dddd, MMMM D')}
                </Text>
              </View>
              <Text style={[styles.sectionDesc, { color: colors.muted }]}>Select an available time slot.</Text>

              {availableSlots.length === 0 ? (
                <EmptyState
                  icon="clock"
                  title="No slots available"
                  description="There are no available time slots for this day. Please select a different date."
                  actionLabel="Choose Another Date"
                  onAction={() => setStep('date')}
                />
              ) : (
                <View style={styles.slotsGrid}>
                  {availableSlots.map(slot => (
                    <SlotChip
                      key={slot.id}
                      startTime={slot.startTime}
                      endTime={slot.endTime}
                      selected={selectedSlot?.id === slot.id}
                      onPress={() => handleSelectSlot(slot)}
                    />
                  ))}
                </View>
              )}
            </View>
          )}

          {/* Step: Form */}
          {step === 'form' && selectedSlot && (
            <View style={styles.formSection}>
              <View style={styles.slotHeader}>
                <Pressable onPress={() => setStep('slot')} style={({ pressed }) => pressed && { opacity: 0.6 }}>
                  <IconSymbol name="chevron.left" size={18} color={colors.primary} />
                </Pressable>
                <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Your Details</Text>
              </View>

              {/* Selected slot summary */}
              <View style={[styles.slotSummary, { backgroundColor: colors.primaryMuted, borderColor: `${colors.primary}30` }]}>
                <IconSymbol name="calendar" size={16} color={colors.primary} />
                <Text style={[styles.slotSummaryText, { color: colors.primary }]}>
                  {dayjs(selectedSlot.date).format('MMM D, YYYY')} · {selectedSlot.startTime} – {selectedSlot.endTime}
                </Text>
              </View>

              <View style={styles.form}>
                <TextField label="Full Name" value={fullName} onChangeText={setFullName} placeholder="Your full name" autoCapitalize="words" error={errors.fullName} />
                <TextField label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" error={errors.email} />
                <TextField label="Phone" value={phone} onChangeText={setPhone} placeholder="+1 (555) 000-0000" keyboardType="phone-pad" error={errors.phone} />
                <View>
                  <Text style={[styles.textAreaLabel, { color: colors.muted }]}>Reason for Appointment</Text>
                  <TextInput
                    value={reason}
                    onChangeText={setReason}
                    placeholder="Briefly describe the reason for your appointment…"
                    placeholderTextColor={colors.muted}
                    multiline
                    numberOfLines={4}
                    style={[styles.textArea, { color: colors.foreground, borderColor: errors.reason ? colors.error : colors.border, backgroundColor: colors.surface }]}
                  />
                  {errors.reason && <Text style={[styles.errorText, { color: colors.error }]}>{errors.reason}</Text>}
                </View>
                <Button label="Submit Request" onPress={handleSubmit} loading={loading} fullWidth size="lg" />
              </View>
            </View>
          )}

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
  authGate: { flex: 1, justifyContent: 'center' },
  steps: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16 },
  stepItem: { alignItems: 'center', gap: 4 },
  stepDot: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  stepNum: { fontSize: 11, fontWeight: '700' },
  stepLabel: { fontSize: 11, fontWeight: '500' },
  stepLine: { flex: 1, height: 1.5, marginHorizontal: 4, marginBottom: 16 },
  dateSection: { paddingHorizontal: 20, gap: 12 },
  sectionTitle: { fontSize: 20, fontWeight: '700', letterSpacing: -0.3 },
  sectionDesc: { fontSize: 14 },
  weekNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  weekNavBtn: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  weekLabel: { fontSize: 13, fontWeight: '500' },
  weekDays: { flexDirection: 'row', gap: 6, marginTop: 4 },
  dayBtn: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 12, borderWidth: 1.5, gap: 4 },
  dayBtnDisabled: { opacity: 0.35 },
  dayBtnLabel: { fontSize: 10, fontWeight: '600', letterSpacing: 0.3 },
  dayBtnNum: { fontSize: 16, fontWeight: '700' },
  slotDot: { width: 4, height: 4, borderRadius: 2 },
  slotSection: { paddingHorizontal: 20, gap: 12 },
  slotHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  slotsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 4 },
  formSection: { paddingHorizontal: 20, gap: 16 },
  slotSummary: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 10, borderWidth: 1 },
  slotSummaryText: { fontSize: 14, fontWeight: '500' },
  form: { gap: 16 },
  textAreaLabel: { fontSize: 13, fontWeight: '500', marginBottom: 6 },
  textArea: { borderWidth: 1, borderRadius: 10, padding: 14, fontSize: 15, lineHeight: 22, minHeight: 100, textAlignVertical: 'top' },
  errorText: { fontSize: 12, marginTop: 4 },
  successContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 16 },
  successIcon: { width: 88, height: 88, borderRadius: 44, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  successTitle: { fontSize: 24, fontWeight: '700' },
  successDesc: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  successCard: { width: '100%', borderRadius: 14, padding: 16, borderWidth: 1, alignItems: 'center', gap: 4 },
  successCardDate: { fontSize: 16, fontWeight: '600' },
  successCardTime: { fontSize: 14 },
  successActions: { width: '100%', gap: 12, marginTop: 8 },
  bottomSpacer: { height: 16 },
});
