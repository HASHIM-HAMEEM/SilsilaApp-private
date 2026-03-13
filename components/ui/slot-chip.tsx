import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';

interface SlotChipProps {
  startTime: string;
  endTime: string;
  selected?: boolean;
  onPress: () => void;
  disabled?: boolean;
}

export function SlotChip({ startTime, endTime, selected, onPress, disabled }: SlotChipProps) {
  const colors = useColors();
  const { fs } = useResponsive();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? colors.primary : colors.surface,
          borderColor: selected ? colors.primary : colors.border,
        },
        disabled && styles.disabled,
        pressed && !disabled && { opacity: 0.75 },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${startTime} to ${endTime}`}
    >
      <Text style={[styles.time, { color: selected ? colors.onPrimary : colors.foreground, fontSize: fs(14) }]}>
        {startTime}
      </Text>
      <Text style={[styles.sep, { color: selected ? colors.onPrimary : colors.muted, fontSize: fs(14), opacity: selected ? 0.7 : 1 }]}>–</Text>
      <Text style={[styles.time, { color: selected ? colors.onPrimary : colors.muted, fontSize: fs(14), opacity: selected ? 0.85 : 1 }]}>
        {endTime}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 10,
    borderWidth: 1,
    gap: 4,
    minHeight: 44,
  },
  time: { fontWeight: '500' },
  sep: {},
  disabled: { opacity: 0.35 },
});
