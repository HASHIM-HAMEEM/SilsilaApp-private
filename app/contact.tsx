import React from 'react';
import { ScrollView, View, Text, Pressable, Linking, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';

export default function ContactScreen() {
  const router = useRouter();
  const colors = useColors();
  const { contact } = useAppDataStore();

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
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Back ── */}
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
        >
          <IconSymbol name="chevron.left" size={16} color={colors.primary} />
          <Text style={[styles.backText, { color: colors.primary }]}>Back</Text>
        </Pressable>

        {/* ── Page heading ── */}
        <View style={styles.pageHead}>
          <Text style={[styles.pageTitle, { color: colors.foreground }]}>Contact</Text>
          <Text style={[styles.pageSubtitle, { color: colors.muted }]}>
            Get in touch — we're happy to help.
          </Text>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* ── Contact actions ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>GET IN TOUCH</Text>
          <View style={[styles.listCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {contactActions.map((action, idx) => (
              <React.Fragment key={action.label}>
                <Pressable
                  onPress={action.onPress}
                  style={({ pressed }) => [
                    styles.contactRow,
                    pressed && { backgroundColor: colors.surface2 },
                  ]}
                >
                  <View style={[styles.contactIconWrap, { backgroundColor: colors.surface2 }]}>
                    <IconSymbol name={action.icon} size={16} color={colors.primary} />
                  </View>
                  <View style={styles.contactContent}>
                    <Text style={[styles.contactLabel, { color: colors.muted }]}>{action.label}</Text>
                    <Text style={[styles.contactValue, { color: colors.foreground }]} numberOfLines={1}>
                      {action.value}
                    </Text>
                  </View>
                  <IconSymbol name="arrow.up.right" size={12} color={colors.muted} />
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
          <View style={styles.section}>
            <Text style={[styles.sectionLabel, { color: colors.muted }]}>WORKING HOURS</Text>
            <View style={[styles.listCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {contact.workingHours.map((wh, i) => (
                <React.Fragment key={i}>
                  <View style={styles.hoursRow}>
                    <Text style={[styles.hoursDays, { color: colors.foreground }]}>{wh.days}</Text>
                    <Text style={[styles.hoursTime, { color: colors.muted }]}>{wh.hours}</Text>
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
          <View style={styles.section}>
            <Text style={[styles.sectionLabel, { color: colors.muted }]}>FOLLOW</Text>
            <View style={styles.socialRow}>
              {contact.socialLinks.map((link, i) => (
                <Pressable
                  key={i}
                  onPress={() => Linking.openURL(link.url)}
                  style={({ pressed }) => [
                    styles.socialBtn,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    pressed && { backgroundColor: colors.surface2 },
                  ]}
                >
                  <Text style={[styles.socialLabel, { color: colors.foreground }]}>
                    {link.label ?? link.platform}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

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

  pageHead: { paddingHorizontal: 20, paddingBottom: 16, gap: 6 },
  pageTitle: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  pageSubtitle: { fontSize: 15, lineHeight: 22 },

  divider: { height: StyleSheet.hairlineWidth, marginHorizontal: 20, marginBottom: 24 },

  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8, marginBottom: 12 },

  listCard: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },

  contactRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 13, gap: 12,
  },
  contactIconWrap: { width: 32, height: 32, borderRadius: 7, alignItems: 'center', justifyContent: 'center' },
  contactContent: { flex: 1, gap: 1 },
  contactLabel: { fontSize: 11, fontWeight: '500', letterSpacing: 0.3 },
  contactValue: { fontSize: 15, fontWeight: '400' },
  rowDivider: { height: StyleSheet.hairlineWidth, marginLeft: 58 },

  hoursRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 13,
  },
  hoursDays: { fontSize: 14, fontWeight: '500' },
  hoursTime: { fontSize: 14 },

  socialRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  socialBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 7, borderWidth: 1 },
  socialLabel: { fontSize: 13, fontWeight: '500' },

  bottomSpacer: { height: 16 },
});
