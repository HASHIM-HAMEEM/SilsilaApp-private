import React, { useMemo } from 'react';
import {
  ScrollView,
  Text,
  View,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import { SEED_PROFILE, SEED_EVENTS } from '@/lib/seed-data';

// ─── Quick Action Item ────────────────────────────────────────────────────────
function QuickAction({
  icon,
  label,
  sublabel,
  onPress,
  accent,
}: {
  icon: string;
  label: string;
  sublabel: string;
  onPress: () => void;
  accent?: boolean;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={() => {
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={({ pressed }) => [
        styles.quickAction,
        {
          backgroundColor: accent ? colors.primary : colors.surface,
          borderColor: accent ? colors.primary : colors.border,
          opacity: pressed ? 0.75 : 1,
          transform: [{ scale: pressed ? 0.97 : 1 }],
        },
      ]}
    >
      <Text style={styles.quickActionIcon}>{icon}</Text>
      <Text
        style={[
          styles.quickActionLabel,
          { color: accent ? '#FFFFFF' : colors.foreground },
        ]}
      >
        {label}
      </Text>
      <Text
        style={[
          styles.quickActionSub,
          { color: accent ? 'rgba(255,255,255,0.75)' : colors.muted },
        ]}
      >
        {sublabel}
      </Text>
    </Pressable>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({ title }: { title: string }) {
  const colors = useColors();
  return (
    <Text style={[styles.sectionHeader, { color: colors.muted }]}>{title.toUpperCase()}</Text>
  );
}

// ─── Upcoming Event Row ───────────────────────────────────────────────────────
function EventRow({
  title,
  date,
  time,
  location,
  onPress,
}: {
  title: string;
  date: string;
  time: string;
  location: string;
  onPress: () => void;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.eventRow,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View style={[styles.eventDot, { backgroundColor: colors.primary }]} />
      <View style={styles.eventRowContent}>
        <Text style={[styles.eventRowTitle, { color: colors.foreground }]} numberOfLines={1}>
          {title}
        </Text>
        <Text style={[styles.eventRowMeta, { color: colors.muted }]}>
          {date} · {time} · {location}
        </Text>
      </View>
      <Text style={[styles.chevron, { color: colors.muted }]}>›</Text>
    </Pressable>
  );
}

// ─── Home Screen ─────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuthStore();
  const { notifications } = useAppDataStore();

  const profile = SEED_PROFILE;
  const upcomingEvents = useMemo(
    () => SEED_EVENTS.filter((e) => e.status === 'upcoming').slice(0, 3),
    [],
  );

  const unreadCount = notifications.filter(
    (n: { userId: string; isRead: boolean }) => n.userId === user?.id && !n.isRead,
  ).length;

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'As-salamu Alaykum';
    if (hour < 17) return 'As-salamu Alaykum';
    return 'As-salamu Alaykum';
  }, []);

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Top Bar ── */}
        <View style={styles.topBar}>
          <View>
            <Text style={[styles.greeting, { color: colors.muted }]}>{greeting}</Text>
            <Text style={[styles.userName, { color: colors.foreground }]}>
              {user ? user.fullName : 'Guest'}
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/notifications')}
            style={({ pressed }) => [styles.notifBtn, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={styles.notifIcon}>🔔</Text>
            {unreadCount > 0 && (
              <View style={[styles.notifBadge, { backgroundColor: colors.error }]}>
                <Text style={styles.notifBadgeText}>{unreadCount}</Text>
              </View>
            )}
          </Pressable>
        </View>

        {/* ── Divider ── */}
        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* ── Sheikh Profile Card ── */}
        <View style={[styles.profileCard, { borderColor: colors.border, backgroundColor: colors.surface }]}>
          <View style={[styles.profileAvatar, { backgroundColor: colors.primaryMuted, borderColor: colors.primary }]}>
            <Text style={[styles.profileAvatarText, { color: colors.primary }]}>
              {profile.fullName.charAt(0)}
            </Text>
          </View>
          <View style={styles.profileCardText}>
            <Text style={[styles.profileName, { color: colors.foreground }]}>
              {profile.fullName}
            </Text>
            <Text style={[styles.profileTitle, { color: colors.primary }]}>
              {profile.title}
            </Text>
            <Text style={[styles.profileBio, { color: colors.muted }]} numberOfLines={2}>
              {profile.shortBio}
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/about')}
            style={({ pressed }) => [
              styles.profileReadMore,
              { borderColor: colors.border, opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Text style={[styles.profileReadMoreText, { color: colors.primary }]}>
              Read More
            </Text>
          </Pressable>
        </View>

        {/* ── Bismillah Banner ── */}
        <View style={[styles.bismillahBanner, { backgroundColor: colors.primaryMuted, borderColor: colors.primary }]}>
          <Text style={[styles.bismillahArabic, { color: colors.primary }]}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </Text>
          <Text style={[styles.bismillahTranslit, { color: colors.primary }]}>
            Bismillāh ir-Raḥmān ir-Raḥīm
          </Text>
        </View>

        {/* ── Quick Actions ── */}
        <SectionHeader title="Quick Access" />
        <View style={styles.quickActionsGrid}>
          <QuickAction
            icon="📅"
            label="Book Mulaqat"
            sublabel="Request an appointment"
            accent
            onPress={() => router.push('/(tabs)/book')}
          />
          <QuickAction
            icon="📿"
            label="Daily Duas"
            sublabel="Morning · Evening · After Salah"
            onPress={() => router.push('/duas' as any)}
          />
          <QuickAction
            icon="🌿"
            label="Shajra Tayyiba"
            sublabel="Spiritual lineage"
            onPress={() => router.push('/shajra' as any)}
          />
          <QuickAction
            icon="📖"
            label="Documents"
            sublabel="PDFs & resources"
            onPress={() => router.push('/(tabs)/documents')}
          />
        </View>

        {/* ── Upcoming Events ── */}
        {upcomingEvents.length > 0 && (
          <>
            <View style={styles.sectionRow}>
              <SectionHeader title="Upcoming Programs" />
              <Pressable onPress={() => router.push('/(tabs)/calendar')}>
                <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
              </Pressable>
            </View>
            {upcomingEvents.map((event) => (
              <EventRow
                key={event.id}
                title={event.title}
                date={new Date(event.date).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'short',
                })}
                time={event.startTime}
                location={event.location}
                onPress={() => router.push(`/event/${event.id}`)}
              />
            ))}
          </>
        )}

        {/* ── My Appointments shortcut ── */}
        {user && (
          <>
            <SectionHeader title="My Mulaqat" />
            <Pressable
              onPress={() => router.push('/my-appointments')}
              style={({ pressed }) => [
                styles.myApptRow,
                { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={[styles.myApptText, { color: colors.foreground }]}>
                View My Appointments
              </Text>
              <Text style={[styles.chevron, { color: colors.muted }]}>›</Text>
            </Pressable>
          </>
        )}

        {/* ── Contact shortcut ── */}
        <SectionHeader title="Contact" />
        <Pressable
          onPress={() => router.push('/contact')}
          style={({ pressed }) => [
            styles.myApptRow,
            { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Text style={[styles.myApptText, { color: colors.foreground }]}>
            Contact the Khanqah
          </Text>
          <Text style={[styles.chevron, { color: colors.muted }]}>›</Text>
        </Pressable>

        <View style={{ height: 32 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  greeting: {
    fontSize: 13,
    fontWeight: '400',
    letterSpacing: 0.2,
    marginBottom: 2,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  notifBtn: {
    position: 'relative',
    padding: 4,
  },
  notifIcon: {
    fontSize: 22,
  },
  notifBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginBottom: 20,
  },
  profileCard: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    gap: 10,
  },
  profileAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatarText: {
    fontSize: 22,
    fontWeight: '700',
  },
  profileCardText: {
    gap: 3,
  },
  profileName: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  profileTitle: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  profileBio: {
    fontSize: 13,
    lineHeight: 19,
  },
  profileReadMore: {
    alignSelf: 'flex-start',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 2,
  },
  profileReadMoreText: {
    fontSize: 12,
    fontWeight: '600',
  },
  bismillahBanner: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 24,
    gap: 4,
  },
  bismillahArabic: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  bismillahTranslit: {
    fontSize: 11,
    fontWeight: '400',
    textAlign: 'center',
    letterSpacing: 0.3,
    opacity: 0.8,
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.8,
    marginBottom: 10,
    marginTop: 4,
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAll: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 10,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  quickAction: {
    width: '47.5%',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
    padding: 14,
    gap: 4,
  },
  quickActionIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  quickActionLabel: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  quickActionSub: {
    fontSize: 11,
    lineHeight: 15,
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
    gap: 12,
  },
  eventDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    flexShrink: 0,
  },
  eventRowContent: {
    flex: 1,
    gap: 2,
  },
  eventRowTitle: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  eventRowMeta: {
    fontSize: 12,
    lineHeight: 16,
  },
  chevron: {
    fontSize: 18,
    fontWeight: '300',
  },
  myApptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  myApptText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
