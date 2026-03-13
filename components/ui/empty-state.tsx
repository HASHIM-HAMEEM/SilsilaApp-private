import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import { IconSymbol, type IconSymbolName } from './icon-symbol';
import { Button } from './button';

interface EmptyStateProps {
  icon?: IconSymbolName;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  const colors = useColors();
  const { fs, hPad } = useResponsive();
  return (
    <View style={[styles.container, { paddingHorizontal: hPad }]}>
      {icon && (
        <View style={[styles.iconWrap, { backgroundColor: colors.surface2 }]}>
          <IconSymbol name={icon} size={fs(28)} color={colors.muted} />
        </View>
      )}
      <Text style={[styles.title, { color: colors.foreground, fontSize: fs(17) }]}>{title}</Text>
      {description && (
        <Text style={[styles.description, { color: colors.muted, fontSize: fs(14) }]}>{description}</Text>
      )}
      {actionLabel && onAction && (
        <View style={styles.action}>
          <Button label={actionLabel} onPress={onAction} size="sm" />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: 48, gap: 12 },
  iconWrap: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  title: { fontWeight: '600', textAlign: 'center' },
  description: { textAlign: 'center', lineHeight: 20 },
  action: { marginTop: 8 },
});
