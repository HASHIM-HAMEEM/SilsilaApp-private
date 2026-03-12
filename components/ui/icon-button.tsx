import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { IconSymbol } from './icon-symbol';

type IconButtonVariant = 'default' | 'primary' | 'destructive' | 'ghost';

interface IconButtonProps {
  name: any;
  size?: number;
  onPress: () => void;
  variant?: IconButtonVariant;
  disabled?: boolean;
  accessibilityLabel?: string;
}

export function IconButton({
  name,
  size = 20,
  onPress,
  variant = 'default',
  disabled = false,
  accessibilityLabel,
}: IconButtonProps) {
  const colors = useColors();

  const bgColor =
    variant === 'primary' ? colors.primaryMuted
    : variant === 'destructive' ? `${colors.error}15`
    : variant === 'ghost' ? 'transparent'
    : colors.surface2;

  const iconColor =
    variant === 'primary' ? colors.primary
    : variant === 'destructive' ? colors.error
    : colors.foreground;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bgColor },
        pressed && !disabled && { opacity: 0.65, transform: [{ scale: 0.95 }] },
        disabled && styles.disabled,
      ]}
    >
      <IconSymbol name={name} size={size} color={iconColor} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.4 },
});
