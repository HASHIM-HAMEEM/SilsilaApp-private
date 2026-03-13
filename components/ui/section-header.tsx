import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  const colors = useColors();
  const { hPad, fs } = useResponsive();
  return (
    <View style={[styles.container, { paddingHorizontal: hPad }]}>
      <Text style={[styles.title, { color: colors.muted, fontSize: fs(11) }]}>{title.toUpperCase()}</Text>
      {actionLabel && onAction && (
        <Pressable onPress={onAction} style={({ pressed }) => pressed && { opacity: 0.6 }}>
          <Text style={[styles.action, { color: colors.primary, fontSize: fs(13) }]}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
  title: { fontWeight: '600', letterSpacing: 0.8 },
  action: { fontWeight: '500' },
});
