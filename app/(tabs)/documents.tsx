import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PDFRow } from '@/components/ui/pdf-row';
import { EmptyState } from '@/components/ui/empty-state';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';
import { useResponsive } from '@/hooks/use-responsive';
import { getBundledPdfs } from '@/lib/bundled-pdfs';

export default function DocumentsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { pdfs } = useAppDataStore();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();
  const sortedPdfs = getBundledPdfs(pdfs).sort((a, b) => a.order - b.order);
  const innerWidth = isTablet ? Math.min(contentWidth, width) : width;

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.inner, { width: innerWidth, alignSelf: isTablet ? 'center' : undefined }]}>

          {/* ── Page heading ── */}
          <View style={[styles.pageHead, { paddingHorizontal: hPad }]}>
            <Text style={[styles.pageTitle, { color: colors.foreground, fontSize: fs(28) }]}>
              Documents
            </Text>
            <Text style={[styles.pageSubtitle, { color: colors.muted, fontSize: fs(15), lineHeight: fs(22) }]}>
              Guides and resources shared by the Sheikh.
            </Text>
          </View>

          {/* ── Divider ── */}
          <View style={[styles.divider, { backgroundColor: colors.border, marginHorizontal: hPad }]} />

          {/* ── Document list ── */}
          <View style={[styles.listSection, { paddingHorizontal: hPad }]}>
            <Text style={[styles.sectionLabel, { color: colors.muted, fontSize: fs(11) }]}>
              SHAJRA TEXT COMPANION
            </Text>
            <Pressable
              onPress={() => router.push('/shajra' as any)}
              style={({ pressed }) => [
                styles.textCompanionCard,
                { backgroundColor: colors.primaryMuted, borderColor: colors.border },
                pressed && { opacity: 0.82 },
              ]}
            >
              <View style={[styles.textCompanionIcon, { backgroundColor: colors.surface }]}>
                <IconSymbol name="doc.text.fill" size={fs(20)} color={colors.primary} />
              </View>
              <View style={styles.textCompanionBody}>
                <Text style={[styles.textCompanionTitle, { color: colors.foreground, fontSize: fs(16) }]}>
                  Read Shajra Tayyiba in text format
                </Text>
                <Text style={[styles.textCompanionDesc, { color: colors.foreground, fontSize: fs(13) }]}>
                  Browse the extracted Dawoodi content by sections: silsila, fatiha, zikr, wazaif, guidance, poem, and urs dates.
                </Text>
              </View>
              <IconSymbol name="chevron.right" size={fs(16)} color={colors.primary} />
            </Pressable>

            <Text style={[styles.sectionLabel, { color: colors.muted, fontSize: fs(11), marginTop: 18 }]}>
              SOURCE PDFS
            </Text>

            {sortedPdfs.length === 0 ? (
              <EmptyState
                icon="doc.fill"
                title="No documents yet"
                description="Documents will appear here when they are published."
              />
            ) : (
              <View style={styles.list}>
                {sortedPdfs.map(pdf => (
                  <PDFRow
                    key={pdf.id}
                    pdf={pdf}
                    onPress={() => router.push(`/pdf-viewer?id=${pdf.id}` as any)}
                  />
                ))}
              </View>
            )}
          </View>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {},
  inner: {},
  pageHead: { paddingTop: 20, paddingBottom: 16, gap: 6 },
  pageTitle: { fontWeight: '700', letterSpacing: -0.5 },
  pageSubtitle: { fontWeight: '400' },
  divider: { height: StyleSheet.hairlineWidth, marginBottom: 24 },
  listSection: {},
  sectionLabel: { fontWeight: '600', letterSpacing: 0.8, marginBottom: 12 },
  list: { gap: 0 },
  textCompanionCard: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  textCompanionIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  textCompanionBody: { flex: 1, gap: 4 },
  textCompanionTitle: { fontWeight: '700', letterSpacing: -0.2 },
  textCompanionDesc: { lineHeight: 18, opacity: 0.82 },
});
