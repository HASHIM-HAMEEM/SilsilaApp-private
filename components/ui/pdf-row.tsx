import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import { IconSymbol } from './icon-symbol';
import type { PDFDocument } from '@/types';
import dayjs from 'dayjs';

interface PDFRowProps {
  pdf: PDFDocument;
  onPress: () => void;
}

function hasArabicScript(value: string): boolean {
  return /[\u0600-\u06FF]/.test(value);
}

function formatFileSize(bytes?: number): string {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function PDFRow({ pdf, onPress }: PDFRowProps) {
  const colors = useColors();
  const { fs } = useResponsive();
  const size = formatFileSize(pdf.fileSize);
  const titleIsArabic = hasArabicScript(pdf.title);
  const descIsArabic = hasArabicScript(pdf.description);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && { backgroundColor: colors.surface2 },
      ]}
    >
      {/* Icon */}
      <View style={[styles.iconWrap, { backgroundColor: colors.surface2 }]}>
        <IconSymbol name="doc.text.fill" size={fs(20)} color={colors.primary} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            {
              color: colors.foreground,
              fontSize: fs(15),
              textAlign: titleIsArabic ? 'right' : 'left',
              writingDirection: titleIsArabic ? 'rtl' : 'ltr',
              lineHeight: titleIsArabic ? fs(24) : fs(20),
            },
          ]}
          numberOfLines={2}
        >
          {pdf.title}
        </Text>
        {pdf.description ? (
          <Text
            style={[
              styles.desc,
              {
                color: titleIsArabic || descIsArabic ? colors.foreground : colors.muted,
                fontSize: fs(13),
                textAlign: descIsArabic ? 'right' : 'left',
                writingDirection: descIsArabic ? 'rtl' : 'ltr',
                opacity: titleIsArabic || descIsArabic ? 0.82 : 1,
                lineHeight: descIsArabic ? fs(24) : fs(18),
              },
            ]}
            numberOfLines={3}
          >
            {pdf.description}
          </Text>
        ) : null}
        <View style={styles.metaRow}>
          <Text style={[styles.metaText, { color: colors.muted, fontSize: fs(12) }]}>
            Updated {dayjs(pdf.updatedAt).format('MMM D, YYYY')}
          </Text>
          {size ? (
            <>
              <Text style={[styles.dot, { color: colors.muted, fontSize: fs(12) }]}>·</Text>
              <Text style={[styles.metaText, { color: colors.muted, fontSize: fs(12) }]}>{size}</Text>
            </>
          ) : null}
        </View>
      </View>

      <IconSymbol name="chevron.right" size={fs(14)} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    marginBottom: 10,
    gap: 12,
  },
  iconWrap: {
    width: 40, height: 40, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  content: { flex: 1, gap: 3 },
  title: { fontWeight: '600', letterSpacing: -0.1 },
  desc: { lineHeight: 18 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 1, flexWrap: 'wrap' },
  metaText: {},
  dot: {},
});
