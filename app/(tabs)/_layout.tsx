import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform, View, Text, StyleSheet } from 'react-native';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import { useAuthStore, useAppDataStore } from '@/lib/store';

function TabBarIcon({ name, color, size = 24 }: { name: any; color: string; size?: number }) {
  return <IconSymbol name={name} size={size} color={color} />;
}

function NotificationIcon({ color }: { color: string }) {
  const { user } = useAuthStore();
  const { getUnreadCount } = useAppDataStore();
  const unread = user ? getUnreadCount(user.id) : 0;
  const colors = useColors();

  return (
    <View>
      <IconSymbol name="person.fill" size={24} color={color} />
      {unread > 0 && (
        <View style={[styles.badge, { backgroundColor: colors.error }]}>
          <Text style={styles.badgeText}>{unread > 9 ? '9+' : unread}</Text>
        </View>
      )}
    </View>
  );
}

export default function TabLayout() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isTablet, fs } = useResponsive();

  const bottomPadding = Platform.OS === 'web' ? 12 : Math.max(insets.bottom, 8);
  // Slightly taller tab bar on tablet for better proportions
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
          title: 'Mulaqat',
          tabBarIcon: ({ color }) => <TabBarIcon name="plus.circle.fill" color={color} size={iconSize + 4} />,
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
          tabBarIcon: ({ color }) => <NotificationIcon color={color} />,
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
