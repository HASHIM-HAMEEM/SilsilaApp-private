import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import { IconSymbol, type IconSymbolName } from './icon-symbol';

interface ListRowProps {
  icon?: IconSymbolName;
  iconColor?: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  showChevron?: boolean;
  rightElement?: React.ReactNode;
  destructive?: boolean;
}

export function ListRow({ icon, iconColor, title, subtitle, onPress, showChevron = true, rightElement, destructive }: ListRowProps) {
  const colors = useColors();
  const { hPad, fs } = useResponsive();
  const titleColor = destructive ? colors.error : colors.foreground;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, { paddingHorizontal: hPad }, pressed && onPress && { opacity: 0.6 }]}
      accessibilityRole={onPress ? 'button' : 'none'}
    >
      {icon && (
        <View style={[styles.iconWrap, { backgroundColor: iconColor ? `${iconColor}18` : colors.surface2 }]}>
          <IconSymbol name={icon} size={fs(18)} color={iconColor ?? colors.muted} />
        </View>
      )}
      <View style={styles.content}>
        <Text style={[styles.title, { color: titleColor, fontSize: fs(15) }]}>{title}</Text>
        {subtitle && <Text style={[styles.subtitle, { color: colors.muted, fontSize: fs(13) }]}>{subtitle}</Text>}
      </View>
      {rightElement ?? (showChevron && onPress && (
        <IconSymbol name="chevron.right" size={fs(16)} color={colors.muted} />
      ))}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 12 },
  iconWrap: { width: 36, height: 36, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1 },
  title: { fontWeight: '500' },
  subtitle: { marginTop: 2 },
});
