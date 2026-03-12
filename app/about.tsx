import React from 'react';
import { ScrollView, View, Text, Pressable, Linking, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Avatar } from '@/components/ui/avatar';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';

const SOCIAL_ICONS: Record<string, any> = {
  twitter: 'at', linkedin: 'link', instagram: 'camera.fill',
  facebook: 'globe', website: 'globe',
};

export default function AboutScreen() {
  const router = useRouter();
  const colors = useColors();
  const { profile } = useAppDataStore();

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Back button ── */}
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
        >
          <IconSymbol name="chevron.left" size={16} color={colors.primary} />
          <Text style={[styles.backText, { color: colors.primary }]}>Back</Text>
        </Pressable>

        {/* ── Hero — Notion-style: left-aligned, not centered ── */}
        <View style={styles.hero}>
          <Avatar name={profile.fullName} imageUrl={profile.imageUrl} size={72} />
          <Text style={[styles.name, { color: colors.foreground }]}>{profile.fullName}</Text>
          <Text style={[styles.title, { color: colors.muted }]}>{profile.title}</Text>
          <Text style={[styles.shortBio, { color: colors.muted }]}>{profile.shortBio}</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* ── Social links ── */}
        {profile.socialLinks.length > 0 && (
          <View style={styles.socialSection}>
            <Text style={[styles.sectionLabel, { color: colors.muted }]}>LINKS</Text>
            <View style={styles.socialRow}>
              {profile.socialLinks.map(link => (
                <Pressable
                  key={link.platform}
                  onPress={() => Linking.openURL(link.url)}
                  style={({ pressed }) => [
                    styles.socialBtn,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    pressed && { backgroundColor: colors.surface2 },
                  ]}
                >
                  <IconSymbol name={SOCIAL_ICONS[link.platform] ?? 'globe'} size={14} color={colors.muted} />
                  <Text style={[styles.socialLabel, { color: colors.foreground }]}>
                    {link.label ?? link.platform}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {/* ── About ── */}
        <View style={styles.textSection}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>ABOUT</Text>
          {profile.longBio.split('\n\n').map((para, i) => (
            <Text key={i} style={[styles.body, { color: colors.foreground }]}>{para}</Text>
          ))}
        </View>

        {/* ── Qualifications ── */}
        <View style={styles.textSection}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>QUALIFICATIONS</Text>
          {profile.qualifications.map((q, i) => (
            <View key={i} style={styles.listItem}>
              <View style={[styles.bullet, { backgroundColor: colors.muted }]} />
              <Text style={[styles.listText, { color: colors.foreground }]}>{q}</Text>
            </View>
          ))}
        </View>

        {/* ── Services ── */}
        <View style={styles.textSection}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>SERVICES</Text>
          <View style={styles.tagsWrap}>
            {profile.services.map((s, i) => (
              <View key={i} style={[styles.tag, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.tagText, { color: colors.foreground }]}>{s}</Text>
              </View>
            ))}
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

  // Hero — left-aligned
  hero: { paddingHorizontal: 20, paddingBottom: 20, gap: 6 },
  name: { fontSize: 26, fontWeight: '700', letterSpacing: -0.5, marginTop: 12 },
  title: { fontSize: 14, fontWeight: '500' },
  shortBio: { fontSize: 14, lineHeight: 21 },

  divider: { height: StyleSheet.hairlineWidth, marginHorizontal: 20, marginBottom: 24 },

  // Social
  socialSection: { paddingHorizontal: 20, marginBottom: 24 },
  sectionLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8, marginBottom: 12 },
  socialRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  socialBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 7,
    borderRadius: 7, borderWidth: 1,
  },
  socialLabel: { fontSize: 13, fontWeight: '500' },

  // Text sections
  textSection: { paddingHorizontal: 20, marginBottom: 24, gap: 10 },
  body: { fontSize: 15, lineHeight: 24 },
  listItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  bullet: { width: 5, height: 5, borderRadius: 2.5, marginTop: 10 },
  listText: { flex: 1, fontSize: 15, lineHeight: 22 },

  // Tags — flat, no color fill
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 7, borderWidth: 1 },
  tagText: { fontSize: 13, fontWeight: '500' },

  bottomSpacer: { height: 16 },
});
