import React, { useState } from 'react';
import { ScrollView, View, Text, Switch, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeader } from '@/components/ui/section-header';
import { ListRow } from '@/components/ui/list-row';
import { useColors } from '@/hooks/use-colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useThemeContext } from '@/lib/theme-provider';

export default function SettingsScreen() {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const { colorScheme: scheme, setColorScheme } = useThemeContext();
  const [notifBooking, setNotifBooking] = useState(true);
  const [notifEvents, setNotifEvents] = useState(true);
  const [notifGeneral, setNotifGeneral] = useState(false);

  const isDark = scheme === 'dark';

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
            <Switch
              value={notifBooking}
              onValueChange={setNotifBooking}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFF"
            />
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.row}>
            <View style={styles.rowContent}>
              <Text style={[styles.rowTitle, { color: colors.foreground }]}>Program Events</Text>
              <Text style={[styles.rowSub, { color: colors.muted }]}>Upcoming events and calendar updates</Text>
            </View>
            <Switch
              value={notifEvents}
              onValueChange={setNotifEvents}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFF"
            />
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.row}>
            <View style={styles.rowContent}>
              <Text style={[styles.rowTitle, { color: colors.foreground }]}>General Announcements</Text>
              <Text style={[styles.rowSub, { color: colors.muted }]}>News and general updates</Text>
            </View>
            <Switch
              value={notifGeneral}
              onValueChange={setNotifGeneral}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFF"
            />
          </View>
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
  bottomSpacer: { height: 16 },
});
