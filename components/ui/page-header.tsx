import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import { IconSymbol } from './icon-symbol';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightElement?: React.ReactNode;
}

export function PageHeader({ title, subtitle, showBack = false, rightElement }: PageHeaderProps) {
  const colors = useColors();
  const router = useRouter();
  const { hPad, fs } = useResponsive();

  return (
    <View style={[styles.container, { paddingHorizontal: hPad }]}>
      <View style={styles.left}>
        {showBack && (
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
            accessibilityLabel="Go back"
          >
            <IconSymbol name="chevron.left" size={fs(22)} color={colors.primary} />
          </Pressable>
        )}
        <View style={styles.titles}>
          <Text style={[styles.title, { color: colors.foreground, fontSize: fs(22) }]} numberOfLines={1}>{title}</Text>
          {subtitle && <Text style={[styles.subtitle, { color: colors.muted, fontSize: fs(13) }]} numberOfLines={1}>{subtitle}</Text>}
        </View>
      </View>
      {rightElement && <View style={styles.right}>{rightElement}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, gap: 12 },
  left: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 8 },
  backBtn: { padding: 4, marginRight: 4 },
  titles: { flex: 1 },
  title: { fontWeight: '700', letterSpacing: -0.3 },
  subtitle: { marginTop: 2 },
  right: {},
});
