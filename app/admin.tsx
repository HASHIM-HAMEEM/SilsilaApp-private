import React, { useState } from 'react';
import { useResponsive } from '@/hooks/use-responsive';
import {
  ScrollView, View, Text, Pressable, TextInput, StyleSheet, Alert, FlatList, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeader } from '@/components/ui/section-header';
import { BookingCard } from '@/components/ui/booking-card';
import { StatusBadge } from '@/components/ui/status-badge';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { EmptyState } from '@/components/ui/empty-state';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import { useToast } from '@/components/ui/toast';
import type { Booking, PDFDocument } from '@/types';
import dayjs from 'dayjs';

type AdminTab = 'bookings' | 'slots' | 'events' | 'profile' | 'pdfs' | 'contact' | 'notifications';

const TABS: Array<{ key: AdminTab; label: string; icon: any }> = [
  { key: 'bookings', label: 'Bookings', icon: 'calendar.badge.clock' },
  { key: 'slots', label: 'Slots', icon: 'clock' },
  { key: 'events', label: 'Events', icon: 'calendar' },
  { key: 'profile', label: 'Profile', icon: 'person.fill' },
  { key: 'pdfs', label: 'PDFs', icon: 'doc.text.fill' },
  { key: 'contact', label: 'Contact', icon: 'envelope.fill' },
  { key: 'notifications', label: 'Notify', icon: 'bell.fill' },
];

