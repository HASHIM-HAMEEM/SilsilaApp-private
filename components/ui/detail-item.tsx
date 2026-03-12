import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';

interface DetailItemProps {
  label: string;
  value: string | React.ReactNode;
}

export function DetailItem({ label, value }: DetailItemProps) {
  const colors = useColors();
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
      {typeof value === 'string' ? (
        <Text style={[styles.value, { color: colors.foreground }]}>{value}</Text>
      ) : value}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 4, paddingVertical: 12 },
  label: { fontSize: 12, fontWeight: '500', letterSpacing: 0.3, textTransform: 'uppercase' },
  value: { fontSize: 15, lineHeight: 22 },
});
