import React, { useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, StyleSheet, Platform, Linking } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { WebView } from 'react-native-webview';
import { ScreenContainer } from '@/components/screen-container';
import { PageHeader } from '@/components/ui/page-header';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColors } from '@/hooks/use-colors';
import { useAppDataStore } from '@/lib/store';

export default function PDFViewerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const { pdfs } = useAppDataStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const pdf = pdfs.find(p => p.id === id);

  if (!pdf) {
    return (
      <ScreenContainer>
        <PageHeader title="Document" showBack />
        <EmptyState icon="doc.fill" title="Document not found" description="This document is no longer available." />
      </ScreenContainer>
    );
  }

  // On web, open in new tab
  if (Platform.OS === 'web') {
    return (
      <ScreenContainer>
        <PageHeader title={pdf.title} showBack />
        <View style={styles.webContainer}>
          <View style={[styles.webCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={[styles.webIcon, { backgroundColor: colors.error + '15' }]}>
              <IconSymbol name="doc.text.fill" size={36} color={colors.error} />
            </View>
            <Text style={[styles.webTitle, { color: colors.foreground }]}>{pdf.title}</Text>
            <Text style={[styles.webDesc, { color: colors.muted }]}>{pdf.description}</Text>
            <Button
              label="Open PDF"
              onPress={() => Linking.openURL(pdf.fileUrl)}
              icon={<IconSymbol name="arrow.up.right" size={16} color="#FFF" />}
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  // On native, use WebView with Google Docs viewer
  const viewerUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(pdf.fileUrl)}`;

  return (
    <ScreenContainer edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <PageHeader
          title={pdf.title}
          showBack
          rightElement={
            <Pressable
              onPress={() => Linking.openURL(pdf.fileUrl)}
              style={({ pressed }) => [styles.shareBtn, pressed && { opacity: 0.6 }]}
            >
              <IconSymbol name="square.and.arrow.up" size={20} color={colors.primary} />
            </Pressable>
          }
        />
      </View>

      {loading && !error && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.muted }]}>Loading document…</Text>
        </View>
      )}

      {error ? (
        <View style={styles.errorContainer}>
          <EmptyState
            icon="exclamationmark.triangle.fill"
            title="Couldn't load document"
            description="There was a problem loading this PDF. You can try opening it in your browser."
            actionLabel="Open in Browser"
            onAction={() => Linking.openURL(pdf.fileUrl)}
          />
        </View>
      ) : (
        <WebView
          source={{ uri: viewerUrl }}
          onLoadEnd={() => setLoading(false)}
          onError={() => { setLoading(false); setError(true); }}
          style={styles.webview}
          startInLoadingState={false}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {},
  loadingOverlay: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 12,
    zIndex: 10,
  },
  loadingText: { fontSize: 14 },
  webview: { flex: 1 },
  errorContainer: { flex: 1, justifyContent: 'center' },
  webContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  webCard: { width: '100%', maxWidth: 400, borderRadius: 16, padding: 24, borderWidth: 1, alignItems: 'center', gap: 16 },
  webIcon: { width: 72, height: 72, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  webTitle: { fontSize: 18, fontWeight: '700', textAlign: 'center' },
  webDesc: { fontSize: 14, textAlign: 'center', lineHeight: 20 },
  shareBtn: { padding: 8 },
});
