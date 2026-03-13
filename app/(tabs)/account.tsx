import React, { useState } from 'react';
import { useResponsive } from '@/hooks/use-responsive';
import {
  ScrollView, View, Text, Pressable, Modal,
  KeyboardAvoidingView, Platform, StyleSheet, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAuthStore } from '@/lib/store';
import { useToast } from '@/components/ui/toast';

// ─── Row component ─────────────────────────────────────────────────────────────
function Row({
  icon, label, subtitle, onPress, iconColor, colors, destructive = false,
}: {
  icon: any; label: string; subtitle?: string; onPress: () => void;
  iconColor?: string; colors: ReturnType<typeof useColors>; destructive?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        pressed && { backgroundColor: colors.surface2 },
      ]}
    >
      <View style={[styles.rowIconWrap, { backgroundColor: colors.surface2 }]}>
        <IconSymbol name={icon} size={16} color={iconColor ?? colors.muted} />
      </View>
      <View style={styles.rowContent}>
        <Text style={[styles.rowLabel, { color: destructive ? colors.error : colors.foreground }]}>
          {label}
        </Text>
        {subtitle ? (
          <Text style={[styles.rowSub, { color: colors.muted }]} numberOfLines={1}>{subtitle}</Text>
        ) : null}
      </View>
      <IconSymbol name="chevron.right" size={13} color={colors.muted} />
    </Pressable>
  );
}

