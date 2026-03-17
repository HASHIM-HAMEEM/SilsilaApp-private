import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform, View, Text, StyleSheet } from 'react-native';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import { useAuthStore, useAppDataStore } from '@/lib/store';
import { allowsNotification, useNotificationPreferences } from '@/lib/notification-preferences';

function TabBarIcon({ name, color, size = 24 }: { name: any; color: string; size?: number }) {
  return <IconSymbol name={name} size={size} color={color} />;
}

/** Account tab icon — shows unread notification badge for regular users */
function AccountIcon({ color }: { color: string }) {
  const { user } = useAuthStore();
  const { notifications } = useAppDataStore();
  const { preferences } = useNotificationPreferences();
  const unread = user
    ? notifications.filter(n => n.userId === user.id && !n.isRead && allowsNotification(n.type, preferences)).length
    : 0;
  const colors = useColors();
  return (
    <View>
      <IconSymbol name="person.fill" size={24} color={color} />
      {unread > 0 && (
        <View style={[styles.badge, { backgroundColor: colors.error }]}>
          <Text style={[styles.badgeText, { color: colors.onPrimary }]}>{unread > 9 ? '9+' : unread}</Text>
        </View>
      )}
    </View>
  );
}

/** Middle tab icon — for admin shows Dashboard with pending bookings badge,
 *  for regular users shows the Mulaqat (book) plus icon */
function MiddleTabIcon({ color, size }: { color: string; size: number }) {
  const { user } = useAuthStore();
  const { bookings } = useAppDataStore();
  const colors = useColors();
  const isAdmin = user?.role === 'admin';

  if (isAdmin) {
    const pending = bookings.filter(b => b.status === 'pending').length;
    return (
      <View>
        <IconSymbol name="briefcase.fill" size={size} color={color} />
        {pending > 0 && (
          <View style={[styles.badge, { backgroundColor: colors.warning }]}>
            <Text style={[styles.badgeText, { color: colors.onPrimary }]}>{pending > 9 ? '9+' : pending}</Text>
          </View>
        )}
      </View>
    );
  }

  return <IconSymbol name="plus.circle.fill" size={size + 4} color={color} />;
}

export default function TabLayout() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isTablet, fs } = useResponsive();
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'admin';

  const bottomPadding = Platform.OS === 'web' ? 12 : Math.max(insets.bottom, 8);
  const tabBarHeight = (isTablet ? 60 : 56) + bottomPadding;
  const iconSize = isTablet ? 26 : 24;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          paddingTop: 8,
          paddingBottom: bottomPadding,
          height: tabBarHeight,
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          borderTopWidth: 0.5,
        },
        tabBarLabelStyle: {
          fontSize: fs(11),
          fontWeight: '500',
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <TabBarIcon name="house.fill" color={color} size={iconSize} />,
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Program',
          tabBarIcon: ({ color }) => <TabBarIcon name="calendar" color={color} size={iconSize} />,
        }}
      />
      <Tabs.Screen
        name="book"
        options={{
          // Admin sees "Dashboard", regular user sees "Mulaqat"
          title: isAdmin ? 'Dashboard' : 'Mulaqat',
          tabBarIcon: ({ color }) => <MiddleTabIcon color={color} size={iconSize} />,
        }}
      />
      <Tabs.Screen
        name="documents"
        options={{
          title: 'Documents',
          tabBarIcon: ({ color }) => <TabBarIcon name="doc.fill" color={color} size={iconSize} />,
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: 'Account',
          tabBarIcon: ({ color }) => <AccountIcon color={color} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
});
