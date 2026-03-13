import React, { useState, useMemo } from 'react';
import {
  ScrollView, View, Text, Pressable, TextInput,
  StyleSheet, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { EmptyState } from '@/components/ui/empty-state';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import { useToast } from '@/components/ui/toast';
import { BOOKING_CONFIG } from '@/constants/config';
import type { AppointmentSlot } from '@/types';
import dayjs from 'dayjs';

const DAY_ABBR = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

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

  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const availableSlots = useMemo(
    () => slots
      .filter(s => s.date === selectedDate && s.isAvailable && !s.isBlocked)
      .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [slots, selectedDate],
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
    if (!reason.trim()) e.reason = 'Please describe the purpose of your Mulaqat.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!isAuthenticated || !user) {
      router.push('/(auth)/sign-in' as any);
      return;
    }
    if (!selectedSlot || !validateForm()) return;

    const existingSlotBooking = bookings.find(
      b => b.slotId === selectedSlot.id && (b.status === 'pending' || b.status === 'approved'),
    );
    if (existingSlotBooking) {
      showToast('This time slot has already been booked for Mulaqat.', 'error');
      return;
    }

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
        ],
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

  // ── Auth gate ──────────────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <ScreenContainer>
        <View style={styles.pageHead}>
          <Text style={[styles.pageTitle, { color: colors.foreground }]}>Request Mulaqat</Text>
        </View>
        <View style={styles.authGate}>
          <EmptyState
            icon="calendar.badge.plus"
            title="Sign in to request Mulaqat"
            description="You need to be signed in to request a Mulaqat with the Sheikh."
            actionLabel="Sign In"
            onAction={() => router.push('/(auth)/sign-in' as any)}
          />
        </View>
      </ScreenContainer>
    );
  }

  // ── Success ────────────────────────────────────────────────────────────────
  if (step === 'success') {
    return (
      <ScreenContainer>
        <View style={styles.pageHead}>
          <Text style={[styles.pageTitle, { color: colors.foreground }]}>Mulaqat Requested</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.successContainer}>
          <View style={[styles.successIconWrap, { backgroundColor: colors.primaryMuted }]}>
            <IconSymbol name="checkmark.circle.fill" size={44} color={colors.primary} />
          </View>
          <Text style={[styles.successTitle, { color: colors.foreground }]}>Jazakallah Khair</Text>
          <Text style={[styles.successDesc, { color: colors.muted }]}>
            Your Mulaqat request has been submitted and is awaiting the Sheikh's approval. You will be notified once it is reviewed.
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
            <Button
              label="View My Mulaqat"
              onPress={() => { resetFlow(); router.push('/my-appointments' as any); }}
              fullWidth
            />
            <Button label="Request Another" onPress={resetFlow} variant="secondary" fullWidth />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  // ── Step indicator ─────────────────────────────────────────────────────────
  const STEPS = ['Date', 'Time', 'Details'];
  const stepIndex = ['date', 'slot', 'form'].indexOf(step);

  return (
    <ScreenContainer>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Page heading */}
          <View style={styles.pageHead}>
            <Text style={[styles.pageTitle, { color: colors.foreground }]}>Request Mulaqat</Text>
          </View>

          {/* Step breadcrumb — Notion-style inline */}
          <View style={styles.breadcrumb}>
            {STEPS.map((s, i) => (
              <React.Fragment key={s}>
                <Text style={[
                  styles.breadcrumbStep,
                  { color: i === stepIndex ? colors.foreground : colors.muted },
                  i === stepIndex && styles.breadcrumbActive,
                ]}>
                  {s}
                </Text>
                {i < STEPS.length - 1 && (
                  <IconSymbol name="chevron.right" size={11} color={colors.muted} />
                )}
              </React.Fragment>
            ))}
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          {/* ── Step: Date ── */}
          {step === 'date' && (
            <View style={styles.section}>
              <Text style={[styles.sectionLabel, { color: colors.muted }]}>SELECT A DATE</Text>

              {/* Week navigation */}
              <View style={styles.weekNav}>
                <Pressable
                  onPress={() => setCurrentWeekStart(w => w.subtract(1, 'week'))}
                  style={({ pressed }) => [styles.navBtn, { backgroundColor: colors.surface, borderColor: colors.border }, pressed && { opacity: 0.6 }]}
                >
                  <IconSymbol name="chevron.left" size={15} color={colors.foreground} />
                </Pressable>
                <Text style={[styles.weekLabel, { color: colors.muted }]}>
                  {currentWeekStart.format('MMM D')} – {currentWeekStart.add(6, 'day').format('MMM D, YYYY')}
                </Text>
                <Pressable
                  onPress={() => setCurrentWeekStart(w => w.add(1, 'week'))}
                  style={({ pressed }) => [styles.navBtn, { backgroundColor: colors.surface, borderColor: colors.border }, pressed && { opacity: 0.6 }]}
                >
                  <IconSymbol name="chevron.right" size={15} color={colors.foreground} />
                </Pressable>
              </View>

              {/* Day buttons */}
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
                        {
                          backgroundColor: isSelected ? colors.foreground : colors.surface,
                          borderColor: isSelected ? colors.foreground : isToday ? colors.foreground : colors.border,
                        },
                        disabled && styles.dayBtnDisabled,
                        pressed && !disabled && { opacity: 0.7 },
                      ]}
                    >
                      <Text style={[
                        styles.dayBtnLabel,
                        { color: disabled ? colors.border : isSelected ? colors.background : colors.muted },
                      ]}>
                        {DAY_ABBR[day.day()]}
                      </Text>
                      <Text style={[
                        styles.dayBtnNum,
                        { color: disabled ? colors.border : isSelected ? colors.background : colors.foreground },
                      ]}>
                        {day.date()}
                      </Text>
                      {hasSlots && !disabled && (
                        <View style={[
                          styles.slotDot,
                          { backgroundColor: isSelected ? 'rgba(255,255,255,0.6)' : colors.primary },
                        ]} />
                      )}
                    </Pressable>
                  );
                })}
              </View>

              <Text style={[styles.hint, { color: colors.muted }]}>
                Dates with a dot have available slots.
              </Text>
            </View>
          )}

          {/* ── Step: Slot ── */}
          {step === 'slot' && (
            <View style={styles.section}>
              <Pressable
                onPress={() => setStep('date')}
                style={({ pressed }) => [styles.backRow, pressed && { opacity: 0.6 }]}
              >
                <IconSymbol name="chevron.left" size={16} color={colors.primary} />
                <Text style={[styles.backText, { color: colors.primary }]}>Back</Text>
              </Pressable>

              <Text style={[styles.sectionLabel, { color: colors.muted }]}>
                {dayjs(selectedDate).format('dddd, MMMM D').toUpperCase()}
              </Text>
              <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>
                Select an available time for your Mulaqat.
              </Text>

              {availableSlots.length === 0 ? (
                <EmptyState
                  icon="clock"
                  title="No slots available"
                  description="There are no available time slots for this day. Please select a different date."
                  actionLabel="Choose Another Date"
                  onAction={() => setStep('date')}
                />
              ) : (
                <View style={[styles.slotsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  {availableSlots.map((slot, idx) => {
                    const isSelected = selectedSlot?.id === slot.id;
                    return (
                      <React.Fragment key={slot.id}>
                        <Pressable
                          onPress={() => handleSelectSlot(slot)}
                          style={({ pressed }) => [
                            styles.slotRow,
                            isSelected && { backgroundColor: colors.primaryMuted },
                            pressed && { backgroundColor: colors.surface2 },
                          ]}
                        >
                          <View style={styles.slotRowLeft}>
                            <IconSymbol name="clock" size={14} color={isSelected ? colors.primary : colors.muted} />
                            <Text style={[styles.slotTime, { color: isSelected ? colors.primary : colors.foreground }]}>
                              {slot.startTime} – {slot.endTime}
                            </Text>
                          </View>
                          {isSelected && (
                            <IconSymbol name="checkmark.circle.fill" size={18} color={colors.primary} />
                          )}
                        </Pressable>
                        {idx < availableSlots.length - 1 && (
                          <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />
                        )}
                      </React.Fragment>
                    );
                  })}
                </View>
              )}
            </View>
          )}

          {/* ── Step: Form ── */}
          {step === 'form' && selectedSlot && (
            <View style={styles.section}>
              <Pressable
                onPress={() => setStep('slot')}
                style={({ pressed }) => [styles.backRow, pressed && { opacity: 0.6 }]}
              >
                <IconSymbol name="chevron.left" size={16} color={colors.primary} />
                <Text style={[styles.backText, { color: colors.primary }]}>Back</Text>
              </Pressable>

              <Text style={[styles.sectionLabel, { color: colors.muted }]}>MUREED DETAILS</Text>

              {/* Slot summary */}
              <View style={[styles.slotSummary, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <IconSymbol name="calendar" size={14} color={colors.primary} />
                <Text style={[styles.slotSummaryText, { color: colors.foreground }]}>
                  {dayjs(selectedSlot.date).format('MMM D, YYYY')}
                </Text>
                <Text style={[styles.slotSummaryDot, { color: colors.muted }]}>·</Text>
                <Text style={[styles.slotSummaryTime, { color: colors.muted }]}>
                  {selectedSlot.startTime} – {selectedSlot.endTime}
                </Text>
              </View>

              <View style={styles.form}>
                <TextField
                  label="Full Name"
                  value={fullName}
                  onChangeText={v => { setFullName(v); setErrors(e => ({ ...e, fullName: '' })); }}
                  placeholder="Your full name"
                  autoCapitalize="words"
                  error={errors.fullName}
                  returnKeyType="next"
                />
                <TextField
                  label="Email"
                  value={email}
                  onChangeText={v => { setEmail(v); setErrors(e => ({ ...e, email: '' })); }}
                  placeholder="you@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  error={errors.email}
                  returnKeyType="next"
                />
                <TextField
                  label="Phone"
                  value={phone}
                  onChangeText={v => { setPhone(v); setErrors(e => ({ ...e, phone: '' })); }}
                  placeholder="+1 (555) 000-0000"
                  keyboardType="phone-pad"
                  error={errors.phone}
                  returnKeyType="next"
                />
                <View>
                  <Text style={[styles.textAreaLabel, { color: colors.muted }]}>
                    Purpose of Mulaqat
                  </Text>
                  <TextInput
                    value={reason}
                    onChangeText={v => { setReason(v); setErrors(e => ({ ...e, reason: '' })); }}
                    placeholder="Briefly describe the purpose of your Mulaqat with the Sheikh…"
                    placeholderTextColor={colors.muted}
                    multiline
                    numberOfLines={4}
                    returnKeyType="done"
                    style={[
                      styles.textArea,
                      {
                        color: colors.foreground,
                        borderColor: errors.reason ? colors.error : colors.border,
                        backgroundColor: colors.surface,
                      },
                    ]}
                  />
                  {errors.reason ? (
                    <Text style={[styles.errorText, { color: colors.error }]}>{errors.reason}</Text>
                  ) : null}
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

  // Page heading
  pageHead: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  pageTitle: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },

  // Breadcrumb
  breadcrumb: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 20, paddingBottom: 12,
  },
  breadcrumbStep: { fontSize: 13, fontWeight: '400' },
  breadcrumbActive: { fontWeight: '600' },

  divider: { height: StyleSheet.hairlineWidth, marginHorizontal: 20, marginBottom: 24 },

  // Section
  section: { paddingHorizontal: 20, gap: 16 },
  sectionLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8 },
  sectionSubtitle: { fontSize: 14, marginTop: -8 },
  hint: { fontSize: 12, marginTop: -4 },

  // Back row
  backRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: -4 },
  backText: { fontSize: 14, fontWeight: '500' },

  // Week nav
  weekNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  navBtn: { width: 32, height: 32, borderRadius: 7, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  weekLabel: { fontSize: 13, fontWeight: '500' },

  // Day buttons
  weekDays: { flexDirection: 'row', gap: 6 },
  dayBtn: {
    flex: 1, alignItems: 'center', paddingVertical: 10,
    borderRadius: 8, borderWidth: 1, gap: 3,
  },
  dayBtnDisabled: { opacity: 0.3 },
  dayBtnLabel: { fontSize: 10, fontWeight: '600', letterSpacing: 0.3 },
  dayBtnNum: { fontSize: 15, fontWeight: '700' },
  slotDot: { width: 4, height: 4, borderRadius: 2 },

  // Slots card — Notion-style list
  slotsCard: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  slotRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 14, paddingVertical: 14,
  },
  slotRowLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  slotTime: { fontSize: 15, fontWeight: '500', letterSpacing: -0.1 },
  rowDivider: { height: StyleSheet.hairlineWidth, marginLeft: 46 },

  // Slot summary
  slotSummary: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    padding: 12, borderRadius: 8, borderWidth: 1,
  },
  slotSummaryText: { fontSize: 14, fontWeight: '500' },
  slotSummaryDot: { fontSize: 14 },
  slotSummaryTime: { fontSize: 14 },

  // Form
  form: { gap: 16 },
  textAreaLabel: { fontSize: 13, fontWeight: '500', marginBottom: 6 },
  textArea: {
    borderWidth: 1, borderRadius: 8, padding: 12,
    fontSize: 15, lineHeight: 22, minHeight: 100, textAlignVertical: 'top',
  },
  errorText: { fontSize: 12, marginTop: 4 },

  // Success
  successContainer: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 32, gap: 16, paddingTop: 24,
  },
  successIconWrap: {
    width: 80, height: 80, borderRadius: 40,
    alignItems: 'center', justifyContent: 'center', marginBottom: 4,
  },
  successTitle: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },
  successDesc: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  successCard: {
    width: '100%', borderRadius: 10, padding: 16,
    borderWidth: 1, alignItems: 'center', gap: 4,
  },
  successCardDate: { fontSize: 15, fontWeight: '600' },
  successCardTime: { fontSize: 14 },
  successActions: { width: '100%', gap: 12, marginTop: 4 },

  bottomSpacer: { height: 16 },
});