export default function AdminScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuthStore();
  const {
    bookings, slots, events, profile, pdfs, contact,
    approveBooking, rejectBooking, cancelBooking,
    createSlot, deleteSlot,
    createEvent, updateEvent, deleteEvent,
    updateProfile, updateContact, updatePdf,
    sendNotification,
    sendNotificationToUser,
  } = useAppDataStore();
  const { showToast } = useToast();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();
  const innerWidth = isTablet ? Math.min(contentWidth, width) : width;

  const [activeTab, setActiveTab] = useState<AdminTab>('bookings');

  // ── Bookings state ──
  const [rejectNote, setRejectNote] = useState('');
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [cancelNote, setCancelNote] = useState('');
  const [cancelingId, setCancelingId] = useState<string | null>(null);

  // ── Slots state ──
  const [newSlotDate, setNewSlotDate] = useState(dayjs().add(1, 'day').format('YYYY-MM-DD'));
  const [newSlotStart, setNewSlotStart] = useState('09:00');
  const [newSlotEnd, setNewSlotEnd] = useState('10:00');
  const [blockDate, setBlockDate] = useState('');

  // ── Events state ──
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [evTitle, setEvTitle] = useState('');
  const [evDate, setEvDate] = useState('');
  const [evStart, setEvStart] = useState('');
  const [evEnd, setEvEnd] = useState('');
  const [evLocation, setEvLocation] = useState('');
  const [evDesc, setEvDesc] = useState('');
  const [evCategory, setEvCategory] = useState('workshop');

  // ── Profile state ──
  const [profName, setProfName] = useState(profile.fullName);
  const [profTitle, setProfTitle] = useState(profile.title);
  const [profShortBio, setProfShortBio] = useState(profile.shortBio);
  const [profLongBio, setProfLongBio] = useState(profile.longBio);
  const [profQuals, setProfQuals] = useState(profile.qualifications.join('\n'));
  const [profServices, setProfServices] = useState(profile.services.join('\n'));
  const [profSaving, setProfSaving] = useState(false);

  // ── PDFs state ──
  const [pdf1Title, setPdf1Title] = useState(pdfs[0]?.title ?? '');
  const [pdf1Desc, setPdf1Desc] = useState(pdfs[0]?.description ?? '');
  const [pdf1Url, setPdf1Url] = useState(pdfs[0]?.fileUrl ?? '');
  const [pdf2Title, setPdf2Title] = useState(pdfs[1]?.title ?? '');
  const [pdf2Desc, setPdf2Desc] = useState(pdfs[1]?.description ?? '');
  const [pdf2Url, setPdf2Url] = useState(pdfs[1]?.fileUrl ?? '');

  // ── Contact state ──
  const [ctPhone, setCtPhone] = useState(contact.phone);
  const [ctEmail, setCtEmail] = useState(contact.email);
  const [ctWhatsapp, setCtWhatsapp] = useState(contact.whatsapp ?? '');
  const [ctAddress, setCtAddress] = useState(contact.address);
  const [ctWebsite, setCtWebsite] = useState(contact.website ?? '');
  const [ctMapUrl, setCtMapUrl] = useState(contact.mapUrl ?? '');

  // ── Notifications state ──
  const [notifTitle, setNotifTitle] = useState('');
  const [notifBody, setNotifBody] = useState('');
  const [notifSending, setNotifSending] = useState(false);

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

  // ── Booking actions ──
  const handleApprove = (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;
    const slot = slots.find(s => s.id === booking.slotId);
    const slotDateStr = slot ? dayjs(slot.date).format('dddd, MMMM D, YYYY') : '';
    const slotTimeStr = slot ? `${slot.startTime} – ${slot.endTime}` : '';
    approveBooking(bookingId);
    sendNotificationToUser(booking.userId, {
      title: 'Mulaqat Approved',
      body: `Your Mulaqat on ${slotDateStr} at ${slotTimeStr} has been approved. Jazakallah Khair.`,
      type: 'booking_approved',
    });
    showToast('Booking approved and user notified.', 'success');
  };
  const handleReject = (bookingId: string) => {
    if (!rejectNote.trim()) { showToast('Please provide a rejection reason.', 'error'); return; }
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;
    rejectBooking(bookingId, rejectNote.trim());
    sendNotificationToUser(booking.userId, {
      title: 'Mulaqat Request Declined',
      body: `Your Mulaqat request has been declined. Reason: ${rejectNote.trim()}`,
      type: 'booking_rejected',
    });
    setRejectingId(null); setRejectNote('');
    showToast('Booking rejected and user notified.', 'info');
  };
  const handleAdminCancel = (bookingId: string) => {
    if (!cancelNote.trim()) { showToast('Please provide a cancellation note.', 'error'); return; }
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;
    const slot = slots.find(s => s.id === booking.slotId);
    const slotDateStr = slot ? dayjs(slot.date).format('MMM D, YYYY') : '';
    cancelBooking(bookingId, 'admin', cancelNote.trim());
    sendNotificationToUser(booking.userId, {
      title: 'Mulaqat Cancelled',
      body: `Your Mulaqat${slotDateStr ? ` on ${slotDateStr}` : ''} has been cancelled. Note: ${cancelNote.trim()}`,
      type: 'booking_cancelled',
    });
    setCancelingId(null); setCancelNote('');
    showToast('Booking cancelled and user notified.', 'info');
  };

  // ── Slot actions ──
  const handleCreateSlot = () => {
    if (!newSlotDate || !newSlotStart || !newSlotEnd) { showToast('Please fill in date and times.', 'error'); return; }
    if (newSlotStart >= newSlotEnd) { showToast('End time must be after start time.', 'error'); return; }
    createSlot({ date: newSlotDate, startTime: newSlotStart, endTime: newSlotEnd, isAvailable: true, isBlocked: false, createdBy: user.id });
    showToast('Slot created.', 'success');
  };

  const handleBlockDate = () => {
    if (!blockDate) { showToast('Enter a date to block.', 'error'); return; }
    const dateSlots = slots.filter(s => s.date === blockDate);
    if (dateSlots.length === 0) { showToast('No slots found for that date.', 'error'); return; }
    dateSlots.forEach(s => deleteSlot(s.id));
    showToast(`All slots on ${dayjs(blockDate).format('MMM D')} removed.`, 'info');
    setBlockDate('');
  };

  const handleDeleteSlot = (slotId: string) => {
    Alert.alert('Delete Slot', 'Remove this time slot?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { deleteSlot(slotId); showToast('Slot deleted.', 'info'); } },
    ]);
  };

  // ── Event actions ──
  const openEventForm = (eventId?: string) => {
    if (eventId) {
      const ev = events.find(e => e.id === eventId);
      if (!ev) return;
      setEditingEventId(eventId);
      setEvTitle(ev.title); setEvDate(ev.date); setEvStart(ev.startTime); setEvEnd(ev.endTime);
      setEvLocation(ev.location); setEvDesc(ev.description); setEvCategory(ev.category);
    } else {
      setEditingEventId(null);
      setEvTitle(''); setEvDate(''); setEvStart(''); setEvEnd('');
      setEvLocation(''); setEvDesc(''); setEvCategory('workshop');
    }
    setShowEventForm(true);
  };

  const handleSaveEvent = () => {
    if (!evTitle.trim() || !evDate || !evStart || !evEnd) { showToast('Title, date, and times are required.', 'error'); return; }
    const data = { title: evTitle.trim(), date: evDate, startTime: evStart, endTime: evEnd, location: evLocation.trim(), description: evDesc.trim(), category: evCategory as any, status: 'upcoming' as const, speaker: profile.fullName };
    if (editingEventId) {
      updateEvent(editingEventId, data);
      showToast('Event updated.', 'success');
    } else {
      createEvent(data);
      showToast('Event created.', 'success');
    }
    setShowEventForm(false);
  };

  const handleDeleteEvent = (eventId: string) => {
    Alert.alert('Delete Event', 'Remove this event?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { deleteEvent(eventId); showToast('Event deleted.', 'info'); } },
    ]);
  };

  // ── Profile save ──
  const handleSaveProfile = async () => {
    setProfSaving(true);
    updateProfile({
      fullName: profName.trim(),
      title: profTitle.trim(),
      shortBio: profShortBio.trim(),
      longBio: profLongBio.trim(),
      qualifications: profQuals.split('\n').map(q => q.trim()).filter(Boolean),
      services: profServices.split('\n').map(s => s.trim()).filter(Boolean),
    });
    setProfSaving(false);
    showToast('Profile updated.', 'success');
  };

  // ── PDF save ──
  const handleSavePdfs = () => {
    if (pdfs[0]) updatePdf(pdfs[0].id, { title: pdf1Title.trim(), description: pdf1Desc.trim(), fileUrl: pdf1Url.trim() });
    if (pdfs[1]) updatePdf(pdfs[1].id, { title: pdf2Title.trim(), description: pdf2Desc.trim(), fileUrl: pdf2Url.trim() });
    showToast('Documents updated.', 'success');
  };

  // ── Contact save ──
  const handleSaveContact = () => {
    updateContact({ phone: ctPhone.trim(), email: ctEmail.trim(), whatsapp: ctWhatsapp.trim() || undefined, address: ctAddress.trim(), website: ctWebsite.trim() || undefined, mapUrl: ctMapUrl.trim() || undefined });
    showToast('Contact details updated.', 'success');
  };

  // ── Send notification ──
  const handleSendNotification = async () => {
    if (!notifTitle.trim() || !notifBody.trim()) { showToast('Title and message are required.', 'error'); return; }
    setNotifSending(true);
    sendNotification({ title: notifTitle.trim(), body: notifBody.trim(), type: 'general' });
    setNotifTitle(''); setNotifBody('');
    setNotifSending(false);
    showToast('Notification sent to all users.', 'success');
  };

  return (
    <ScreenContainer>
      {/* ── Notion-style page heading ── */}
      <View style={[styles.pageHead, { paddingHorizontal: hPad }]}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
        >
          <IconSymbol name="chevron.left" size={fs(16)} color={colors.primary} />
          <Text style={[styles.backText, { color: colors.primary, fontSize: fs(14) }]}>Back</Text>
        </Pressable>
        <View style={styles.pageTitleRow}>
          <Text style={[styles.pageTitle, { color: colors.foreground, fontSize: fs(24) }]}>Admin Dashboard</Text>
          <View style={[styles.adminBadge, { backgroundColor: colors.primaryMuted }]}>
            <Text style={[styles.adminBadgeText, { color: colors.primary, fontSize: fs(11) }]}>Admin</Text>
          </View>
        </View>
      </View>
      <View style={[styles.pageDivider, { backgroundColor: colors.border, marginHorizontal: hPad }]} />

      {/* Stats row */}
      <View style={[styles.statsRow, { paddingHorizontal: hPad }]}>
        {[
          { label: 'Pending', value: pendingBookings.length, color: colors.warning },
          { label: 'Bookings', value: allBookings.length, color: colors.primary },
          { label: 'Slots', value: upcomingSlots.filter(s => s.isAvailable).length, color: colors.success },
        ].map(stat => (
          <View key={stat.label} style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
            <Text style={[styles.statLabel, { color: colors.muted }]}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Tab scroll */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabScroll} contentContainerStyle={[styles.tabScrollContent, { paddingHorizontal: hPad }]}>
        {TABS.map(tab => {
          const isActive = activeTab === tab.key;
          const hasBadge = tab.key === 'bookings' && pendingBookings.length > 0;
          return (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={({ pressed }) => [
                styles.tab,
                { borderBottomColor: isActive ? colors.primary : 'transparent', borderBottomWidth: 2 },
                pressed && { opacity: 0.7 },
              ]}
            >
              <View style={styles.tabInner}>
                <IconSymbol name={tab.icon} size={fs(15)} color={isActive ? colors.primary : colors.muted} />
                <Text style={[styles.tabLabel, { color: isActive ? colors.primary : colors.muted, fontSize: fs(12) }]}>{tab.label}</Text>
                {hasBadge && <View style={[styles.tabBadge, { backgroundColor: colors.warning }]}><Text style={[styles.tabBadgeText, { color: colors.onPrimary }]}>{pendingBookings.length}</Text></View>}
              </View>
            </Pressable>
          );
        })}
      </ScrollView>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 48 }]} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <View style={{ width: innerWidth, alignSelf: isTablet ? 'center' : undefined }}>

          {/* ── BOOKINGS ── */}
          {activeTab === 'bookings' && (
            <View style={[styles.section, { paddingHorizontal: hPad }]}>
              {pendingBookings.length > 0 && (
                <>
                  <SectionHeader title={`Pending Approval (${pendingBookings.length})`} />
                  {pendingBookings.map(booking => {
                    const slot = slots.find(s => s.id === booking.slotId);
                    return (
                      <View key={booking.id} style={[styles.bookingItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <BookingCard booking={booking} slot={slot} onPress={() => router.push(`/booking/${booking.id}` as any)} />
                        {rejectingId === booking.id ? (
                          <View style={styles.noteForm}>
                            <TextInput value={rejectNote} onChangeText={setRejectNote} placeholder="Reason for rejection…" placeholderTextColor={colors.muted} multiline style={[styles.noteInput, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} />
                            <View style={styles.noteActions}>
                              <Button label="Cancel" onPress={() => { setRejectingId(null); setRejectNote(''); }} variant="ghost" size="sm" />
                              <Button label="Confirm Reject" onPress={() => handleReject(booking.id)} variant="destructive" size="sm" />
                            </View>
                          </View>
                        ) : cancelingId === booking.id ? (
                          <View style={styles.noteForm}>
                            <TextInput value={cancelNote} onChangeText={setCancelNote} placeholder="Reason for cancellation…" placeholderTextColor={colors.muted} multiline style={[styles.noteInput, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} />
                            <View style={styles.noteActions}>
                              <Button label="Back" onPress={() => { setCancelingId(null); setCancelNote(''); }} variant="ghost" size="sm" />
                              <Button label="Confirm Cancel" onPress={() => handleAdminCancel(booking.id)} variant="destructive" size="sm" />
                            </View>
                          </View>
                        ) : (
                          <View style={styles.adminActions}>
                            <Button label="Approve" onPress={() => handleApprove(booking.id)} variant="primary" size="sm" />
                            <Button label="Reject" onPress={() => setRejectingId(booking.id)} variant="destructive" size="sm" />
                            <Button label="Cancel" onPress={() => setCancelingId(booking.id)} variant="ghost" size="sm" />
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
                  return <BookingCard key={booking.id} booking={booking} slot={slot} onPress={() => router.push(`/booking/${booking.id}` as any)} />;
                })
              )}
            </View>
          )}

          {/* ── SLOTS ── */}
          {activeTab === 'slots' && (
            <View style={[styles.section, { paddingHorizontal: hPad }]}>
              <SectionHeader title="Create New Slot" />
              <View style={[styles.formCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <TextField label="Date (YYYY-MM-DD)" value={newSlotDate} onChangeText={setNewSlotDate} placeholder="2026-04-01" keyboardType="numbers-and-punctuation" />
                <View style={styles.row2}>
                  <View style={styles.flex1}>
                    <TextField label="Start Time (HH:MM)" value={newSlotStart} onChangeText={setNewSlotStart} placeholder="09:00" keyboardType="numbers-and-punctuation" />
                  </View>
                  <View style={styles.flex1}>
                    <TextField label="End Time (HH:MM)" value={newSlotEnd} onChangeText={setNewSlotEnd} placeholder="10:00" keyboardType="numbers-and-punctuation" />
                  </View>
                </View>
                <Button label="Create Slot" onPress={handleCreateSlot} fullWidth />
              </View>

              <SectionHeader title="Block a Date" />
              <View style={[styles.formCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <TextField label="Date to Block (YYYY-MM-DD)" value={blockDate} onChangeText={setBlockDate} placeholder="2026-04-10" keyboardType="numbers-and-punctuation" />
                <Button label="Block Date (Remove All Slots)" onPress={handleBlockDate} variant="destructive" fullWidth />
              </View>

              <SectionHeader title={`Upcoming Slots (${upcomingSlots.length})`} />
              {upcomingSlots.length === 0 ? (
                <EmptyState icon="clock" title="No upcoming slots" description="Create time slots for users to book." />
              ) : (
                upcomingSlots.map(slot => (
                  <View key={slot.id} style={[styles.slotRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <View>
                      <Text style={[styles.slotDate, { color: colors.foreground }]}>{dayjs(slot.date).format('ddd, MMM D, YYYY')}</Text>
                      <Text style={[styles.slotTime, { color: colors.muted }]}>{slot.startTime} – {slot.endTime}</Text>
                    </View>
                    <View style={styles.slotRight}>
                      <View style={[styles.statusPill, { backgroundColor: slot.isAvailable && !slot.isBlocked ? colors.success + '22' : colors.error + '22' }]}>
                        <Text style={{ fontSize: 11, fontWeight: '600', color: slot.isAvailable && !slot.isBlocked ? colors.success : colors.error }}>
                          {slot.isAvailable && !slot.isBlocked ? 'Available' : 'Booked'}
                        </Text>
                      </View>
                      <Pressable onPress={() => handleDeleteSlot(slot.id)} style={({ pressed }) => [styles.iconBtn, pressed && { opacity: 0.6 }]}>
                        <IconSymbol name="trash" size={16} color={colors.error} />
                      </Pressable>
                    </View>
                  </View>
                ))
              )}
            </View>
          )}

          {/* ── EVENTS ── */}
          {activeTab === 'events' && (
            <View style={[styles.section, { paddingHorizontal: hPad }]}>
              {showEventForm ? (
                <>
                  <SectionHeader title={editingEventId ? 'Edit Event' : 'New Event'} />
                  <View style={[styles.formCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <TextField label="Title" value={evTitle} onChangeText={setEvTitle} placeholder="Workshop title" />
                    <TextField label="Date (YYYY-MM-DD)" value={evDate} onChangeText={setEvDate} placeholder="2026-04-20" keyboardType="numbers-and-punctuation" />
                    <View style={styles.row2}>
                      <View style={styles.flex1}><TextField label="Start Time" value={evStart} onChangeText={setEvStart} placeholder="10:00" keyboardType="numbers-and-punctuation" /></View>
                      <View style={styles.flex1}><TextField label="End Time" value={evEnd} onChangeText={setEvEnd} placeholder="12:00" keyboardType="numbers-and-punctuation" /></View>
                    </View>
                    <TextField label="Location" value={evLocation} onChangeText={setEvLocation} placeholder="Online — Zoom" />
                    <View style={styles.textAreaWrap}>
                      <Text style={[styles.fieldLabel, { color: colors.muted }]}>Description</Text>
                      <TextInput value={evDesc} onChangeText={setEvDesc} placeholder="Event description…" placeholderTextColor={colors.muted} multiline style={[styles.textArea, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} />
                    </View>
                    <View style={styles.row2}>
                      <Button label="Cancel" onPress={() => setShowEventForm(false)} variant="secondary" />
                      <View style={styles.flex1}><Button label={editingEventId ? 'Save Changes' : 'Create Event'} onPress={handleSaveEvent} fullWidth /></View>
                    </View>
                  </View>
                </>
              ) : (
                <>
                  <View style={styles.sectionActionRow}>
                    <Button label="+ New Event" onPress={() => openEventForm()} size="sm" />
                  </View>
                  {events.length === 0 ? (
                    <EmptyState icon="calendar" title="No events" description="Create program events for users to browse." />
                  ) : (
                    events.sort((a, b) => a.date.localeCompare(b.date)).map(event => (
                      <View key={event.id} style={[styles.eventRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <Pressable style={styles.eventInfo} onPress={() => router.push(`/event/${event.id}` as any)}>
                          <Text style={[styles.eventTitle, { color: colors.foreground }]}>{event.title}</Text>
                          <Text style={[styles.eventDate, { color: colors.muted }]}>{dayjs(event.date).format('MMM D, YYYY')} · {event.startTime}</Text>
                          <Text style={[styles.eventCat, { color: colors.primary }]}>{event.category}</Text>
                        </Pressable>
                        <View style={styles.eventActions}>
                          <Pressable onPress={() => openEventForm(event.id)} style={({ pressed }) => [styles.iconBtn, pressed && { opacity: 0.6 }]}>
                            <IconSymbol name="pencil" size={16} color={colors.primary} />
                          </Pressable>
                          <Pressable onPress={() => handleDeleteEvent(event.id)} style={({ pressed }) => [styles.iconBtn, pressed && { opacity: 0.6 }]}>
                            <IconSymbol name="trash" size={16} color={colors.error} />
                          </Pressable>
                        </View>
                      </View>
                    ))
                  )}
                </>
              )}
            </View>
          )}

          {/* ── PROFILE ── */}
          {activeTab === 'profile' && (
            <View style={[styles.section, { paddingHorizontal: hPad }]}>
              <SectionHeader title="Edit Profile Content" />
              <View style={[styles.formCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <TextField label="Full Name" value={profName} onChangeText={setProfName} placeholder="Dr. Sarah Mitchell" />
                <TextField label="Title / Role" value={profTitle} onChangeText={setProfTitle} placeholder="Executive Coach" />
                <TextField label="Short Bio" value={profShortBio} onChangeText={setProfShortBio} placeholder="One-line bio shown on home screen" />
                <View style={styles.textAreaWrap}>
                  <Text style={[styles.fieldLabel, { color: colors.muted }]}>Long Bio</Text>
                  <TextInput value={profLongBio} onChangeText={setProfLongBio} placeholder="Full about content…" placeholderTextColor={colors.muted} multiline style={[styles.textArea, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background, minHeight: 120 }]} />
                </View>
                <View style={styles.textAreaWrap}>
                  <Text style={[styles.fieldLabel, { color: colors.muted }]}>Qualifications (one per line)</Text>
                  <TextInput value={profQuals} onChangeText={setProfQuals} placeholder="PhD, Organizational Psychology — Stanford" placeholderTextColor={colors.muted} multiline style={[styles.textArea, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} />
                </View>
                <View style={styles.textAreaWrap}>
                  <Text style={[styles.fieldLabel, { color: colors.muted }]}>Services (one per line)</Text>
                  <TextInput value={profServices} onChangeText={setProfServices} placeholder="Executive Coaching" placeholderTextColor={colors.muted} multiline style={[styles.textArea, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} />
                </View>
                <Button label="Save Profile" onPress={handleSaveProfile} loading={profSaving} fullWidth />
              </View>
            </View>
          )}

          {/* ── PDFs ── */}
          {activeTab === 'pdfs' && (
            <View style={[styles.section, { paddingHorizontal: hPad }]}>
              <SectionHeader title="Document 1" />
              <View style={[styles.formCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <TextField label="Title" value={pdf1Title} onChangeText={setPdf1Title} placeholder="Leadership Foundations Guide" />
                <TextField label="Description" value={pdf1Desc} onChangeText={setPdf1Desc} placeholder="Short description of this document" />
                <TextField label="PDF URL" value={pdf1Url} onChangeText={setPdf1Url} placeholder="https://example.com/doc1.pdf" keyboardType="url" autoCapitalize="none" />
              </View>

              <SectionHeader title="Document 2" />
              <View style={[styles.formCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <TextField label="Title" value={pdf2Title} onChangeText={setPdf2Title} placeholder="Coaching Program Overview" />
                <TextField label="Description" value={pdf2Desc} onChangeText={setPdf2Desc} placeholder="Short description of this document" />
                <TextField label="PDF URL" value={pdf2Url} onChangeText={setPdf2Url} placeholder="https://example.com/doc2.pdf" keyboardType="url" autoCapitalize="none" />
              </View>

              <View style={styles.saveRow}>
                <Button label="Save Documents" onPress={handleSavePdfs} fullWidth />
              </View>
            </View>
          )}

          {/* ── CONTACT ── */}
          {activeTab === 'contact' && (
            <View style={[styles.section, { paddingHorizontal: hPad }]}>
              <SectionHeader title="Edit Contact Details" />
              <View style={[styles.formCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <TextField label="Phone" value={ctPhone} onChangeText={setCtPhone} placeholder="+1 (555) 234-5678" keyboardType="phone-pad" />
                <TextField label="Email" value={ctEmail} onChangeText={setCtEmail} placeholder="hello@example.com" keyboardType="email-address" autoCapitalize="none" />
                <TextField label="WhatsApp Number" value={ctWhatsapp} onChangeText={setCtWhatsapp} placeholder="+15552345678" keyboardType="phone-pad" />
                <TextField label="Address" value={ctAddress} onChangeText={setCtAddress} placeholder="123 Main St, City, State" />
                <TextField label="Website URL" value={ctWebsite} onChangeText={setCtWebsite} placeholder="https://example.com" keyboardType="url" autoCapitalize="none" />
                <TextField label="Google Maps URL" value={ctMapUrl} onChangeText={setCtMapUrl} placeholder="https://maps.google.com/?q=..." keyboardType="url" autoCapitalize="none" />
                <Button label="Save Contact Details" onPress={handleSaveContact} fullWidth />
              </View>
            </View>
          )}

          {/* ── NOTIFICATIONS ── */}
          {activeTab === 'notifications' && (
            <View style={[styles.section, { paddingHorizontal: hPad }]}>
              <SectionHeader title="Send Notification to All Users" />
              <View style={[styles.formCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <TextField label="Title" value={notifTitle} onChangeText={setNotifTitle} placeholder="Important update" />
                <View style={styles.textAreaWrap}>
                  <Text style={[styles.fieldLabel, { color: colors.muted }]}>Message</Text>
                  <TextInput value={notifBody} onChangeText={setNotifBody} placeholder="Write your message here…" placeholderTextColor={colors.muted} multiline style={[styles.textArea, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.background }]} />
                </View>
                <View style={[styles.infoBox, { backgroundColor: colors.surface2, borderColor: colors.border }]}>
                  <Text style={[styles.infoText, { color: colors.muted }]}>This will send an in-app notification to all registered users. Push delivery requires Firebase Cloud Messaging setup.</Text>
                </View>
                <Button label="Send Notification" onPress={handleSendNotification} loading={notifSending} fullWidth />
              </View>
            </View>
          )}

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  // Page heading
  pageHead: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 8 },
  backText: { fontSize: 14, fontWeight: '500' },
  pageTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pageTitle: { fontSize: 24, fontWeight: '700', letterSpacing: -0.4 },
  adminBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 5 },
  adminBadgeText: { fontSize: 11, fontWeight: '600' },
  pageDivider: { height: StyleSheet.hairlineWidth, marginHorizontal: 20, marginBottom: 8 },
  statsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 20, paddingBottom: 8 },
  statCard: { flex: 1, padding: 12, borderRadius: 12, borderWidth: 1, alignItems: 'center', gap: 4 },
  statValue: { fontSize: 22, fontWeight: '700' },
  statLabel: { fontSize: 11, textAlign: 'center' },
  tabScroll: { flexGrow: 0 },
  tabScrollContent: { paddingHorizontal: 16, gap: 4 },
  tab: { paddingHorizontal: 10, paddingVertical: 10 },
  tabInner: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  tabLabel: { fontSize: 12, fontWeight: '600' },
  tabBadge: { width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  tabBadgeText: { color: '#FFF', fontSize: 9, fontWeight: '700' },
  scroll: {},
  section: { paddingTop: 8 },
  formCard: { borderRadius: 14, borderWidth: 1, padding: 16, gap: 14, marginBottom: 8 },
  row2: { flexDirection: 'row', gap: 12 },
  flex1: { flex: 1 },
  fieldLabel: { fontSize: 13, fontWeight: '500', marginBottom: 6 },
  textAreaWrap: { gap: 0 },
  textArea: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 14, lineHeight: 20, minHeight: 80, textAlignVertical: 'top' },
  saveRow: { marginTop: 4 },
  sectionActionRow: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 8 },
  bookingItem: { borderRadius: 14, borderWidth: 1, marginBottom: 12, overflow: 'hidden' },
  adminActions: { flexDirection: 'row', gap: 8, padding: 12 },
  noteForm: { padding: 12, gap: 10 },
  noteInput: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 14, minHeight: 72, textAlignVertical: 'top' },
  noteActions: { flexDirection: 'row', gap: 10, justifyContent: 'flex-end' },
  slotRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  slotDate: { fontSize: 14, fontWeight: '600' },
  slotTime: { fontSize: 13, marginTop: 2 },
  slotRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  statusPill: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  iconBtn: { padding: 8 },
  eventRow: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8, gap: 8 },
  eventInfo: { flex: 1 },
  eventTitle: { fontSize: 14, fontWeight: '600' },
  eventDate: { fontSize: 12, marginTop: 2 },
  eventCat: { fontSize: 11, fontWeight: '500', marginTop: 4, textTransform: 'capitalize' },
  eventActions: { flexDirection: 'row', gap: 4 },
  infoBox: { borderRadius: 10, padding: 12, borderWidth: 1 },
  infoText: { fontSize: 13, lineHeight: 18 },
  bottomSpacer: { height: 16 },
});
