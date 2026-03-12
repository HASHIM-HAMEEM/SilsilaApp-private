import React from 'react';
import { FlatList, View, Text, Pressable, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { EmptyState } from '@/components/ui/empty-state';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import type { AppNotification } from '@/types';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

const NOTIF_ICONS: Record<string, { icon: any; color: string }> = {
  booking_submitted: { icon: 'clock.fill', color: '#F59E0B' },
  booking_approved: { icon: 'checkmark.circle.fill', color: '#22C55E' },
  booking_rejected: { icon: 'xmark.circle.fill', color: '#EF4444' },
  booking_cancelled: { icon: 'xmark.circle.fill', color: '#EF4444' },
  program_update: { icon: 'calendar', color: '#7C3AED' },
  pdf_updated: { icon: 'doc.text.fill', color: '#DC2626' },
  general: { icon: 'bell.fill', color: '#0369A1' },
};

export default function NotificationsScreen() {
  const colors = useColors();
  const { user } = useAuthStore();
  const { notifications, markNotificationRead, getUnreadCount } = useAppDataStore();

  const userNotifications = user
    ? [...notifications].filter(n => n.userId === user.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    : [];
  const unread = user ? getUnreadCount(user.id) : 0;

  const markAllRead = () => {
    userNotifications.filter(n => !n.isRead).forEach(n => markNotificationRead(n.id));
  };

  const renderItem = ({ item }: { item: AppNotification }) => {
    const config = NOTIF_ICONS[item.type] ?? NOTIF_ICONS.general;
    return (
      <Pressable
        onPress={() => markNotificationRead(item.id)}
        style={({ pressed }) => [
          styles.row,
          { backgroundColor: item.isRead ? colors.background : colors.surface2, borderBottomColor: colors.border },
          pressed && { opacity: 0.75 },
        ]}
      >
        <View style={[styles.iconWrap, { backgroundColor: `${config.color}15` }]}>
          <IconSymbol name={config.icon} size={20} color={config.color} />
        </View>
        <View style={styles.content}>
          <Text style={[styles.title, { color: colors.foreground }]}>{item.title}</Text>
          <Text style={[styles.body, { color: colors.muted }]} numberOfLines={2}>{item.body}</Text>
          <Text style={[styles.time, { color: colors.muted }]}>{dayjs(item.createdAt).fromNow()}</Text>
        </View>
        {!item.isRead && <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />}
      </Pressable>
    );
  };

  return (
    <ScreenContainer>
      <PageHeader
        title="Notifications"
        showBack
        rightElement={
          unread > 0 ? (
            <Pressable
              onPress={markAllRead}
              style={({ pressed }) => [styles.markAllBtn, pressed && { opacity: 0.6 }]}
            >
              <Text style={[styles.markAllText, { color: colors.primary }]}>Mark all read</Text>
            </Pressable>
          ) : undefined
        }
      />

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
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 20, paddingVertical: 14, gap: 14, borderBottomWidth: 0.5 },
  iconWrap: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  content: { flex: 1, gap: 4 },
  title: { fontSize: 15, fontWeight: '600' },
  body: { fontSize: 13, lineHeight: 18 },
  time: { fontSize: 12 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, marginTop: 6 },
  markAllBtn: { padding: 8 },
  markAllText: { fontSize: 14, fontWeight: '500' },
  emptyWrap: { flex: 1, justifyContent: 'center' },
});
