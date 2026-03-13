import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';

interface DetailItemProps {
  label: string;
  value: string | React.ReactNode;
}

export function DetailItem({ label, value }: DetailItemProps) {
  const colors = useColors();
  const { fs } = useResponsive();
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.muted, fontSize: fs(12) }]}>{label}</Text>
      {typeof value === 'string' ? (
        <Text style={[styles.value, { color: colors.foreground, fontSize: fs(15) }]}>{value}</Text>
      ) : value}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 4, paddingVertical: 12 },
  label: { fontWeight: '500', letterSpacing: 0.3, textTransform: 'uppercase' },
  value: { lineHeight: 22 },
});
