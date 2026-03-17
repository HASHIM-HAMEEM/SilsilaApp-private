import React from 'react';
import { ScrollView, View, Text, Switch, Pressable, Linking, StyleSheet, Alert } from 'react-native';
import { THEME_META, SchemeColors, type ColorScheme } from '@/constants/theme';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useThemeContext } from '@/lib/theme-provider';
import { useAuthStore } from '@/lib/store';
import { useNotificationPreferences } from '@/lib/notification-preferences';

const PRIVACY_URL = 'https://silsilaapp.com/privacy';
const TERMS_URL   = 'https://silsilaapp.com/terms';
const DEVELOPER_EMAIL = 'hashimdar141@yahoo.com';
const DEVELOPER_NAME = 'Hashim Hameem';

function SwitchRow({
  label, subtitle, value, onChange, colors,
}: {
  label: string; subtitle?: string; value: boolean;
  onChange: (v: boolean) => void; colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.rowContent}>
        <Text style={[styles.rowLabel, { color: colors.foreground }]}>{label}</Text>
        {subtitle ? <Text style={[styles.rowSub, { color: colors.muted }]}>{subtitle}</Text> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.border, true: colors.primary }}
        thumbColor="#FFF"
      />
    </View>
  );
}

function LinkRow({
  icon, label, onPress, colors,
}: {
  icon: any; label: string; onPress: () => void; colors: ReturnType<typeof useColors>;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.surface2 }]}
    >
      <View style={[styles.rowIconWrap, { backgroundColor: colors.surface2 }]}>
        <IconSymbol name={icon} size={14} color={colors.muted} />
      </View>
      <Text style={[styles.rowLabel, { color: colors.foreground, flex: 1 }]}>{label}</Text>
      <IconSymbol name="chevron.right" size={13} color={colors.muted} />
    </Pressable>
  );
}

function InfoRow({ label, value, colors }: { label: string; value: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[styles.row, styles.infoRow]}>
      <Text style={[styles.rowLabel, { color: colors.foreground }]}>{label}</Text>
      <Text style={[styles.rowValue, { color: colors.muted }]}>{value}</Text>
    </View>
  );
}

function RowDivider({ colors }: { colors: ReturnType<typeof useColors> }) {
  return <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />;
}

