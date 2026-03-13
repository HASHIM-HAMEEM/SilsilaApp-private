import React from 'react';
import { ScrollView, View, Text, Pressable, Linking, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Avatar } from '@/components/ui/avatar';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';
import { useResponsive } from '@/hooks/use-responsive';

const SOCIAL_ICONS: Record<string, any> = {
  twitter: 'at', linkedin: 'link', instagram: 'camera.fill',
  facebook: 'globe', website: 'globe',
};

export default function AboutScreen() {
  const router = useRouter();
  const colors = useColors();
  const { profile } = useAppDataStore();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();

  const innerWidth = isTablet ? Math.min(contentWidth, width) : width;

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.inner, { width: innerWidth, alignSelf: isTablet ? 'center' : undefined }]}>

          {/* ── Back button ── */}
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.backBtn,
              { paddingHorizontal: hPad, opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <IconSymbol name="chevron.left" size={fs(16)} color={colors.primary} />
            <Text style={[styles.backText, { color: colors.primary, fontSize: fs(14) }]}>Back</Text>
          </Pressable>

          {/* ── Hero ── */}
          <View style={[styles.hero, { paddingHorizontal: hPad }]}>
            <Avatar name={profile.fullName} imageUrl={profile.imageUrl} size={fs(72)} />
            <Text
              style={[styles.name, { color: colors.foreground, fontSize: fs(26) }]}
              adjustsFontSizeToFit
              numberOfLines={2}
            >
              {profile.fullName}
            </Text>
            <Text style={[styles.title, { color: colors.muted, fontSize: fs(14) }]} numberOfLines={2}>
              {profile.title}
            </Text>
            <Text style={[styles.shortBio, { color: colors.muted, fontSize: fs(14), lineHeight: fs(21) }]}>
              {profile.shortBio}
            </Text>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border, marginHorizontal: hPad }]} />

          {/* ── Social links ── */}
          {profile.socialLinks.length > 0 && (
            <View style={[styles.section, { paddingHorizontal: hPad }]}>
              <Text style={[styles.sectionLabel, { color: colors.muted, fontSize: fs(11) }]}>LINKS</Text>
              <View style={styles.socialRow}>
                {profile.socialLinks.map(link => (
                  <Pressable
                    key={link.platform}
                    onPress={() => Linking.openURL(link.url)}
                    style={({ pressed }) => [
                      styles.socialBtn,
                      { backgroundColor: colors.surface, borderColor: colors.border },
                      pressed && { opacity: 0.7 },
                    ]}
                  >
                    <IconSymbol name={SOCIAL_ICONS[link.platform] ?? 'globe'} size={fs(14)} color={colors.muted} />
                    <Text style={[styles.socialLabel, { color: colors.foreground, fontSize: fs(13) }]}>
                      {link.label ?? link.platform}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {/* ── About ── */}
          <View style={[styles.section, { paddingHorizontal: hPad }]}>
            <Text style={[styles.sectionLabel, { color: colors.muted, fontSize: fs(11) }]}>ABOUT</Text>
            {profile.longBio.split('\n\n').map((para, i) => (
              <Text key={i} style={[styles.body, { color: colors.foreground, fontSize: fs(15), lineHeight: fs(24) }]}>
                {para}
              </Text>
            ))}
          </View>

          {/* ── Qualifications ── */}
          <View style={[styles.section, { paddingHorizontal: hPad }]}>
            <Text style={[styles.sectionLabel, { color: colors.muted, fontSize: fs(11) }]}>QUALIFICATIONS</Text>
            {profile.qualifications.map((q, i) => (
              <View key={i} style={styles.listItem}>
                <View style={[styles.bullet, { backgroundColor: colors.muted }]} />
                <Text style={[styles.listText, { color: colors.foreground, fontSize: fs(15), lineHeight: fs(22) }]}>
                  {q}
                </Text>
              </View>
            ))}
          </View>

          {/* ── Services ── */}
          <View style={[styles.section, { paddingHorizontal: hPad }]}>
            <Text style={[styles.sectionLabel, { color: colors.muted, fontSize: fs(11) }]}>SERVICES</Text>
            <View style={styles.tagsWrap}>
              {profile.services.map((s, i) => (
                <View key={i} style={[styles.tag, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <Text style={[styles.tagText, { color: colors.foreground, fontSize: fs(13) }]}>{s}</Text>
                </View>
              ))}
            </View>
          </View>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {},
  inner: {},
  backBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingTop: 16, paddingBottom: 8,
  },
  backText: { fontWeight: '500' },
  hero: { paddingBottom: 20, gap: 6 },
  name: { fontWeight: '700', letterSpacing: -0.5, marginTop: 12 },
  title: { fontWeight: '500' },
  shortBio: {},
  divider: { height: StyleSheet.hairlineWidth, marginBottom: 24 },
  section: { marginBottom: 24, gap: 10 },
  sectionLabel: { fontWeight: '600', letterSpacing: 0.8, marginBottom: 2 },
  socialRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  socialBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 7,
    borderRadius: 7, borderWidth: StyleSheet.hairlineWidth,
  },
  socialLabel: { fontWeight: '500' },
  body: {},
  listItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  bullet: { width: 5, height: 5, borderRadius: 2.5, marginTop: 10, flexShrink: 0 },
  listText: { flex: 1, minWidth: 0 },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 7, borderWidth: StyleSheet.hairlineWidth },
  tagText: { fontWeight: '500' },
});
