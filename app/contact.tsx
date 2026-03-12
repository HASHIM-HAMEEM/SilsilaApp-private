import React from 'react';
import { ScrollView, View, Text, Pressable, Linking, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeader } from '@/components/ui/section-header';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';

interface ContactRowProps {
  icon: any;
  iconColor: string;
  label: string;
  value: string;
  onPress: () => void;
}

function ContactRow({ icon, iconColor, label, value, onPress }: ContactRowProps) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.contactRow,
        { borderBottomColor: colors.border },
        pressed && { opacity: 0.6 },
      ]}
    >
      <View style={[styles.contactIcon, { backgroundColor: `${iconColor}15` }]}>
        <IconSymbol name={icon} size={18} color={iconColor} />
      </View>
      <View style={styles.contactContent}>
        <Text style={[styles.contactLabel, { color: colors.muted }]}>{label}</Text>
        <Text style={[styles.contactValue, { color: colors.foreground }]}>{value}</Text>
      </View>
      <IconSymbol name="arrow.up.right" size={14} color={colors.muted} />
    </Pressable>
  );
}

export default function ContactScreen() {
  const colors = useColors();
  const { contact } = useAppDataStore();

  const actions = [
    {
      icon: 'phone.fill',
      iconColor: '#2D6A4F',
      label: 'Phone',
      value: contact.phone,
      onPress: () => Linking.openURL(`tel:${contact.phone}`),
    },
    {
      icon: 'envelope.fill',
      iconColor: '#0369A1',
      label: 'Email',
      value: contact.email,
      onPress: () => Linking.openURL(`mailto:${contact.email}`),
    },
    ...(contact.whatsapp ? [{
      icon: 'message.fill',
      iconColor: '#22C55E',
      label: 'WhatsApp',
      value: contact.whatsapp,
      onPress: () => Linking.openURL(`https://wa.me/${contact.whatsapp?.replace(/\D/g, '')}`),
    }] : []),
    {
      icon: 'location.fill',
      iconColor: '#EF4444',
      label: 'Address',
      value: contact.address,
      onPress: () => contact.mapUrl ? Linking.openURL(contact.mapUrl) : undefined,
    },
    ...(contact.website ? [{
      icon: 'globe',
      iconColor: '#7C3AED',
      label: 'Website',
      value: contact.website,
      onPress: () => Linking.openURL(contact.website!),
    }] : []),
  ];

  return (
    <ScreenContainer>
      <PageHeader title="Contact" showBack />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Contact actions */}
        <SectionHeader title="Get in Touch" />
        <View style={[styles.section, { borderColor: colors.border }]}>
          {actions.map((a, i) => (
            <ContactRow key={i} {...a} />
          ))}
        </View>

        {/* Working hours */}
        {contact.workingHours.length > 0 && (
          <>
            <SectionHeader title="Working Hours" />
            <View style={[styles.hoursSection, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {contact.workingHours.map((wh, i) => (
                <View key={i} style={[styles.hoursRow, i < contact.workingHours.length - 1 && { borderBottomWidth: 0.5, borderBottomColor: colors.border }]}>
                  <Text style={[styles.hoursDays, { color: colors.foreground }]}>{wh.days}</Text>
                  <Text style={[styles.hoursTime, { color: colors.muted }]}>{wh.hours}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* Social links */}
        {contact.socialLinks.length > 0 && (
          <>
            <SectionHeader title="Follow" />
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
                  <Text style={[styles.socialLabel, { color: colors.foreground }]}>{link.label ?? link.platform}</Text>
                </Pressable>
              ))}
            </View>
          </>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
  section: { marginHorizontal: 20, borderRadius: 14, borderWidth: 1, overflow: 'hidden', marginBottom: 8 },
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 12, borderBottomWidth: 0.5 },
  contactIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  contactContent: { flex: 1 },
  contactLabel: { fontSize: 11, fontWeight: '500', letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 2 },
  contactValue: { fontSize: 15 },
  hoursSection: { marginHorizontal: 20, borderRadius: 14, borderWidth: 1, overflow: 'hidden', marginBottom: 8 },
  hoursRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  hoursDays: { fontSize: 14, fontWeight: '500' },
  hoursTime: { fontSize: 14 },
  socialRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 20, paddingBottom: 8 },
  socialBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, borderWidth: 1 },
  socialLabel: { fontSize: 14, fontWeight: '500' },
  bottomSpacer: { height: 16 },
});
