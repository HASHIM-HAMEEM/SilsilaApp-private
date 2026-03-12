import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Avatar } from '@/components/ui/avatar';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import dayjs from 'dayjs';

// ─── Quick actions — Notion-style list rows ───────────────────────────────────
const QUICK_ACTIONS = [
  { id: 'book',     label: 'Book a Time',       sub: 'Request an appointment',    icon: 'plus.circle.fill' as const, route: '/(tabs)/book' },
  { id: 'calendar', label: 'Program',            sub: 'Browse upcoming events',    icon: 'calendar'         as const, route: '/(tabs)/calendar' },
  { id: 'pdf1',     label: 'Guide',              sub: 'Open document',             icon: 'doc.text.fill'    as const, route: '/pdf-viewer?id=pdf-001' },
  { id: 'pdf2',     label: 'Overview',           sub: 'Open document',             icon: 'doc.text.fill'    as const, route: '/pdf-viewer?id=pdf-002' },
  { id: 'contact',  label: 'Contact',            sub: 'Get in touch',              icon: 'envelope.fill'    as const, route: '/contact' },
];

function greeting() {
  const h = dayjs().hour();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

// ─── Event row — minimal Notion-style ────────────────────────────────────────
function EventRow({
  title, date, startTime, category, onPress, colors,
}: {
  title: string; date: string; startTime: string; category: string;
  onPress: () => void; colors: ReturnType<typeof useColors>;
}) {
  const formattedDate = dayjs(date).format('ddd, MMM D');
  const catColors: Record<string, string> = {
    workshop: '#7C3AED', seminar: '#0B6E99', webinar: '#2D6A4F',
    consultation: '#AD5700', other: '#9B9A97',
  };
  const dot = catColors[category] ?? '#9B9A97';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.eventRow,
        { borderBottomColor: colors.border },
        pressed && { backgroundColor: colors.surface2 },
      ]}
    >
      <View style={[styles.eventDot, { backgroundColor: dot }]} />
      <View style={styles.eventRowContent}>
        <Text style={[styles.eventRowTitle, { color: colors.foreground }]} numberOfLines={1}>{title}</Text>
        <Text style={[styles.eventRowMeta, { color: colors.muted }]}>{formattedDate} · {startTime}</Text>
      </View>
      <IconSymbol name="chevron.right" size={14} color={colors.muted} />
    </Pressable>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuthStore();
  const { profile, events, getUnreadCount } = useAppDataStore();
  const unread = user ? getUnreadCount(user.id) : 0;

  const upcomingEvents = events
    .filter(e => e.date >= dayjs().format('YYYY-MM-DD') && e.status === 'upcoming')
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Top bar ── */}
        <View style={styles.topBar}>
          <View style={styles.topBarLeft}>
            <Text style={[styles.greetingText, { color: colors.muted }]}>{greeting()}</Text>
            <Text style={[styles.userName, { color: colors.foreground }]}>
              {user ? user.fullName.split(' ')[0] : 'Welcome'}
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/notifications' as any)}
            style={({ pressed }) => [
              styles.notifBtn,
              { backgroundColor: colors.surface, borderColor: colors.border },
              pressed && { opacity: 0.6 },
            ]}
            accessibilityLabel="Notifications"
          >
            <IconSymbol name="bell.fill" size={18} color={unread > 0 ? colors.primary : colors.muted} />
            {unread > 0 && (
              <View style={[styles.badge, { backgroundColor: colors.primary }]}>
                <Text style={styles.badgeText}>{unread > 9 ? '9+' : unread}</Text>
              </View>
            )}
          </Pressable>
        </View>

        {/* ── Profile summary — flat Notion-style card ── */}
        <Pressable
          onPress={() => router.push('/about' as any)}
          style={({ pressed }) => [
            styles.profileCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
            pressed && { backgroundColor: colors.surface2 },
          ]}
        >
          <Avatar name={profile.fullName} imageUrl={profile.imageUrl} size={48} />
          <View style={styles.profileCardContent}>
            <Text style={[styles.profileName, { color: colors.foreground }]}>{profile.fullName}</Text>
            <Text style={[styles.profileTitle, { color: colors.muted }]}>{profile.title}</Text>
            <Text style={[styles.profileBio, { color: colors.muted }]} numberOfLines={2}>{profile.shortBio}</Text>
          </View>
          <IconSymbol name="chevron.right" size={14} color={colors.muted} />
        </Pressable>

        {/* ── Quick actions — Notion-style section ── */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>QUICK ACTIONS</Text>
          <View style={[styles.listCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {QUICK_ACTIONS.map((action, idx) => (
              <React.Fragment key={action.id}>
                <Pressable
                  onPress={() => router.push(action.route as any)}
                  style={({ pressed }) => [
                    styles.actionRow,
                    pressed && { backgroundColor: colors.surface2 },
                  ]}
                >
                  <View style={[styles.actionIconWrap, { backgroundColor: colors.surface2 }]}>
                    <IconSymbol name={action.icon} size={18} color={colors.primary} />
                  </View>
                  <View style={styles.actionRowText}>
                    <Text style={[styles.actionRowTitle, { color: colors.foreground }]}>{action.label}</Text>
                    <Text style={[styles.actionRowSub, { color: colors.muted }]}>{action.sub}</Text>
                  </View>
                  <IconSymbol name="chevron.right" size={14} color={colors.muted} />
                </Pressable>
                {idx < QUICK_ACTIONS.length - 1 && (
                  <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />
                )}
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* ── Upcoming events ── */}
        {upcomingEvents.length > 0 && (
          <View style={styles.sectionBlock}>
            <View style={styles.sectionLabelRow}>
              <Text style={[styles.sectionLabel, { color: colors.muted }]}>UPCOMING</Text>
              <Pressable
                onPress={() => router.push('/(tabs)/calendar' as any)}
                style={({ pressed }) => [pressed && { opacity: 0.6 }]}
              >
                <Text style={[styles.sectionAction, { color: colors.primary }]}>See all</Text>
              </Pressable>
            </View>
            <View style={[styles.listCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {upcomingEvents.map((event, idx) => (
                <React.Fragment key={event.id}>
                  <EventRow
                    title={event.title}
                    date={event.date}
                    startTime={event.startTime}
                    category={event.category}
                    onPress={() => router.push(`/event/${event.id}` as any)}
                    colors={colors}
                  />
                  {idx < upcomingEvents.length - 1 && (
                    <View style={[styles.rowDivider, { backgroundColor: colors.border, marginLeft: 44 }]} />
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>
        )}

        {/* ── Book CTA — minimal inline block ── */}
        <View style={styles.sectionBlock}>
          <View style={[styles.ctaBlock, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.ctaContent}>
              <Text style={[styles.ctaTitle, { color: colors.foreground }]}>Ready to book?</Text>
              <Text style={[styles.ctaDesc, { color: colors.muted }]}>
                Browse available slots and request your appointment.
              </Text>
            </View>
            <Pressable
              onPress={() => router.push('/(tabs)/book' as any)}
              style={({ pressed }) => [
                styles.ctaBtn,
                { backgroundColor: colors.primary },
                pressed && { opacity: 0.85 },
              ]}
            >
              <Text style={styles.ctaBtnText}>Book a Time</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },

  // Top bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  topBarLeft: { gap: 2 },
  greetingText: { fontSize: 13, fontWeight: '400', letterSpacing: 0.1 },
  userName: { fontSize: 26, fontWeight: '700', letterSpacing: -0.5, marginTop: 2 },
  notifBtn: {
    width: 36, height: 36, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, marginTop: 4,
  },
  badge: {
    position: 'absolute', top: -3, right: -3,
    minWidth: 16, height: 16, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: { color: '#FFF', fontSize: 9, fontWeight: '700' },

  // Profile card — flat, no color fill
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    gap: 14,
  },
  profileCardContent: { flex: 1, gap: 2 },
  profileName: { fontSize: 15, fontWeight: '600', letterSpacing: -0.1 },
  profileTitle: { fontSize: 13, fontWeight: '400' },
  profileBio: { fontSize: 13, lineHeight: 18, marginTop: 2 },

  // Section blocks
  sectionBlock: { paddingHorizontal: 20, marginBottom: 24 },
  sectionLabelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  sectionLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8, marginBottom: 8 },
  sectionAction: { fontSize: 13, fontWeight: '500' },

  // List card — Notion-style bordered container
  listCard: {
    borderRadius: 10,
    borderWidth: 1,
    overflow: 'hidden',
  },

  // Action rows
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
  },
  actionIconWrap: {
    width: 32, height: 32, borderRadius: 7,
    alignItems: 'center', justifyContent: 'center',
  },
  actionRowText: { flex: 1, gap: 1 },
  actionRowTitle: { fontSize: 15, fontWeight: '500', letterSpacing: -0.1 },
  actionRowSub: { fontSize: 12, fontWeight: '400' },
  rowDivider: { height: StyleSheet.hairlineWidth, marginLeft: 58 },

  // Event rows
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
  },
  eventDot: { width: 8, height: 8, borderRadius: 4 },
  eventRowContent: { flex: 1, gap: 2 },
  eventRowTitle: { fontSize: 15, fontWeight: '500', letterSpacing: -0.1 },
  eventRowMeta: { fontSize: 12, fontWeight: '400' },

  // CTA block
  ctaBlock: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  ctaContent: { gap: 4 },
  ctaTitle: { fontSize: 16, fontWeight: '600', letterSpacing: -0.2 },
  ctaDesc: { fontSize: 14, lineHeight: 20 },
  ctaBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 9,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  ctaBtnText: { color: '#FFF', fontSize: 14, fontWeight: '600', letterSpacing: -0.1 },

  bottomSpacer: { height: 16 },
});
