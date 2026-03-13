import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PDFRow } from '@/components/ui/pdf-row';
import { EmptyState } from '@/components/ui/empty-state';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';
import { useResponsive } from '@/hooks/use-responsive';

export default function DocumentsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { pdfs } = useAppDataStore();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();
  const sortedPdfs = [...pdfs].sort((a, b) => a.order - b.order);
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
              AVAILABLE DOCUMENTS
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
});
