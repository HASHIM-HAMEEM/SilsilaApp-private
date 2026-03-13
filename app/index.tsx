import { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay,
  withSpring, withSequence, withRepeat, Easing, cancelAnimation,
} from 'react-native-reanimated';
import Svg, { Circle, Path, Line, G } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/lib/store';
import { useColors } from '@/hooks/use-colors';

const { width: W, height: H } = Dimensions.get('window');

function SilsilaMark({ color, gold, size }: { color: string; gold: string; size: number }) {
  const cx = size / 2;
  const cy = size / 2;
  const R = size * 0.38;
  const innerR = size * 0.12;
  const r = size * 0.22;
  const starPath = Array.from({ length: 8 }, (_, i) => {
    const outerAngle = (i * Math.PI) / 4 - Math.PI / 2;
    const innerAngle = outerAngle + Math.PI / 8;
    const ox = cx + R * Math.cos(outerAngle);
    const oy = cy + R * Math.sin(outerAngle);
    const ix = cx + innerR * Math.cos(innerAngle);
    const iy = cy + innerR * Math.sin(innerAngle);
    return `${i === 0 ? 'M' : 'L'}${ox.toFixed(2)},${oy.toFixed(2)} L${ix.toFixed(2)},${iy.toFixed(2)}`;
  }).join(' ') + ' Z';
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle cx={cx} cy={cy} r={R * 1.28} stroke={color} strokeWidth="1" fill="none" opacity={0.2} />
      <Circle cx={cx} cy={cy} r={R * 1.14} stroke={color} strokeWidth="1.2" fill="none" opacity={0.35} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <Line key={i}
            x1={(cx + innerR * 0.8 * Math.cos(a)).toFixed(2)}
            y1={(cy + innerR * 0.8 * Math.sin(a)).toFixed(2)}
            x2={(cx + R * 1.12 * Math.cos(a)).toFixed(2)}
            y2={(cy + R * 1.12 * Math.sin(a)).toFixed(2)}
            stroke={color} strokeWidth="0.8" opacity={0.25}
          />
        );
      })}
      <Path d={starPath} stroke={color} strokeWidth="2" fill="none" />
      <Circle cx={cx} cy={cy} r={r} stroke={gold} strokeWidth="1.8" fill="none" opacity={0.7} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        const a2 = a + Math.PI / 4;
        const x1 = cx + r * Math.cos(a); const y1 = cy + r * Math.sin(a);
        const x2 = cx + r * Math.cos(a2); const y2 = cy + r * Math.sin(a2);
        return (
          <Path key={i}
            d={`M${x1.toFixed(2)},${y1.toFixed(2)} Q${cx.toFixed(2)},${cy.toFixed(2)} ${x2.toFixed(2)},${y2.toFixed(2)}`}
            stroke={gold} strokeWidth="1.2" fill="none" opacity={0.5}
          />
        );
      })}
      <Circle cx={cx} cy={cy} r={4} stroke={gold} strokeWidth="2" fill="none" />
      <Circle cx={cx} cy={cy} r={1.5} fill={gold} opacity={0.8} />
    </Svg>
  );
}

function BackgroundDoodle({ color }: { color: string }) {
  const stars: [number, number][] = [
    [W * 0.15, H * 0.18], [W * 0.82, H * 0.14],
    [W * 0.08, H * 0.72], [W * 0.88, H * 0.78],
    [W * 0.5, H * 0.06],  [W * 0.5, H * 0.94],
  ];
  return (
    <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFillObject} pointerEvents="none">
      <G opacity={0.08}>
        <Circle cx={-10} cy={-10} r={90} stroke={color} strokeWidth="1.2" fill="none" />
        <Circle cx={-10} cy={-10} r={65} stroke={color} strokeWidth="1" fill="none" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <Line key={i}
              x1={(-10 + 20 * Math.cos(a)).toFixed(1)} y1={(-10 + 20 * Math.sin(a)).toFixed(1)}
              x2={(-10 + 90 * Math.cos(a)).toFixed(1)} y2={(-10 + 90 * Math.sin(a)).toFixed(1)}
              stroke={color} strokeWidth="0.8"
            />
          );
        })}
      </G>
      <G opacity={0.08} transform={`translate(${W + 10}, ${H + 10})`}>
        <Circle cx={0} cy={0} r={90} stroke={color} strokeWidth="1.2" fill="none" />
        <Circle cx={0} cy={0} r={65} stroke={color} strokeWidth="1" fill="none" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return (
            <Line key={i}
              x1={(20 * Math.cos(a)).toFixed(1)} y1={(20 * Math.sin(a)).toFixed(1)}
              x2={(90 * Math.cos(a)).toFixed(1)} y2={(90 * Math.sin(a)).toFixed(1)}
              stroke={color} strokeWidth="0.8"
            />
          );
        })}
      </G>
      {stars.map(([x, y], i) => (
        <G key={i} opacity={0.12} transform={`translate(${x - 7}, ${y - 7})`}>
          <Path
            d="M7 0 L8.3 4.8 L13.5 4.8 L9.3 7.8 L10.6 12.6 L7 9.6 L3.4 12.6 L4.7 7.8 L0.5 4.8 L5.7 4.8 Z"
            stroke={color} strokeWidth="1.2" fill="none" strokeLinejoin="round"
          />
        </G>
      ))}
      <Line x1={W * 0.1} y1={H * 0.5} x2={W * 0.35} y2={H * 0.5} stroke={color} strokeWidth="0.7" opacity={0.1} />
      <Line x1={W * 0.65} y1={H * 0.5} x2={W * 0.9} y2={H * 0.5} stroke={color} strokeWidth="0.7" opacity={0.1} />
    </Svg>
  );
}

