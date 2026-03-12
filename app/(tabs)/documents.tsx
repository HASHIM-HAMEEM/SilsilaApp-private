import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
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
      <PageHeader title="Documents" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          Access the documents and guides shared by Dr. Sarah Mitchell.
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
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 32 },
  subtitle: { fontSize: 14, lineHeight: 21, paddingHorizontal: 20, paddingBottom: 16 },
  list: { paddingHorizontal: 20 },
  bottomSpacer: { height: 16 },
});
