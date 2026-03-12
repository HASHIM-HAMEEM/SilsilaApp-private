import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';

interface AvatarProps {
  name?: string;
  imageUrl?: string;
  size?: number;
}

export function Avatar({ name, imageUrl, size = 48 }: AvatarProps) {
  const colors = useColors();
  const initials = name
    ? name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  if (imageUrl) {
    return (
      <Image
        source={{ uri: imageUrl }}
        style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
      />
    );
  }

  return (
    <View style={[
      styles.fallback,
      { width: size, height: size, borderRadius: size / 2, backgroundColor: colors.primaryMuted },
    ]}>
      <Text style={[styles.initials, { color: colors.primary, fontSize: size * 0.35 }]}>
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { resizeMode: 'cover' },
  fallback: { alignItems: 'center', justifyContent: 'center' },
  initials: { fontWeight: '600' },
});