function RowDivider({ colors }: { colors: ReturnType<typeof useColors> }) {
  return <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />;
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function AccountScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user, isAuthenticated, signOut } = useAuthStore();
  const { showToast } = useToast();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();
  const innerWidth = isTablet ? Math.min(contentWidth, width) : width;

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
    if (!editName.trim()) { setEditNameError('Full name is required.'); return; }
    setSaving(true);
    const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
    const updated = { ...user!, fullName: editName.trim(), phone: editPhone.trim() || undefined, updatedAt: new Date().toISOString() };
    await AsyncStorage.setItem('pp_user', JSON.stringify(updated));
    const { useAuthStore: store } = await import('@/lib/store');
    await store.getState().loadSession();
    setSaving(false);
    setShowEditProfile(false);
    showToast('Profile updated.', 'success');
  };

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: async () => { await signOut(); } },
    ]);
  };

  // ── Guest state ──
  if (!isAuthenticated || !user) {
    return (
      <ScreenContainer>
        <View style={[styles.pageHead, { paddingHorizontal: hPad }]}>
          <Text style={[styles.pageTitle, { color: colors.foreground, fontSize: fs(28) }]}>Account</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border, marginHorizontal: hPad }]} />
        <View style={[styles.guestContainer, { paddingHorizontal: isTablet ? hPad * 2 : 32 }]}>
          <Avatar name="Guest" size={fs(64)} />
          <Text style={[styles.guestTitle, { color: colors.foreground, fontSize: fs(20) }]}>Sign in to your account</Text>
          <Text style={[styles.guestDesc, { color: colors.muted, fontSize: fs(15), lineHeight: fs(22) }]}>
            Create an account or sign in to book and manage your Mulaqat.
          </Text>
          <View style={[styles.guestActions, { width: isTablet ? Math.min(360, innerWidth - hPad * 2) : '100%' }]}>
            <Button label="Sign In" onPress={() => router.push('/(auth)/sign-in' as any)} fullWidth size="lg" />
            <Button label="Create Account" onPress={() => router.push('/(auth)/sign-up' as any)} variant="secondary" fullWidth size="lg" />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 40 }]} showsVerticalScrollIndicator={false}>
        <View style={{ width: innerWidth, alignSelf: isTablet ? 'center' : undefined }}>

        {/* ── Page heading ── */}
        <View style={[styles.pageHead, { paddingHorizontal: hPad }]}>
          <Text style={[styles.pageTitle, { color: colors.foreground, fontSize: fs(28) }]}>Account</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border, marginHorizontal: hPad }]} />

        {/* ── Profile header ── */}
        <View style={[styles.profileSection, { paddingHorizontal: hPad }]}>
          <Avatar name={user.fullName} imageUrl={user.avatarUrl} size={56} />
          <View style={styles.profileInfo}>
            <View style={styles.profileNameRow}>
              <Text style={[styles.profileName, { color: colors.foreground }]}>{user.fullName}</Text>
              {user.role === 'admin' && (
                <View style={[styles.adminBadge, { backgroundColor: colors.primaryMuted }]}>
                  <Text style={[styles.adminBadgeText, { color: colors.primary }]}>Admin</Text>
                </View>
              )}
            </View>
            <Text style={[styles.profileEmail, { color: colors.muted }]}>{user.email}</Text>
            {user.phone ? (
              <Text style={[styles.profilePhone, { color: colors.muted }]}>{user.phone}</Text>
            ) : null}
          </View>
          <Pressable
            onPress={openEditProfile}
            style={({ pressed }) => [
              styles.editBtn,
              { backgroundColor: colors.surface2, borderColor: colors.border },
              pressed && { opacity: 0.6 },
            ]}
            accessibilityLabel="Edit profile"
          >
            <IconSymbol name="pencil" size={14} color={colors.muted} />
          </Pressable>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border, marginHorizontal: hPad }]} />

        {/* ── Bookings section ── */}
        <View style={[styles.listSection, { paddingHorizontal: hPad }]}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>BOOKINGS</Text>
          <View style={[styles.listCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Row
              icon="calendar.badge.clock"
              iconColor={colors.primary}
              label="My Mulaqat"
              subtitle="View and manage your bookings"
              onPress={() => router.push('/my-appointments' as any)}
              colors={colors}
            />
          </View>
        </View>

        {/* ── Notifications section ── */}
        <View style={[styles.listSection, { paddingHorizontal: hPad }]}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>NOTIFICATIONS</Text>
          <View style={[styles.listCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Row
              icon="bell.fill"
              iconColor={colors.primary}
              label="Notifications"
              subtitle="View your recent notifications"
              onPress={() => router.push('/notifications' as any)}
              colors={colors}
            />
          </View>
        </View>

        {/* ── App section ── */}
        <View style={[styles.listSection, { paddingHorizontal: hPad }]}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>APP</Text>
          <View style={[styles.listCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Row icon="gear" label="Settings" onPress={() => router.push('/settings' as any)} colors={colors} />
            <RowDivider colors={colors} />
            <Row icon="info.circle" iconColor={colors.info} label="About" onPress={() => router.push('/about' as any)} colors={colors} />
            <RowDivider colors={colors} />
            <Row icon="envelope.fill" iconColor={colors.warning} label="Contact" onPress={() => router.push('/contact' as any)} colors={colors} />
          </View>
        </View>

        {/* ── Admin section (admin only) ── */}
        {user.role === 'admin' && (
          <View style={[styles.listSection, { paddingHorizontal: hPad }]}>
            <Text style={[styles.sectionLabel, { color: colors.muted }]}>ADMIN</Text>
            <View style={[styles.listCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Row
                icon="briefcase.fill"
                iconColor={colors.primary}
                label="Admin Dashboard"
                subtitle="Manage slots, bookings, and content"
                onPress={() => router.push('/admin' as any)}
                colors={colors}
              />
            </View>
          </View>
        )}

        {/* ── Sign out ── */}
        <View style={[styles.signOutSection, { paddingHorizontal: hPad }]}>
          <Pressable
            onPress={handleSignOut}
            style={({ pressed }) => [
              styles.signOutBtn,
              { borderColor: colors.border },
              pressed && { backgroundColor: colors.surface2 },
            ]}
          >
            <Text style={[styles.signOutText, { color: colors.error }]}>Sign Out</Text>
          </Pressable>
        </View>

        </View>
      </ScrollView>

      {/* ── Edit Profile Modal ── */}
      <Modal
        visible={showEditProfile}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowEditProfile(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={[styles.modal, { backgroundColor: colors.background }]}
        >
          <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
            <Pressable
              onPress={() => setShowEditProfile(false)}
              style={({ pressed }) => [styles.modalAction, pressed && { opacity: 0.6 }]}
            >
              <Text style={[styles.modalActionText, { color: colors.primary }]}>Cancel</Text>
            </Pressable>
            <Text style={[styles.modalTitle, { color: colors.foreground }]}>Edit Profile</Text>
            <View style={styles.modalAction} />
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
              <Text style={[styles.infoText, { color: colors.muted }]}>
                Email address cannot be changed. Contact support if you need to update it.
              </Text>
            </View>
            <Button label="Save Changes" onPress={handleSaveProfile} loading={saving} fullWidth size="lg" />
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {},

  pageHead: { paddingTop: 20, paddingBottom: 12 },
  pageTitle: { fontWeight: '700', letterSpacing: -0.5 },
  divider: { height: StyleSheet.hairlineWidth, marginBottom: 24 },

  // Profile header
  profileSection: {
    flexDirection: 'row', alignItems: 'flex-start',
    paddingBottom: 24, gap: 14,
  },
  profileInfo: { flex: 1, gap: 3 },
  profileNameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  profileName: { fontSize: 18, fontWeight: '700', letterSpacing: -0.2 },
  adminBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 5 },
  adminBadgeText: { fontSize: 11, fontWeight: '600' },
  profileEmail: { fontSize: 13 },
  profilePhone: { fontSize: 13 },
  editBtn: {
    width: 32, height: 32, borderRadius: 7,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, marginTop: 2,
  },

  // List sections — Notion-style
  listSection: { paddingHorizontal: 20, marginBottom: 24 },
  sectionLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8, marginBottom: 8 },
  listCard: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },

  // Row
  row: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 13, gap: 12,
  },
  rowIconWrap: { width: 30, height: 30, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  rowContent: { flex: 1, gap: 1 },
  rowLabel: { fontSize: 15, fontWeight: '500', letterSpacing: -0.1 },
  rowSub: { fontSize: 12 },
  rowDivider: { height: StyleSheet.hairlineWidth, marginLeft: 56 },

  // Sign out
  signOutSection: { paddingHorizontal: 20, marginBottom: 16 },
  signOutBtn: {
    borderRadius: 10, borderWidth: 1,
    paddingVertical: 14, alignItems: 'center',
  },
  signOutText: { fontSize: 15, fontWeight: '500' },

  // Guest
  guestContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 16 },
  guestTitle: { fontSize: 20, fontWeight: '700', textAlign: 'center', letterSpacing: -0.3 },
  guestDesc: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
  guestActions: { width: '100%', gap: 12, marginTop: 4 },

  // Modal
  modal: { flex: 1 },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth,
  },
  modalTitle: { fontSize: 17, fontWeight: '600' },
  modalAction: { width: 60 },
  modalActionText: { fontSize: 16 },
  modalBody: { padding: 20, gap: 16 },
  infoBox: { borderRadius: 8, padding: 12, borderWidth: 1 },
  infoText: { fontSize: 13, lineHeight: 18 },

  bottomSpacer: { height: 16 },
});
