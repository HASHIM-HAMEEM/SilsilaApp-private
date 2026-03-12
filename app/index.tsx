import { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/lib/store';
import { useColors } from '@/hooks/use-colors';

export default function SplashScreen() {
  const router = useRouter();
  const { isLoading, isAuthenticated, hasSeenOnboarding } = useAuthStore();
  const colors = useColors();
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();
  }, [opacity, scale]);

  useEffect(() => {
    if (isLoading) return;
    const timer = setTimeout(() => {
      if (!hasSeenOnboarding) {
        router.replace('/onboarding' as any);
      } else {
        router.replace('/(tabs)' as any);
      }
    }, 1800);
    return () => clearTimeout(timer);
  }, [isLoading, isAuthenticated, hasSeenOnboarding, router]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.View style={[styles.content, { opacity, transform: [{ scale }] }]}>
        <View style={[styles.logoWrap, { backgroundColor: colors.primaryMuted }]}>
          <Text style={[styles.logoLetter, { color: colors.primary }]}>P</Text>
        </View>
        <Text style={[styles.appName, { color: colors.foreground }]}>PureProfile</Text>
        <Text style={[styles.tagline, { color: colors.muted }]}>Book with clarity.</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { alignItems: 'center', gap: 16 },
  logoWrap: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  logoLetter: { fontSize: 40, fontWeight: '800', letterSpacing: -1 },
  appName: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  tagline: { fontSize: 15 },
});
