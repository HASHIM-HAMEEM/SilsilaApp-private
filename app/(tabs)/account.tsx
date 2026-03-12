import React, { useState } from 'react';
import {
  ScrollView, View, Text, Pressable, Modal, KeyboardAvoidingView,
  Platform, StyleSheet, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Avatar } from '@/components/ui/avatar';
import { ListRow } from '@/components/ui/list-row';
import { SectionHeader } from '@/components/ui/section-header';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore } from '@/lib/store';
import { useToast } from '@/components/ui/toast';

export default function AccountScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user, isAuthenticated, signOut } = useAuthStore();
  const { showToast } = useToast();

  // Edit profile state
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editNameError, setEditNameError] = useState('');
  const [saving, setSaving] = useState(false);

  const openEditProfile = () => {
    if (!user) return;
    setEditName(user.fullName);
    setEditPhone(user.phone ?? '');
    setEditNameError('');
    setShowEditProfile(true);
  };

  const handleSaveProfile = async () => {
    if (!editName.trim()) {
      setEditNameError('Full name is required.');
      return;
    }
    setSaving(true);
    // Update user in auth store (in-memory + AsyncStorage)
    const { useAuthStore: store } = await import('@/lib/store');
    // We update via a direct set since there's no updateUser action — add one inline
    const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
    const updated = { ...user!, fullName: editName.trim(), phone: editPhone.trim() || undefined, updatedAt: new Date().toISOString() };
    await AsyncStorage.setItem('pp_user', JSON.stringify(updated));
    // Zustand: force re-read from storage
    await useAuthStore.getState().loadSession();
    setSaving(false);
    setShowEditProfile(false);
    showToast('Profile updated.', 'success');
  };

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: async () => { await signOut(); router.replace('/(tabs)' as any); } },
    ]);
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
            <Button label="Sign In" onPress={() => router.push('/(auth)/sign-in' as any)} fullWidth size="lg" />
            <Button label="Create Account" onPress={() => router.push('/(auth)/sign-up' as any)} variant="secondary" fullWidth size="lg" />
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
            {user.phone && <Text style={[styles.phone, { color: colors.muted }]}>{user.phone}</Text>}
            {user.role === 'admin' && (
              <View style={[styles.adminBadge, { backgroundColor: colors.primaryMuted }]}>
                <Text style={[styles.adminBadgeText, { color: colors.primary }]}>Admin</Text>
              </View>
            )}
          </View>
          <Pressable
            onPress={openEditProfile}
            style={({ pressed }) => [styles.editBtn, { backgroundColor: colors.surface2 }, pressed && { opacity: 0.6 }]}
            accessibilityLabel="Edit profile"
          >
            <IconSymbol name="pencil" size={16} color={colors.primary} />
          </Pressable>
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
          <ListRow icon="gear" iconColor={colors.muted} title="Settings" onPress={() => router.push('/settings' as any)} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <ListRow icon="info.circle" iconColor={colors.info} title="About" onPress={() => router.push('/about' as any)} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <ListRow icon="envelope.fill" iconColor={colors.warning} title="Contact" onPress={() => router.push('/contact' as any)} />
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

      {/* Edit Profile Modal */}
      <Modal visible={showEditProfile} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowEditProfile(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.modal, { backgroundColor: colors.background }]}>
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <Pressable onPress={() => setShowEditProfile(false)} style={({ pressed }) => [styles.modalClose, pressed && { opacity: 0.6 }]}>
              <Text style={[styles.modalCloseText, { color: colors.primary }]}>Cancel</Text>
            </Pressable>
            <Text style={[styles.modalTitle, { color: colors.foreground }]}>Edit Profile</Text>
            <View style={styles.modalClose} />
          </View>
          <ScrollView contentContainerStyle={styles.modalBody} keyboardShouldPersistTaps="handled">
            <TextField
              label="Full Name"
              value={editName}
              onChangeText={v => { setEditName(v); setEditNameError(''); }}
              placeholder="Your full name"
              error={editNameError}
              autoCapitalize="words"
              returnKeyType="next"
            />
            <TextField
              label="Phone Number"
              value={editPhone}
              onChangeText={setEditPhone}
              placeholder="+1 (555) 000-0000"
              keyboardType="phone-pad"
              returnKeyType="done"
            />
            <View style={[styles.infoBox, { backgroundColor: colors.surface2, borderColor: colors.border }]}>
              <Text style={[styles.infoText, { color: colors.muted }]}>Email address cannot be changed. Contact support if you need to update it.</Text>
            </View>
            <Button label="Save Changes" onPress={handleSaveProfile} loading={saving} fullWidth size="lg" />
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 24 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 24, gap: 16 },
  profileInfo: { flex: 1, gap: 4 },
  name: { fontSize: 20, fontWeight: '700' },
  email: { fontSize: 14 },
  phone: { fontSize: 13 },
  adminBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6, marginTop: 4 },
  adminBadgeText: { fontSize: 12, fontWeight: '600' },
  editBtn: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  section: { marginHorizontal: 20, borderRadius: 14, borderWidth: 1, overflow: 'hidden', marginBottom: 8 },
  divider: { height: 0.5, marginLeft: 20 },
  signOutWrap: { paddingHorizontal: 20, marginTop: 16 },
  guestContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 16 },
  guestIcon: { width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  guestTitle: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  guestDesc: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  guestActions: { width: '100%', gap: 12, marginTop: 8 },
  bottomSpacer: { height: 16 },
  // Modal
  modal: { flex: 1 },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 0.5 },
  modalTitle: { fontSize: 17, fontWeight: '600' },
  modalClose: { width: 60 },
  modalCloseText: { fontSize: 16 },
  modalBody: { padding: 20, gap: 16 },
  infoBox: { borderRadius: 10, padding: 12, borderWidth: 1 },
  infoText: { fontSize: 13, lineHeight: 18 },
});
