import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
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
  const { fs } = useResponsive();

  const bgColor =
    variant === 'primary' ? colors.primaryMuted
    : variant === 'destructive' ? `${colors.error}15`
    : variant === 'ghost' ? 'transparent'
    : colors.surface2;

  const iconColor =
    variant === 'primary' ? colors.primary
    : variant === 'destructive' ? colors.error
    : colors.foreground;

  const iconSize = fs(size);
  // Ensure minimum 44pt touch target (Apple HIG)
  const btnSize = Math.max(44, iconSize + 20);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={4}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bgColor, width: btnSize, height: btnSize, borderRadius: btnSize / 4 },
        pressed && !disabled && { opacity: 0.65, transform: [{ scale: 0.95 }] },
        disabled && styles.disabled,
      ]}
    >
      <IconSymbol name={name} size={iconSize} color={iconColor} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.4 },
});
