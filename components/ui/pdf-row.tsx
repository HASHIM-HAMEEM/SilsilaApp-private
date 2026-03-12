import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { IconSymbol } from './icon-symbol';
import type { PDFDocument } from '@/types';
import dayjs from 'dayjs';

interface PDFRowProps {
  pdf: PDFDocument;
  onPress: () => void;
}

function formatFileSize(bytes?: number): string {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function PDFRow({ pdf, onPress }: PDFRowProps) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && { opacity: 0.75 },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: '#FEF2F2' }]}>
        <IconSymbol name="doc.text.fill" size={22} color="#DC2626" />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={1}>
          {pdf.title}
        </Text>
        <Text style={[styles.desc, { color: colors.muted }]} numberOfLines={2}>
          {pdf.description}
        </Text>
        <View style={styles.meta}>
          <Text style={[styles.metaText, { color: colors.muted }]}>
            Updated {dayjs(pdf.updatedAt).format('MMM D, YYYY')}
          </Text>
          {pdf.fileSize && (
            <>
              <Text style={[styles.dot, { color: colors.muted }]}>·</Text>
              <Text style={[styles.metaText, { color: colors.muted }]}>
                {formatFileSize(pdf.fileSize)}
              </Text>
            </>
          )}
        </View>
      </View>
      <IconSymbol name="chevron.right" size={16} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    marginBottom: 12,
    gap: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  iconWrap: { width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1, gap: 4 },
  title: { fontSize: 15, fontWeight: '600' },
  desc: { fontSize: 13, lineHeight: 18 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  metaText: { fontSize: 12 },
  dot: { fontSize: 12 },
});
