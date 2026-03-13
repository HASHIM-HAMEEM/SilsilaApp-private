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
import { useResponsive } from '@/hooks/use-responsive';
import { SEED_PROFILE, SEED_EVENTS } from '@/lib/seed-data';

// ─── Quick Action Item ────────────────────────────────────────────────────────
function QuickAction({
  icon, label, sublabel, onPress, accent,
}: {
  icon: string; label: string; sublabel: string; onPress: () => void; accent?: boolean;
}) {
  const colors = useColors();
  const { isTablet, fs } = useResponsive();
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
          // On tablet show 4 per row, on phone 2 per row
          width: isTablet ? '23%' : '47.5%',
        },
      ]}
    >
      <Text style={[styles.quickActionIcon, { fontSize: fs(22) }]}>{icon}</Text>
      <Text
        style={[styles.quickActionLabel, { color: accent ? '#FFFFFF' : colors.foreground, fontSize: fs(14) }]}
        numberOfLines={1}
      >
        {label}
      </Text>
      <Text
        style={[styles.quickActionSub, { color: accent ? 'rgba(255,255,255,0.75)' : colors.muted, fontSize: fs(11) }]}
        numberOfLines={2}
      >
        {sublabel}
      </Text>
    </Pressable>
  );
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({ title }: { title: string }) {
  const colors = useColors();
  const { fs } = useResponsive();
  return (
    <Text style={[styles.sectionHeader, { color: colors.muted, fontSize: fs(11) }]}>
      {title.toUpperCase()}
    </Text>
  );
}

// ─── Upcoming Event Row ───────────────────────────────────────────────────────
function EventRow({
  title, date, time, location, onPress,
}: {
  title: string; date: string; time: string; location: string; onPress: () => void;
}) {
  const colors = useColors();
  const { fs } = useResponsive();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.eventRow,
        { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.7 : 1 },
      ]}
    >
      <View style={[styles.eventDot, { backgroundColor: colors.primary }]} />
      <View style={styles.eventRowContent}>
        <Text style={[styles.eventRowTitle, { color: colors.foreground, fontSize: fs(14) }]} numberOfLines={1}>
          {title}
        </Text>
        <Text style={[styles.eventRowMeta, { color: colors.muted, fontSize: fs(12) }]} numberOfLines={1}>
          {date} · {time} · {location}
        </Text>
      </View>
      <Text style={[styles.chevron, { color: colors.muted, fontSize: fs(18) }]}>›</Text>
    </Pressable>
  );
}

