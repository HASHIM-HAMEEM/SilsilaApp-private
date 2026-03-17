import React from 'react';
import { ScrollView, View, Text, Pressable, Linking, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';
import { useResponsive } from '@/hooks/use-responsive';

export default function ContactScreen() {
  const router = useRouter();
  const colors = useColors();
  const { contact } = useAppDataStore();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();

  const innerWidth = isTablet ? Math.min(contentWidth, width) : width;

  const contactActions = [
    {
      icon: 'phone.fill' as const,
      label: 'Phone',
      value: contact.phone,
      onPress: () => Linking.openURL(`tel:${contact.phone}`),
    },
    {
      icon: 'envelope.fill' as const,
      label: 'Email',
      value: contact.email,
      onPress: () => Linking.openURL(`mailto:${contact.email}`),
    },
    ...(contact.whatsapp ? [{
      icon: 'message.fill' as const,
      label: 'WhatsApp',
      value: contact.whatsapp,
      onPress: () => Linking.openURL(`https://wa.me/${contact.whatsapp?.replace(/\D/g, '')}`),
    }] : []),
    {
      icon: 'location.fill' as const,
      label: 'Address',
      value: contact.address,
      onPress: () => contact.mapUrl ? Linking.openURL(contact.mapUrl) : undefined,
    },
    ...(contact.website ? [{
      icon: 'globe' as const,
      label: 'Website',
      value: contact.website,
      onPress: () => Linking.openURL(contact.website!),
    }] : []),
  ];

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.inner, { width: innerWidth, alignSelf: isTablet ? 'center' : undefined }]}>

          {/* ── Back ── */}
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

          {/* ── Page heading ── */}
          <View style={[styles.pageHead, { paddingHorizontal: hPad }]}>
            <Text style={[styles.pageTitle, { color: colors.foreground, fontSize: fs(28) }]}>Contact</Text>
            <Text style={[styles.pageSubtitle, { color: colors.muted, fontSize: fs(15), lineHeight: fs(22) }]}>
              Get in touch — we&apos;re happy to help.
            </Text>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border, marginHorizontal: hPad }]} />

          {/* ── Contact actions ── */}
          <View style={[styles.section, { paddingHorizontal: hPad }]}>
            <Text style={[styles.sectionLabel, { color: colors.muted, fontSize: fs(11) }]}>GET IN TOUCH</Text>
            <View style={[styles.listCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {contactActions.map((action, idx) => (
                <React.Fragment key={action.label}>
                  <Pressable
                    onPress={action.onPress}
                    style={({ pressed }) => [
                      styles.contactRow,
                      pressed && { opacity: 0.7 },
                    ]}
                  >
                    <View style={[styles.contactIconWrap, { backgroundColor: colors.primaryMuted }]}>
                      <IconSymbol name={action.icon} size={fs(16)} color={colors.primary} />
                    </View>
                    <View style={styles.contactContent}>
                      <Text style={[styles.contactLabel, { color: colors.muted, fontSize: fs(11) }]}>
                        {action.label}
                      </Text>
                      <Text
                        style={[styles.contactValue, { color: colors.foreground, fontSize: fs(15) }]}
                        numberOfLines={2}
                      >
                        {action.value}
                      </Text>
                    </View>
                    <IconSymbol name="arrow.up.right" size={fs(12)} color={colors.muted} />
                  </Pressable>
                  {idx < contactActions.length - 1 && (
                    <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>

          {/* ── Working hours ── */}
          {contact.workingHours.length > 0 && (
            <View style={[styles.section, { paddingHorizontal: hPad }]}>
              <Text style={[styles.sectionLabel, { color: colors.muted, fontSize: fs(11) }]}>WORKING HOURS</Text>
              <View style={[styles.listCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                {contact.workingHours.map((wh, i) => (
                  <React.Fragment key={i}>
                    <View style={styles.hoursRow}>
                      <Text style={[styles.hoursDays, { color: colors.foreground, fontSize: fs(14) }]} numberOfLines={1}>
                        {wh.days}
                      </Text>
                      <Text style={[styles.hoursTime, { color: colors.muted, fontSize: fs(14) }]} numberOfLines={1}>
                        {wh.hours}
                      </Text>
                    </View>
                    {i < contact.workingHours.length - 1 && (
                      <View style={[styles.rowDivider, { backgroundColor: colors.border }]} />
                    )}
                  </React.Fragment>
                ))}
              </View>
            </View>
          )}

          {/* ── Social links ── */}
          {contact.socialLinks.length > 0 && (
            <View style={[styles.section, { paddingHorizontal: hPad }]}>
              <Text style={[styles.sectionLabel, { color: colors.muted, fontSize: fs(11) }]}>FOLLOW</Text>
              <View style={styles.socialRow}>
                {contact.socialLinks.map((link, i) => (
                  <Pressable
                    key={i}
                    onPress={() => Linking.openURL(link.url)}
                    style={({ pressed }) => [
                      styles.socialBtn,
                      { backgroundColor: colors.surface, borderColor: colors.border },
                      pressed && { opacity: 0.7 },
                    ]}
                  >
                    <Text style={[styles.socialLabel, { color: colors.foreground, fontSize: fs(13) }]}>
                      {link.label ?? link.platform}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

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
  pageHead: { paddingBottom: 16, gap: 6 },
  pageTitle: { fontWeight: '700', letterSpacing: -0.5 },
  pageSubtitle: {},
  divider: { height: StyleSheet.hairlineWidth, marginBottom: 24 },
  section: { marginBottom: 24 },
  sectionLabel: { fontWeight: '600', letterSpacing: 0.8, marginBottom: 12 },
  listCard: { borderRadius: 10, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden' },
  contactRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 13, gap: 12,
  },
  contactIconWrap: { width: 34, height: 34, borderRadius: 8, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  contactContent: { flex: 1, minWidth: 0, gap: 1 },
  contactLabel: { fontWeight: '500', letterSpacing: 0.3 },
  contactValue: { fontWeight: '400' },
  rowDivider: { height: StyleSheet.hairlineWidth, marginLeft: 60 },
  hoursRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 13, gap: 8,
  },
  hoursDays: { fontWeight: '500', flex: 1, minWidth: 0 },
  hoursTime: { flexShrink: 0 },
  socialRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  socialBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 7, borderWidth: StyleSheet.hairlineWidth },
  socialLabel: { fontWeight: '500' },
});