export default function SplashScreen() {
  const router = useRouter();
  const { isLoading, isAuthenticated, hasSeenOnboarding } = useAuthStore();
  const colors = useColors();

  const bgOpacity = useSharedValue(0);
  const markScale = useSharedValue(0.5);
  const markOpacity = useSharedValue(0);
  const markRotate = useSharedValue(-20);
  const textOpacity = useSharedValue(0);
  const textY = useSharedValue(20);
  const dividerWidth = useSharedValue(0);
  const taglineOpacity = useSharedValue(0);
  const pulseScale = useSharedValue(1);

  useEffect(() => {
    bgOpacity.value = withTiming(1, { duration: 400, easing: Easing.out(Easing.cubic) });
    markOpacity.value = withDelay(200, withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) }));
    markScale.value = withDelay(200, withSpring(1, { damping: 11, stiffness: 90 }));
    markRotate.value = withDelay(200, withTiming(0, { duration: 800, easing: Easing.out(Easing.cubic) }));
    textOpacity.value = withDelay(700, withTiming(1, { duration: 500, easing: Easing.out(Easing.cubic) }));
    textY.value = withDelay(700, withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) }));
    dividerWidth.value = withDelay(900, withTiming(1, { duration: 400, easing: Easing.out(Easing.cubic) }));
    taglineOpacity.value = withDelay(1100, withTiming(1, { duration: 500, easing: Easing.out(Easing.cubic) }));
    const t = setTimeout(() => {
      pulseScale.value = withRepeat(
        withSequence(
          withTiming(1.04, { duration: 1400, easing: Easing.inOut(Easing.sin) }),
          withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        true,
      );
    }, 1200);
    return () => {
      clearTimeout(t);
      cancelAnimation(pulseScale);
    };
  }, []);

  useEffect(() => {
    if (isLoading) return;
    const timer = setTimeout(() => {
      if (!hasSeenOnboarding) {
        router.replace('/onboarding' as any);
      } else if (isAuthenticated) {
        router.replace('/(tabs)' as any);
      } else {
        router.replace('/(auth)/sign-in' as any);
      }
    }, 2200);
    return () => clearTimeout(timer);
  }, [isLoading, isAuthenticated, hasSeenOnboarding, router]);

  const bgStyle = useAnimatedStyle(() => ({ opacity: bgOpacity.value }));
  const markStyle = useAnimatedStyle(() => ({
    opacity: markOpacity.value,
    transform: [
      { scale: markScale.value * pulseScale.value },
      { rotate: `${markRotate.value}deg` },
    ],
  }));
  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textY.value }],
  }));
  const dividerStyle = useAnimatedStyle(() => ({ transform: [{ scaleX: dividerWidth.value }] }));
  const taglineStyle = useAnimatedStyle(() => ({ opacity: taglineOpacity.value }));

  const markSize = Math.min(W * 0.48, 180);

  return (
    <Animated.View style={[styles.container, { backgroundColor: colors.background }, bgStyle]}>
      <BackgroundDoodle color={colors.primary} />
      <View style={styles.centerContent}>
        <Animated.View style={[styles.markWrap, markStyle]}>
          <SilsilaMark color={colors.primary} gold={colors.accent} size={markSize} />
        </Animated.View>
        <Animated.View style={[styles.textBlock, textStyle]}>
          <Text style={[styles.appName, { color: colors.foreground }]}>Silsila</Text>
          <Animated.View style={[styles.dividerWrap, dividerStyle]}>
            <View style={[styles.dividerLine, { backgroundColor: colors.accent }]} />
            <View style={[styles.dividerDot, { backgroundColor: colors.accent }]} />
            <View style={[styles.dividerLine, { backgroundColor: colors.accent }]} />
          </Animated.View>
          <Animated.Text style={[styles.tagline, { color: colors.muted }, taglineStyle]}>
            القادرية
          </Animated.Text>
        </Animated.View>
      </View>
      <Animated.Text style={[styles.bottomMark, { color: colors.muted }, taglineStyle]}>
        The Qadiri Silsila
      </Animated.Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  centerContent: { alignItems: 'center', gap: 28 },
  markWrap: { alignItems: 'center', justifyContent: 'center' },
  textBlock: { alignItems: 'center', gap: 12 },
  appName: { fontSize: 42, fontWeight: '800', letterSpacing: -1.5, lineHeight: 48 },
  dividerWrap: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dividerLine: { width: 48, height: 1, borderRadius: 1, opacity: 0.6 },
  dividerDot: { width: 5, height: 5, borderRadius: 2.5, opacity: 0.8 },
  tagline: { fontSize: 22, fontWeight: '500', letterSpacing: 1, textAlign: 'center', writingDirection: 'rtl' },
  bottomMark: {
    position: 'absolute', bottom: 48, fontSize: 13,
    fontWeight: '500', letterSpacing: 2, textTransform: 'uppercase', opacity: 0.5,
  },
});