// ─── Home Screen ─────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuthStore();
  const { notifications } = useAppDataStore();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();

  const profile = SEED_PROFILE;
  const upcomingEvents = useMemo(
    () => SEED_EVENTS.filter((e) => e.status === 'upcoming').slice(0, 3),
    [],
  );

  const unreadCount = notifications.filter(
    (n: { userId: string; isRead: boolean }) => n.userId === user?.id && !n.isRead,
  ).length;

  const greeting = 'As-salamu Alaykum';

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingHorizontal: hPad,
            paddingTop: 16,
            paddingBottom: 40,
            // On tablet, center content
            alignSelf: isTablet ? 'center' : undefined,
            width: isTablet ? Math.min(contentWidth, width) : undefined,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Top Bar ── */}
        <View style={styles.topBar}>
          <View style={styles.topBarLeft}>
            <Text style={[styles.greeting, { color: colors.muted, fontSize: fs(13) }]}>
              {greeting}
            </Text>
            <Text
              style={[styles.userName, { color: colors.foreground, fontSize: fs(22) }]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {user ? user.fullName : 'Guest'}
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/notifications')}
            style={({ pressed }) => [styles.notifBtn, { opacity: pressed ? 0.6 : 1 }]}
          >
            <Text style={[styles.notifIcon, { fontSize: fs(22) }]}>🔔</Text>
            {unreadCount > 0 && (
              <View style={[styles.notifBadge, { backgroundColor: colors.error }]}>
                <Text style={[styles.notifBadgeText, { fontSize: fs(9) }]}>
                  {unreadCount > 9 ? '9+' : unreadCount}
                </Text>
              </View>
            )}
          </Pressable>
        </View>

        {/* ── Divider ── */}
        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* ── Sheikh Profile Card ── */}
        <View style={[styles.profileCard, { borderColor: colors.border, backgroundColor: colors.surface }]}>
          <View style={styles.profileCardRow}>
            <View style={[
              styles.profileAvatar,
              {
                backgroundColor: colors.primaryMuted,
                borderColor: colors.primary,
                width: fs(52),
                height: fs(52),
                borderRadius: fs(26),
              },
            ]}>
              <Text style={[styles.profileAvatarText, { color: colors.primary, fontSize: fs(22) }]}>
                {profile.fullName.charAt(0)}
              </Text>
            </View>
            <View style={styles.profileCardText}>
              <Text
                style={[styles.profileName, { color: colors.foreground, fontSize: fs(17) }]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {profile.fullName}
              </Text>
              <Text style={[styles.profileTitle, { color: colors.primary, fontSize: fs(12) }]} numberOfLines={1}>
                {profile.title}
              </Text>
              <Text style={[styles.profileBio, { color: colors.muted, fontSize: fs(13), lineHeight: fs(19) }]} numberOfLines={2}>
                {profile.shortBio}
              </Text>
            </View>
          </View>
          <Pressable
            onPress={() => router.push('/about')}
            style={({ pressed }) => [
              styles.profileReadMore,
              { borderColor: colors.border, opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Text style={[styles.profileReadMoreText, { color: colors.primary, fontSize: fs(12) }]}>
              Read More
            </Text>
          </Pressable>
        </View>

        {/* ── Bismillah Banner ── */}
        <View style={[
          styles.bismillahBanner,
          { backgroundColor: colors.primaryMuted, borderColor: colors.primary },
        ]}>
          <Text style={[styles.bismillahArabic, { color: colors.primary, fontSize: fs(20) }]}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </Text>
          <Text style={[styles.bismillahTranslit, { color: colors.primary, fontSize: fs(11) }]}>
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
              <Pressable
                onPress={() => router.push('/(tabs)/calendar')}
                style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
              >
                <Text style={[styles.seeAll, { color: colors.primary, fontSize: fs(13) }]}>
                  See all
                </Text>
              </Pressable>
            </View>
            {upcomingEvents.map((event) => (
              <EventRow
                key={event.id}
                title={event.title}
                date={new Date(event.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                time={event.startTime}
                location={event.location}
                onPress={() => router.push(`/event/${event.id}` as any)}
              />
            ))}
          </>
        )}

        {/* ── My Mulaqat shortcut ── */}
        {user && (
          <>
            <SectionHeader title="My Mulaqat" />
            <Pressable
              onPress={() => router.push('/my-appointments')}
              style={({ pressed }) => [
                styles.linkRow,
                { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={[styles.linkRowText, { color: colors.foreground, fontSize: fs(14) }]}>
                View My Appointments
              </Text>
              <Text style={[styles.chevron, { color: colors.muted, fontSize: fs(18) }]}>›</Text>
            </Pressable>
          </>
        )}

        {/* ── Contact shortcut ── */}
        <SectionHeader title="Contact" />
        <Pressable
          onPress={() => router.push('/contact')}
          style={({ pressed }) => [
            styles.linkRow,
            { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Text style={[styles.linkRowText, { color: colors.foreground, fontSize: fs(14) }]}>
            Contact the Khanqah
          </Text>
          <Text style={[styles.chevron, { color: colors.muted, fontSize: fs(18) }]}>›</Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {},
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 8,
  },
  topBarLeft: {
    flex: 1,
    minWidth: 0,
  },
  greeting: {
    fontWeight: '400',
    letterSpacing: 0.2,
    marginBottom: 2,
  },
  userName: {
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  notifBtn: {
    position: 'relative',
    padding: 4,
    flexShrink: 0,
  },
  notifIcon: {},
  notifBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  notifBadgeText: {
    color: '#FFFFFF',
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
  profileCardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  profileAvatar: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  profileAvatarText: {
    fontWeight: '700',
  },
  profileCardText: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },
  profileName: {
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  profileTitle: {
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  profileBio: {},
  profileReadMore: {
    alignSelf: 'flex-start',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 2,
  },
  profileReadMoreText: {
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
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  bismillahTranslit: {
    fontWeight: '400',
    textAlign: 'center',
    letterSpacing: 0.3,
    opacity: 0.8,
  },
  sectionHeader: {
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
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
    padding: 14,
    gap: 4,
  },
  quickActionIcon: {
    marginBottom: 4,
  },
  quickActionLabel: {
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  quickActionSub: {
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
    minWidth: 0,
    gap: 2,
  },
  eventRowTitle: {
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  eventRowMeta: {
    lineHeight: 16,
  },
  chevron: {
    fontWeight: '300',
    flexShrink: 0,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  linkRowText: {
    fontWeight: '500',
    flex: 1,
    minWidth: 0,
  },
});
