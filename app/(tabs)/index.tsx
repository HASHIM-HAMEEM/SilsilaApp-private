import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { SectionHeader } from '@/components/ui/section-header';
import { EventCard } from '@/components/ui/event-card';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import dayjs from 'dayjs';

const QUICK_ACTIONS = [
  { id: 'book', label: 'Book a Time', icon: 'plus.circle.fill' as const, color: '#2D6A4F', route: '/(tabs)/book' },
  { id: 'calendar', label: 'Program', icon: 'calendar' as const, color: '#7C3AED', route: '/(tabs)/calendar' },
  { id: 'pdf1', label: 'Guide', icon: 'doc.text.fill' as const, color: '#DC2626', route: '/pdf-viewer?id=pdf-001' },
  { id: 'pdf2', label: 'Overview', icon: 'doc.text.fill' as const, color: '#0369A1', route: '/pdf-viewer?id=pdf-002' },
  { id: 'contact', label: 'Contact', icon: 'envelope.fill' as const, color: '#B45309', route: '/contact' },
];

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuthStore();
  const { profile, events, getUnreadCount } = useAppDataStore();
  const unread = user ? getUnreadCount(user.id) : 0;

  const greeting = () => {
    const h = dayjs().hour();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const upcomingEvents = events
    .filter(e => e.date >= dayjs().format('YYYY-MM-DD') && e.status === 'upcoming')
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <View>
            <Text style={[styles.greeting, { color: colors.muted }]}>{greeting()}</Text>
            <Text style={[styles.userName, { color: colors.foreground }]}>
              {user ? user.fullName.split(' ')[0] : 'Welcome'}
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/notifications' as any)}
            style={({ pressed }) => [styles.notifBtn, { backgroundColor: colors.surface2 }, pressed && { opacity: 0.7 }]}
          >
            <IconSymbol name="bell.fill" size={20} color={colors.foreground} />
            {unread > 0 && (
              <View style={[styles.badge, { backgroundColor: colors.primary }]}>
                <Text style={styles.badgeText}>{unread > 9 ? '9+' : unread}</Text>
              </View>
            )}
          </Pressable>
        </View>

        {/* Profile card */}
        <Pressable
          onPress={() => router.push('/about' as any)}
          style={({ pressed }) => [styles.profileCard, { backgroundColor: colors.primary }, pressed && { opacity: 0.9 }]}
        >
          <Avatar name={profile.fullName} imageUrl={profile.imageUrl} size={56} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profile.fullName}</Text>
            <Text style={styles.profileTitle}>{profile.title}</Text>
            <Text style={styles.profileBio} numberOfLines={2}>{profile.shortBio}</Text>
          </View>
          <IconSymbol name="chevron.right" size={18} color="rgba(255,255,255,0.6)" />
        </Pressable>

        {/* Quick actions */}
        <SectionHeader title="Quick Actions" />
        <View style={styles.actionsGrid}>
          {QUICK_ACTIONS.map(action => (
            <Pressable
              key={action.id}
              onPress={() => router.push(action.route as any)}
              style={({ pressed }) => [
                styles.actionItem,
                { backgroundColor: colors.surface, borderColor: colors.border },
                pressed && { opacity: 0.7, transform: [{ scale: 0.97 }] },
              ]}
            >
              <View style={[styles.actionIcon, { backgroundColor: `${action.color}15` }]}>
                <IconSymbol name={action.icon} size={22} color={action.color} />
              </View>
              <Text style={[styles.actionLabel, { color: colors.foreground }]}>{action.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Upcoming events */}
        {upcomingEvents.length > 0 && (
          <>
            <SectionHeader
              title="Upcoming Events"
              actionLabel="See all"
              onAction={() => router.push('/(tabs)/calendar' as any)}
            />
            <View style={styles.eventsList}>
              {upcomingEvents.map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  onPress={() => router.push(`/event/${event.id}` as any)}
                  compact
                />
              ))}
            </View>
          </>
        )}

        {/* Book CTA */}
        <Card style={styles.ctaCard}>
          <Text style={[styles.ctaTitle, { color: colors.foreground }]}>Ready to book?</Text>
          <Text style={[styles.ctaDesc, { color: colors.muted }]}>
            Browse available time slots and request your appointment.
          </Text>
          <Pressable
            onPress={() => router.push('/(tabs)/book' as any)}
            style={({ pressed }) => [styles.ctaBtn, { backgroundColor: colors.primary }, pressed && { opacity: 0.85 }]}
          >
            <Text style={styles.ctaBtnText}>Book a Time</Text>
          </Pressable>
        </Card>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 24 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  greeting: { fontSize: 13, fontWeight: '500' },
  userName: { fontSize: 24, fontWeight: '700', letterSpacing: -0.3, marginTop: 2 },
  notifBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: 6, right: 6, width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#FFF', fontSize: 9, fontWeight: '700' },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 16,
    padding: 16,
    borderRadius: 16,
    gap: 14,
  },
  profileInfo: { flex: 1 },
  profileName: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  profileTitle: { color: 'rgba(255,255,255,0.75)', fontSize: 12, marginTop: 2 },
  profileBio: { color: 'rgba(255,255,255,0.65)', fontSize: 12, marginTop: 4, lineHeight: 17 },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 8,
  },
  actionItem: {
    width: '30%',
    flexGrow: 1,
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  actionIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { fontSize: 12, fontWeight: '500', textAlign: 'center' },
  eventsList: { paddingHorizontal: 20 },
  ctaCard: { marginHorizontal: 20, marginTop: 8, gap: 8 },
  ctaTitle: { fontSize: 17, fontWeight: '700' },
  ctaDesc: { fontSize: 14, lineHeight: 20 },
  ctaBtn: { marginTop: 8, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10, alignItems: 'center' },
  ctaBtnText: { color: '#FFF', fontSize: 15, fontWeight: '600' },
  bottomSpacer: { height: 16 },
});
