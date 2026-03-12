import React from 'react';
import { ScrollView, View, Text, Pressable, Linking, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { Avatar } from '@/components/ui/avatar';
import { SectionHeader } from '@/components/ui/section-header';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';

const SOCIAL_ICONS: Record<string, any> = {
  twitter: 'at',
  linkedin: 'link',
  instagram: 'camera.fill',
  facebook: 'globe',
  website: 'globe',
};

export default function AboutScreen() {
  const colors = useColors();
  const { profile } = useAppDataStore();

  return (
    <ScreenContainer>
      <PageHeader title="Profile" showBack />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <Avatar name={profile.fullName} imageUrl={profile.imageUrl} size={88} />
          <Text style={[styles.name, { color: colors.foreground }]}>{profile.fullName}</Text>
          <Text style={[styles.title, { color: colors.primary }]}>{profile.title}</Text>
          <Text style={[styles.shortBio, { color: colors.muted }]}>{profile.shortBio}</Text>
        </View>

        {/* Social links */}
        {profile.socialLinks.length > 0 && (
          <View style={styles.socialRow}>
            {profile.socialLinks.map(link => (
              <Pressable
                key={link.platform}
                onPress={() => Linking.openURL(link.url)}
                style={({ pressed }) => [
                  styles.socialBtn,
                  { backgroundColor: colors.surface2, borderColor: colors.border },
                  pressed && { opacity: 0.7 },
                ]}
              >
                <IconSymbol name={SOCIAL_ICONS[link.platform] ?? 'globe'} size={16} color={colors.muted} />
                <Text style={[styles.socialLabel, { color: colors.foreground }]}>{link.label ?? link.platform}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* About */}
        <SectionHeader title="About" />
        <View style={styles.section}>
          {profile.longBio.split('\n\n').map((para, i) => (
            <Text key={i} style={[styles.body, { color: colors.foreground }]}>{para}</Text>
          ))}
        </View>

        {/* Qualifications */}
        <SectionHeader title="Qualifications" />
        <View style={styles.section}>
          {profile.qualifications.map((q, i) => (
            <View key={i} style={styles.listItem}>
              <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
              <Text style={[styles.listText, { color: colors.foreground }]}>{q}</Text>
            </View>
          ))}
        </View>

        {/* Services */}
        <SectionHeader title="Services" />
        <View style={styles.tagsWrap}>
          {profile.services.map((s, i) => (
            <View key={i} style={[styles.tag, { backgroundColor: colors.primaryMuted, borderColor: `${colors.primary}30` }]}>
              <Text style={[styles.tagText, { color: colors.primary }]}>{s}</Text>
            </View>
          ))}
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
  hero: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24, gap: 10 },
  name: { fontSize: 26, fontWeight: '700', letterSpacing: -0.3 },
  title: { fontSize: 15, fontWeight: '600' },
  shortBio: { fontSize: 14, textAlign: 'center', lineHeight: 21 },
  socialRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 20, marginBottom: 8 },
  socialBtn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1, gap: 6 },
  socialLabel: { fontSize: 13, fontWeight: '500' },
  section: { paddingHorizontal: 20, paddingBottom: 8, gap: 12 },
  body: { fontSize: 15, lineHeight: 24 },
  listItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  bullet: { width: 6, height: 6, borderRadius: 3, marginTop: 9 },
  listText: { flex: 1, fontSize: 15, lineHeight: 22 },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 20, paddingBottom: 16 },
  tag: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  tagText: { fontSize: 13, fontWeight: '500' },
  bottomSpacer: { height: 16 },
});
