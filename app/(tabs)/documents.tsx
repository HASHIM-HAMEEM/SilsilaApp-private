import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PDFRow } from '@/components/ui/pdf-row';
import { EmptyState } from '@/components/ui/empty-state';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';

export default function DocumentsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { pdfs } = useAppDataStore();
  const sortedPdfs = [...pdfs].sort((a, b) => a.order - b.order);

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Page heading — Notion style ── */}
        <View style={styles.pageHead}>
          <Text style={[styles.pageTitle, { color: colors.foreground }]}>Documents</Text>
          <Text style={[styles.pageSubtitle, { color: colors.muted }]}>
            Guides and resources shared by the practice.
          </Text>
        </View>

        {/* ── Divider ── */}
        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* ── Document list ── */}
        <View style={styles.listSection}>
          <Text style={[styles.sectionLabel, { color: colors.muted }]}>AVAILABLE DOCUMENTS</Text>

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

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
  pageHead: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 16, gap: 6 },
  pageTitle: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  pageSubtitle: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
  divider: { height: StyleSheet.hairlineWidth, marginHorizontal: 20, marginBottom: 24 },
  listSection: { paddingHorizontal: 20 },
  sectionLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8, marginBottom: 12 },
  list: { gap: 0 },
  bottomSpacer: { height: 16 },
});
