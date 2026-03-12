import React, { useState } from 'react';
import { ScrollView, View, Text, Switch, Pressable, Linking, StyleSheet, Alert } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeader } from '@/components/ui/section-header';
import { useColors } from '@/hooks/use-colors';
import { useThemeContext } from '@/lib/theme-provider';
import { useAuthStore } from '@/lib/store';
import { useToast } from '@/components/ui/toast';
import { IconSymbol } from '@/components/ui/icon-symbol';

const PRIVACY_URL = 'https://sarahmitchell.com/privacy';
const TERMS_URL = 'https://sarahmitchell.com/terms';

export default function SettingsScreen() {
  const colors = useColors();
  const { colorScheme: scheme, setColorScheme } = useThemeContext();
  const { user } = useAuthStore();
  const { showToast } = useToast();

  const [notifBooking, setNotifBooking] = useState(true);
  const [notifEvents, setNotifEvents] = useState(true);
  const [notifGeneral, setNotifGeneral] = useState(false);

  const isDark = scheme === 'dark';

  const openLink = async (url: string, label: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert('Cannot Open', `Unable to open ${label} at this time.`);
    }
  };

  return (
    <ScreenContainer>
      <PageHeader title="Settings" showBack />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Appearance */}
        <SectionHeader title="Appearance" />
        <View style={[styles.section, { borderColor: colors.border }]}>
          <View style={styles.row}>
            <View style={styles.rowContent}>
              <Text style={[styles.rowTitle, { color: colors.foreground }]}>Dark Mode</Text>
              <Text style={[styles.rowSub, { color: colors.muted }]}>Switch between light and dark theme</Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={(val) => setColorScheme(val ? 'dark' : 'light')}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFF"
            />
          </View>
        </View>

        {/* Notifications */}
        <SectionHeader title="Notifications" />
        <View style={[styles.section, { borderColor: colors.border }]}>
          <View style={styles.row}>
            <View style={styles.rowContent}>
              <Text style={[styles.rowTitle, { color: colors.foreground }]}>Booking Updates</Text>
              <Text style={[styles.rowSub, { color: colors.muted }]}>Confirmations, cancellations, and reminders</Text>
            </View>
            <Switch value={notifBooking} onValueChange={setNotifBooking} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.row}>
            <View style={styles.rowContent}>
              <Text style={[styles.rowTitle, { color: colors.foreground }]}>Program Events</Text>
              <Text style={[styles.rowSub, { color: colors.muted }]}>Upcoming events and calendar updates</Text>
            </View>
            <Switch value={notifEvents} onValueChange={setNotifEvents} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.row}>
            <View style={styles.rowContent}>
              <Text style={[styles.rowTitle, { color: colors.foreground }]}>General Announcements</Text>
              <Text style={[styles.rowSub, { color: colors.muted }]}>News and general updates from the admin</Text>
            </View>
            <Switch value={notifGeneral} onValueChange={setNotifGeneral} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />
          </View>
        </View>

        {/* Legal */}
        <SectionHeader title="Legal" />
        <View style={[styles.section, { borderColor: colors.border }]}>
          <Pressable
            onPress={() => openLink(PRIVACY_URL, 'Privacy Policy')}
            style={({ pressed }) => [styles.linkRow, pressed && { opacity: 0.6 }]}
          >
            <View style={styles.linkLeft}>
              <View style={[styles.linkIcon, { backgroundColor: `${colors.primary}15` }]}>
                <IconSymbol name="lock.fill" size={15} color={colors.primary} />
              </View>
              <Text style={[styles.rowTitle, { color: colors.foreground }]}>Privacy Policy</Text>
            </View>
            <IconSymbol name="chevron.right" size={16} color={colors.muted} />
          </Pressable>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <Pressable
            onPress={() => openLink(TERMS_URL, 'Terms of Service')}
            style={({ pressed }) => [styles.linkRow, pressed && { opacity: 0.6 }]}
          >
            <View style={styles.linkLeft}>
              <View style={[styles.linkIcon, { backgroundColor: `${colors.info}15` }]}>
                <IconSymbol name="doc.text.fill" size={15} color={colors.info} />
              </View>
              <Text style={[styles.rowTitle, { color: colors.foreground }]}>Terms of Service</Text>
            </View>
            <IconSymbol name="chevron.right" size={16} color={colors.muted} />
          </Pressable>
        </View>

        {/* About */}
        <SectionHeader title="About" />
        <View style={[styles.section, { borderColor: colors.border }]}>
          <View style={[styles.row, styles.infoRow]}>
            <Text style={[styles.rowTitle, { color: colors.foreground }]}>App Version</Text>
            <Text style={[styles.rowValue, { color: colors.muted }]}>1.0.0</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={[styles.row, styles.infoRow]}>
            <Text style={[styles.rowTitle, { color: colors.foreground }]}>Platform</Text>
            <Text style={[styles.rowValue, { color: colors.muted }]}>iOS · Android · Web</Text>
          </View>
          {user && (
            <>
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <View style={[styles.row, styles.infoRow]}>
                <Text style={[styles.rowTitle, { color: colors.foreground }]}>Account</Text>
                <Text style={[styles.rowValue, { color: colors.muted }]}>{user.email}</Text>
              </View>
            </>
          )}
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
  section: { marginHorizontal: 20, borderRadius: 14, borderWidth: 1, overflow: 'hidden', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 12 },
  infoRow: { justifyContent: 'space-between' },
  rowContent: { flex: 1 },
  rowTitle: { fontSize: 15, fontWeight: '500' },
  rowSub: { fontSize: 12, marginTop: 2 },
  rowValue: { fontSize: 14 },
  divider: { height: 0.5, marginLeft: 16 },
  linkRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  linkLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  linkIcon: { width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  bottomSpacer: { height: 16 },
});
