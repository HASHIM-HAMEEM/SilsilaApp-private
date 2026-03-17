import React from 'react';
import { useResponsive } from '@/hooks/use-responsive';
import { FlatList, View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { EmptyState } from '@/components/ui/empty-state';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import { allowsNotification, useNotificationPreferences } from '@/lib/notification-preferences';
import type { AppNotification } from '@/types';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

// Notification icon configs - colors are intentional semantic indicators, not theme text
// These are used as icon tint colors on semi-transparent backgrounds, not for text
const NOTIF_ICON_DEFS: Record<string, { icon: any; colorKey: 'warning' | 'success' | 'error' | 'primary' | 'muted' }> = {
  booking_submitted: { icon: 'clock.fill',           colorKey: 'warning' },
  booking_approved:  { icon: 'checkmark.circle.fill', colorKey: 'success' },
  booking_rejected:  { icon: 'xmark.circle.fill',    colorKey: 'error' },
  booking_cancelled: { icon: 'xmark.circle.fill',    colorKey: 'error' },
  program_update:    { icon: 'calendar',             colorKey: 'primary' },
  pdf_updated:       { icon: 'doc.text.fill',        colorKey: 'primary' },
  general:           { icon: 'bell.fill',            colorKey: 'muted' },
};

export default function NotificationsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuthStore();
  const { notifications, markNotificationRead } = useAppDataStore();
  const { preferences } = useNotificationPreferences();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();
  const innerWidth = isTablet ? Math.min(contentWidth, width) : width;

  const userNotifications = user
    ? [...notifications]
        .filter(n => n.userId === user.id)
        .filter(n => allowsNotification(n.type, preferences))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    : [];

  const unread = userNotifications.filter(n => !n.isRead).length;

  const handleMarkRead = async (notificationId: string) => {
    try {
      await markNotificationRead(notificationId);
    } catch {
      // The listener will eventually re-sync state; avoid interrupting navigation with alerts.
    }
  };

  const markAllRead = async () => {
    const unreadNotifications = userNotifications.filter(n => !n.isRead);
    await Promise.all(unreadNotifications.map(n => markNotificationRead(n.id)));
  };

  const renderItem = ({ item }: { item: AppNotification }) => {
    const def = NOTIF_ICON_DEFS[item.type] ?? NOTIF_ICON_DEFS.general;
    const iconColor = colors[def.colorKey];
    return (
      <Pressable
        onPress={() => {
          void handleMarkRead(item.id);
        }}
        style={({ pressed }) => [
          styles.row,
          !item.isRead && { backgroundColor: colors.surface },
          pressed && { backgroundColor: colors.surface2 },
        ]}
      >
        {/* Unread indicator */}
        <View style={[styles.unreadBar, { backgroundColor: !item.isRead ? colors.primary : 'transparent' }]} />

        <View style={[styles.iconWrap, { backgroundColor: iconColor + '18' }]}>
          <IconSymbol name={def.icon} size={16} color={iconColor} />
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={[styles.time, { color: colors.muted }]}>
              {dayjs(item.createdAt).fromNow()}
            </Text>
          </View>
          <Text style={[styles.body, { color: colors.muted }]} numberOfLines={2}>
            {item.body}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <ScreenContainer>
      <View style={{ width: innerWidth, alignSelf: isTablet ? 'center' : undefined, flex: 1 }}>
      {/* ── Header ── */}
      <View style={[styles.header, { paddingHorizontal: hPad }]}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
        >
          <IconSymbol name="chevron.left" size={fs(16)} color={colors.primary} />
          <Text style={[styles.backText, { color: colors.primary, fontSize: fs(14) }]}>Back</Text>
        </Pressable>
        <View style={styles.headerRight}>
          {unread > 0 && (
            <Pressable
              onPress={() => {
                void markAllRead();
              }}
              style={({ pressed }) => [styles.markAllBtn, pressed && { opacity: 0.6 }]}
            >
              <Text style={[styles.markAllText, { color: colors.primary, fontSize: fs(14) }]}>Mark all read</Text>
            </Pressable>
          )}
        </View>
      </View>

      <View style={[styles.pageHead, { paddingHorizontal: hPad }]}>
        <Text style={[styles.pageTitle, { color: colors.foreground, fontSize: fs(28) }]}>Notifications</Text>
        {unread > 0 && (
          <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
            <Text style={[styles.unreadBadgeText, { color: colors.onPrimary }]}>{unread}</Text>
          </View>
        )}
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border, marginHorizontal: hPad }]} />

      {userNotifications.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyState
            icon="bell.fill"
            title="No notifications"
            description="You'll see booking updates and reminders here."
          />
        </View>
      ) : (
        <FlatList
          data={userNotifications}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
          ItemSeparatorComponent={() => (
            <View style={[styles.separator, { backgroundColor: colors.border }]} />
          )}
        />
      )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 4,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  backText: { fontSize: 14, fontWeight: '500' },
  headerRight: {},
  markAllBtn: { padding: 4 },
  markAllText: { fontSize: 14, fontWeight: '500' },

  pageHead: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12,
  },
  pageTitle: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  unreadBadge: {
    minWidth: 20, height: 20, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5,
  },
  unreadBadgeText: { color: '#FFF', fontSize: 11, fontWeight: '700' },

  divider: { height: StyleSheet.hairlineWidth, marginHorizontal: 20, marginBottom: 0 },

  // Notification row
  row: {
    flexDirection: 'row', alignItems: 'flex-start',
    paddingVertical: 14, paddingRight: 20, gap: 12, paddingLeft: 8,
  },
  unreadBar: { width: 3, alignSelf: 'stretch', borderRadius: 2 },
  iconWrap: {
    width: 34, height: 34, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center', marginTop: 1,
  },
  content: { flex: 1, gap: 3 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  title: { flex: 1, fontSize: 14, fontWeight: '600', letterSpacing: -0.1 },
  time: { fontSize: 12, flexShrink: 0 },
  body: { fontSize: 13, lineHeight: 18 },
  separator: { height: StyleSheet.hairlineWidth, marginLeft: 57 },

  emptyWrap: { flex: 1, justifyContent: 'center' },
});
