import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Avatar } from '@/components/ui/avatar';
import { ListRow } from '@/components/ui/list-row';
import { SectionHeader } from '@/components/ui/section-header';
import { Button } from '@/components/ui/button';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore } from '@/lib/store';

export default function AccountScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user, isAuthenticated, signOut } = useAuthStore();

  const handleSignOut = async () => {
    await signOut();
    router.replace('/(tabs)' as any);
  };

  if (!isAuthenticated || !user) {
    return (
      <ScreenContainer>
        <View style={styles.guestContainer}>
          <View style={[styles.guestIcon, { backgroundColor: colors.surface2 }]}>
            <Avatar name="Guest" size={72} />
          </View>
          <Text style={[styles.guestTitle, { color: colors.foreground }]}>Sign in to your account</Text>
          <Text style={[styles.guestDesc, { color: colors.muted }]}>
            Create an account or sign in to book and manage your appointments.
          </Text>
          <View style={styles.guestActions}>
            <Button
              label="Sign In"
              onPress={() => router.push('/(auth)/sign-in' as any)}
              fullWidth
              size="lg"
            />
            <Button
              label="Create Account"
              onPress={() => router.push('/(auth)/sign-up' as any)}
              variant="secondary"
              fullWidth
              size="lg"
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Profile header */}
        <View style={styles.profileHeader}>
          <Avatar name={user.fullName} imageUrl={user.avatarUrl} size={72} />
          <View style={styles.profileInfo}>
            <Text style={[styles.name, { color: colors.foreground }]}>{user.fullName}</Text>
            <Text style={[styles.email, { color: colors.muted }]}>{user.email}</Text>
            {user.role === 'admin' && (
              <View style={[styles.adminBadge, { backgroundColor: colors.primaryMuted }]}>
                <Text style={[styles.adminBadgeText, { color: colors.primary }]}>Admin</Text>
              </View>
            )}
          </View>
        </View>

        {/* Bookings */}
        <SectionHeader title="My Bookings" />
        <View style={[styles.section, { borderColor: colors.border }]}>
          <ListRow
            icon="calendar.badge.clock"
            iconColor={colors.primary}
            title="My Appointments"
            subtitle="View and manage your bookings"
            onPress={() => router.push('/my-appointments' as any)}
          />
        </View>

        {/* Notifications */}
        <SectionHeader title="Notifications" />
        <View style={[styles.section, { borderColor: colors.border }]}>
          <ListRow
            icon="bell.fill"
            iconColor="#7C3AED"
            title="Notifications"
            subtitle="View your recent notifications"
            onPress={() => router.push('/notifications' as any)}
          />
        </View>

        {/* App */}
        <SectionHeader title="App" />
        <View style={[styles.section, { borderColor: colors.border }]}>
          <ListRow
            icon="gear"
            iconColor={colors.muted}
            title="Settings"
            onPress={() => router.push('/settings' as any)}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <ListRow
            icon="info.circle"
            iconColor={colors.info}
            title="About"
            onPress={() => router.push('/about' as any)}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <ListRow
            icon="envelope.fill"
            iconColor={colors.warning}
            title="Contact"
            onPress={() => router.push('/contact' as any)}
          />
        </View>

        {/* Admin area */}
        {user.role === 'admin' && (
          <>
            <SectionHeader title="Admin" />
            <View style={[styles.section, { borderColor: colors.border }]}>
              <ListRow
                icon="briefcase.fill"
                iconColor={colors.primary}
                title="Admin Dashboard"
                subtitle="Manage slots, bookings, and content"
                onPress={() => router.push('/admin' as any)}
              />
            </View>
          </>
        )}

        {/* Sign out */}
        <View style={styles.signOutWrap}>
          <Button label="Sign Out" onPress={handleSignOut} variant="ghost" />
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 24 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 24, gap: 16 },
  profileInfo: { flex: 1, gap: 4 },
  name: { fontSize: 20, fontWeight: '700' },
  email: { fontSize: 14 },
  adminBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6, marginTop: 4 },
  adminBadgeText: { fontSize: 12, fontWeight: '600' },
  section: { marginHorizontal: 20, borderRadius: 14, borderWidth: 1, overflow: 'hidden', marginBottom: 8 },
  divider: { height: 0.5, marginLeft: 20 },
  signOutWrap: { paddingHorizontal: 20, marginTop: 16 },
  guestContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 16 },
  guestIcon: { width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  guestTitle: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  guestDesc: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  guestActions: { width: '100%', gap: 12, marginTop: 8 },
  bottomSpacer: { height: 16 },
});