export default function SettingsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { colorScheme: scheme, setColorScheme } = useThemeContext();
  const { user } = useAuthStore();
  const { preferences, updatePreferences } = useNotificationPreferences();

  const THEMES: ColorScheme[] = ['light', 'dark', 'desert', 'midnight'];

  const openLink = async (url: string, label: string) => {
    const ok = await Linking.canOpenURL(url);
    if (ok) await Linking.openURL(url);
    else Alert.alert('Cannot Open', `Unable to open ${label} at this time.`);
  };

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Back + heading ── */}
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
        >
          <IconSymbol name="chevron.left" size={16} color={colors.primary} />
          <Text style={[styles.backText, { color: colors.primary }]}>Back</Text>
        </Pressable>

        <View style={styles.pageHead}>
          <Text style={[styles.pageTitle, { color: colors.foreground }]}>Settings</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* ── Appearance ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>APPEARANCE</Text>
          <View style={styles.themeGrid}>
            {THEMES.map((t) => {
              const meta = THEME_META[t];
              const pal = SchemeColors[t];
              const isActive = scheme === t;
              return (
                <Pressable
                  key={t}
                  onPress={() => setColorScheme(t)}
                  style={[styles.themeCard, {
                    backgroundColor: pal.surface,
                    borderColor: isActive ? pal.primary : pal.border,
                    borderWidth: isActive ? 2 : 1,
                  }]}
                >
                  {/* Swatch row */}
                  <View style={styles.swatchRow}>
                    <View style={[styles.swatch, { backgroundColor: pal.background }]} />
                    <View style={[styles.swatch, { backgroundColor: pal.primary }]} />
                    <View style={[styles.swatch, { backgroundColor: pal.accent }]} />
                  </View>
                  {/* Labels */}
                  <Text style={[styles.themeCardLabel, { color: pal.foreground }]} numberOfLines={1}>
                    {meta.label}
                  </Text>
                  <Text style={[styles.themeCardSub, { color: pal.muted }]} numberOfLines={2}>
                    {meta.description}
                  </Text>
                  {/* Active tick */}
                  {isActive && (
                    <View style={[styles.activeTick, { backgroundColor: pal.primary }]}>
                      <Text style={{ color: pal.background, fontSize: 9, fontWeight: '700' }}>✓</Text>
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* ── Notifications ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>NOTIFICATIONS</Text>
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <SwitchRow
              label="Booking Updates"
              subtitle="Confirmations, cancellations, and reminders"
              value={preferences.bookingUpdates}
              onChange={(value) => updatePreferences({ ...preferences, bookingUpdates: value })}
              colors={colors}
            />
            <RowDivider colors={colors} />
            <SwitchRow
              label="Program Events"
              subtitle="Upcoming events and calendar updates"
              value={preferences.programEvents}
              onChange={(value) => updatePreferences({ ...preferences, programEvents: value })}
              colors={colors}
            />
            <RowDivider colors={colors} />
            <SwitchRow
              label="General Announcements"
              subtitle="News and updates from the admin"
              value={preferences.generalAnnouncements}
              onChange={(value) => updatePreferences({ ...preferences, generalAnnouncements: value })}
              colors={colors}
            />
          </View>
        </View>

        {/* ── Legal ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>LEGAL</Text>
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <LinkRow
              icon="lock.fill"
              label="Privacy Policy"
              onPress={() => openLink(PRIVACY_URL, 'Privacy Policy')}
              colors={colors}
            />
            <RowDivider colors={colors} />
            <LinkRow
              icon="doc.text.fill"
              label="Terms of Service"
              onPress={() => openLink(TERMS_URL, 'Terms of Service')}
              colors={colors}
            />
          </View>
        </View>

        {/* ── About ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>ABOUT</Text>
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <InfoRow label="App Version" value="1.0.0" colors={colors} />
            <RowDivider colors={colors} />
            <InfoRow label="Platform" value="iOS · Android · Web" colors={colors} />
            {user && (
              <>
                <RowDivider colors={colors} />
                <InfoRow label="Signed in as" value={user.email} colors={colors} />
              </>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>DEVELOPER</Text>
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <InfoRow label="Name" value={DEVELOPER_NAME} colors={colors} />
            <RowDivider colors={colors} />
            <LinkRow
              icon="envelope.fill"
              label={DEVELOPER_EMAIL}
              onPress={() => openLink(`mailto:${DEVELOPER_EMAIL}`, 'Developer Email')}
              colors={colors}
            />
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },

  backBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8,
  },
  backText: { fontSize: 14, fontWeight: '500' },

  pageHead: { paddingHorizontal: 20, paddingBottom: 12 },
  pageTitle: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },

  divider: { height: StyleSheet.hairlineWidth, marginHorizontal: 20, marginBottom: 24 },

  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8, marginBottom: 10 },

  card: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },

  row: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 13, gap: 12,
  },
  infoRow: { justifyContent: 'space-between' },
  rowIconWrap: { width: 28, height: 28, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  rowContent: { flex: 1 },
  rowLabel: { fontSize: 15, fontWeight: '500', letterSpacing: -0.1 },
  rowSub: { fontSize: 12, marginTop: 2 },
  rowValue: { fontSize: 14 },
  rowDivider: { height: StyleSheet.hairlineWidth, marginLeft: 14 },

  bottomSpacer: { height: 16 },

  // Theme picker
  themeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  themeCard: {
    width: '47%', borderRadius: 12, padding: 12,
    overflow: 'hidden', position: 'relative',
  },
  swatchRow: { flexDirection: 'row', gap: 5, marginBottom: 10 },
  swatch: { flex: 1, height: 28, borderRadius: 6 },
  themeCardLabel: { fontSize: 13, fontWeight: '700', letterSpacing: -0.2, marginBottom: 2 },
  themeCardSub: { fontSize: 11, lineHeight: 15 },
  activeTick: {
    position: 'absolute', top: 8, right: 8,
    width: 18, height: 18, borderRadius: 9,
    alignItems: 'center', justifyContent: 'center',
  },
});
