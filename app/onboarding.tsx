import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View, Text, Pressable, StyleSheet, Dimensions, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay,
  withSpring, withSequence, interpolate, Easing, runOnJS,
} from 'react-native-reanimated';
import Svg, { Circle, Path, Line, Polyline, Rect, Ellipse, G } from 'react-native-svg';
import { ScreenContainer } from '@/components/screen-container';
import { useAuthStore } from '@/lib/store';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import { Platform as RNPlatform } from 'react-native';

const { width: W, height: H } = Dimensions.get('window');

// ─── Doodle SVG Illustrations ───────────────────────────────────────────────

function DoodleMosque({ color, size = 200 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size * 0.85} viewBox="0 0 200 170">
      {/* Ground line */}
      <Line x1="10" y1="155" x2="190" y2="155" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      {/* Main dome */}
      <Path d="M70 100 Q100 40 130 100" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Dome base */}
      <Line x1="70" y1="100" x2="130" y2="100" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      {/* Minaret left */}
      <Rect x="28" y="70" width="18" height="85" rx="2" stroke={color} strokeWidth="2" fill="none" />
      <Path d="M28 70 Q37 50 46 70" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Line x1="37" y1="50" x2="37" y2="38" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="37" cy="36" r="3" stroke={color} strokeWidth="2" fill="none" />
      {/* Minaret right */}
      <Rect x="154" y="70" width="18" height="85" rx="2" stroke={color} strokeWidth="2" fill="none" />
      <Path d="M154 70 Q163 50 172 70" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Line x1="163" y1="50" x2="163" y2="38" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="163" cy="36" r="3" stroke={color} strokeWidth="2" fill="none" />
      {/* Main body */}
      <Rect x="60" y="100" width="80" height="55" rx="2" stroke={color} strokeWidth="2" fill="none" />
      {/* Door arch */}
      <Path d="M88 155 L88 128 Q100 115 112 128 L112 155" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Windows */}
      <Path d="M68 118 Q74 110 80 118" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <Path d="M120 118 Q126 110 132 118" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Stars doodle */}
      <Path d="M15 30 L17 24 L19 30 L25 30 L20 34 L22 40 L17 36 L12 40 L14 34 L9 30 Z" stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" />
      <Path d="M175 20 L176.5 15 L178 20 L183 20 L179 23 L180.5 28 L176.5 25 L172.5 28 L174 23 L170 20 Z" stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" />
      {/* Crescent moon */}
      <Path d="M155 55 Q165 50 165 62 Q155 68 148 62 Q155 62 155 55 Z" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Decorative dots */}
      <Circle cx="50" cy="140" r="2" stroke={color} strokeWidth="1.5" fill="none" />
      <Circle cx="150" cy="140" r="2" stroke={color} strokeWidth="1.5" fill="none" />
    </Svg>
  );
}

function DoodleBook({ color, size = 200 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size * 0.85} viewBox="0 0 200 170">
      {/* Open book left page */}
      <Path d="M20 40 Q20 30 30 30 L100 30 L100 145 Q60 135 20 145 Z" stroke={color} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      {/* Open book right page */}
      <Path d="M180 40 Q180 30 170 30 L100 30 L100 145 Q140 135 180 145 Z" stroke={color} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      {/* Spine */}
      <Line x1="100" y1="30" x2="100" y2="145" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Arabic text lines left page */}
      <Line x1="35" y1="55" x2="90" y2="55" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="40" y1="68" x2="90" y2="68" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="35" y1="81" x2="85" y2="81" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="42" y1="94" x2="90" y2="94" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="35" y1="107" x2="88" y2="107" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="40" y1="120" x2="90" y2="120" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      {/* Arabic text lines right page */}
      <Line x1="110" y1="55" x2="165" y2="55" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="110" y1="68" x2="160" y2="68" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="115" y1="81" x2="165" y2="81" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="110" y1="94" x2="158" y2="94" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="112" y1="107" x2="165" y2="107" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="110" y1="120" x2="160" y2="120" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      {/* Decorative bismillah dot */}
      <Circle cx="100" cy="50" r="4" stroke={color} strokeWidth="1.5" fill="none" />
      {/* Floating stars */}
      <Path d="M170 25 L171.5 20 L173 25 L178 25 L174 28 L175.5 33 L171.5 30 L167.5 33 L169 28 L165 25 Z" stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" />
      <Path d="M22 25 L23 21 L24 25 L28 25 L25 28 L26 32 L23 29 L20 32 L21 28 L18 25 Z" stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" />
      {/* Bookmark ribbon */}
      <Path d="M155 30 L155 55 L162 50 L169 55 L169 30" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function DoodleCalendar({ color, size = 200 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size * 0.85} viewBox="0 0 200 170">
      {/* Calendar body */}
      <Rect x="25" y="35" width="150" height="120" rx="8" stroke={color} strokeWidth="2.5" fill="none" />
      {/* Header band */}
      <Rect x="25" y="35" width="150" height="35" rx="8" stroke={color} strokeWidth="2.5" fill="none" />
      <Line x1="25" y1="70" x2="175" y2="70" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      {/* Rings */}
      <Line x1="70" y1="25" x2="70" y2="50" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <Line x1="130" y1="25" x2="130" y2="50" stroke={color} strokeWidth="3" strokeLinecap="round" />
      {/* Month label */}
      <Line x1="75" y1="50" x2="125" y2="50" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Day grid */}
      {[0,1,2,3,4,5,6].map((col) => (
        <Text key={col} />
      ))}
      {/* Row 1 */}
      <Circle cx="48" cy="88" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      <Circle cx="75" cy="88" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      <Circle cx="102" cy="88" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      <Circle cx="129" cy="88" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      <Circle cx="156" cy="88" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      {/* Row 2 — highlight one */}
      <Circle cx="48" cy="112" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      <Circle cx="75" cy="112" r="10" stroke={color} strokeWidth="2.5" fill="none" />
      {/* Star inside highlighted */}
      <Path d="M75 107 L76.2 110.6 L80 110.6 L77 112.8 L78.2 116.4 L75 114.2 L71.8 116.4 L73 112.8 L70 110.6 L73.8 110.6 Z" stroke={color} strokeWidth="1" fill="none" strokeLinejoin="round" />
      <Circle cx="102" cy="112" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      <Circle cx="129" cy="112" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      <Circle cx="156" cy="112" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      {/* Row 3 */}
      <Circle cx="48" cy="136" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      <Circle cx="75" cy="136" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      <Circle cx="102" cy="136" r="8" stroke={color} strokeWidth="1.5" fill="none" />
      {/* Checkmark on one date */}
      <Path d="M125 132 L128 136 L135 130" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Floating elements */}
      <Path d="M10 20 Q15 10 20 20" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <Circle cx="15" cy="10" r="2" stroke={color} strokeWidth="1.5" fill="none" />
      <Path d="M180 15 L181.5 10 L183 15 L188 15 L184 18 L185.5 23 L181.5 20 L177.5 23 L179 18 L175 15 Z" stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" />
    </Svg>
  );
}

// ─── Animated Doodle Background ─────────────────────────────────────────────

function FloatingDoodles({ color }: { color: string }) {
  const y1 = useSharedValue(0);
  const y2 = useSharedValue(0);
  const y3 = useSharedValue(0);
  const rot1 = useSharedValue(0);
  const rot2 = useSharedValue(0);

  useEffect(() => {
    const animate = () => {
      y1.value = withSequence(
        withTiming(-12, { duration: 2800, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2800, easing: Easing.inOut(Easing.sin) }),
      );
      y2.value = withSequence(
        withDelay(600, withTiming(-10, { duration: 3200, easing: Easing.inOut(Easing.sin) })),
        withDelay(600, withTiming(0, { duration: 3200, easing: Easing.inOut(Easing.sin) })),
      );
      y3.value = withSequence(
        withDelay(1200, withTiming(-8, { duration: 2600, easing: Easing.inOut(Easing.sin) })),
        withDelay(1200, withTiming(0, { duration: 2600, easing: Easing.inOut(Easing.sin) })),
      );
      rot1.value = withSequence(
        withTiming(8, { duration: 3000, easing: Easing.inOut(Easing.sin) }),
        withTiming(-8, { duration: 3000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 3000, easing: Easing.inOut(Easing.sin) }),
      );
      rot2.value = withSequence(
        withDelay(800, withTiming(-6, { duration: 2800, easing: Easing.inOut(Easing.sin) })),
        withDelay(800, withTiming(6, { duration: 2800, easing: Easing.inOut(Easing.sin) })),
        withDelay(800, withTiming(0, { duration: 2800, easing: Easing.inOut(Easing.sin) })),
      );
    };
    animate();
    const interval = setInterval(animate, 9000);
    return () => clearInterval(interval);
  }, []);

  const a1 = useAnimatedStyle(() => ({
    transform: [{ translateY: y1.value }, { rotate: `${rot1.value}deg` }],
  }));
  const a2 = useAnimatedStyle(() => ({
    transform: [{ translateY: y2.value }, { rotate: `${rot2.value}deg` }],
  }));
  const a3 = useAnimatedStyle(() => ({
    transform: [{ translateY: y3.value }],
  }));

  const opacity = 0.12;

  return (
    <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
      {/* Top-left crescent */}
      <Animated.View style={[{ position: 'absolute', top: 40, left: -10, opacity }, a1]}>
        <Svg width={80} height={80} viewBox="0 0 80 80">
          <Path d="M50 15 Q65 10 65 40 Q65 70 50 65 Q65 55 60 40 Q55 25 50 15 Z" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
        </Svg>
      </Animated.View>
      {/* Top-right star */}
      <Animated.View style={[{ position: 'absolute', top: 60, right: 20, opacity }, a2]}>
        <Svg width={50} height={50} viewBox="0 0 50 50">
          <Path d="M25 5 L28 18 L42 18 L31 27 L35 40 L25 32 L15 40 L19 27 L8 18 L22 18 Z" stroke={color} strokeWidth="2" fill="none" strokeLinejoin="round" />
        </Svg>
      </Animated.View>
      {/* Mid-left geometric */}
      <Animated.View style={[{ position: 'absolute', top: H * 0.3, left: 15, opacity }, a3]}>
        <Svg width={60} height={60} viewBox="0 0 60 60">
          <Path d="M30 5 L55 20 L55 40 L30 55 L5 40 L5 20 Z" stroke={color} strokeWidth="1.8" fill="none" strokeLinejoin="round" />
          <Path d="M30 15 L45 23 L45 37 L30 45 L15 37 L15 23 Z" stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        </Svg>
      </Animated.View>
      {/* Mid-right dots pattern */}
      <Animated.View style={[{ position: 'absolute', top: H * 0.35, right: 10, opacity }, a1]}>
        <Svg width={50} height={50} viewBox="0 0 50 50">
          {[0,1,2,3,4].map(row => [0,1,2].map(col => (
            <Circle key={`${row}-${col}`} cx={10 + col * 15} cy={10 + row * 10} r="2.5" stroke={color} strokeWidth="1.5" fill="none" />
          )))}
        </Svg>
      </Animated.View>
      {/* Bottom-left wave */}
      <Animated.View style={[{ position: 'absolute', bottom: 120, left: 5, opacity }, a2]}>
        <Svg width={70} height={40} viewBox="0 0 70 40">
          <Path d="M5 20 Q15 5 25 20 Q35 35 45 20 Q55 5 65 20" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
        </Svg>
      </Animated.View>
      {/* Bottom-right arabesque */}
      <Animated.View style={[{ position: 'absolute', bottom: 100, right: 5, opacity }, a3]}>
        <Svg width={65} height={65} viewBox="0 0 65 65">
          <Circle cx="32" cy="32" r="28" stroke={color} strokeWidth="1.5" fill="none" />
          <Circle cx="32" cy="32" r="18" stroke={color} strokeWidth="1.5" fill="none" />
          <Circle cx="32" cy="32" r="8" stroke={color} strokeWidth="1.5" fill="none" />
          <Line x1="32" y1="4" x2="32" y2="60" stroke={color} strokeWidth="1" strokeLinecap="round" />
          <Line x1="4" y1="32" x2="60" y2="32" stroke={color} strokeWidth="1" strokeLinecap="round" />
          <Line x1="12" y1="12" x2="52" y2="52" stroke={color} strokeWidth="1" strokeLinecap="round" />
          <Line x1="52" y1="12" x2="12" y2="52" stroke={color} strokeWidth="1" strokeLinecap="round" />
        </Svg>
      </Animated.View>
    </View>
  );
}

// ─── Slide Content ───────────────────────────────────────────────────────────

const STEPS = [
  {
    Illustration: DoodleMosque,
    title: 'السلسلة القادرية',
    titleEn: 'The Qadiri Silsila',
    description: 'Connect with the blessed spiritual lineage of Sheikh Dawood Qadiri — a chain of light stretching back to the Prophet ﷺ.',
  },
  {
    Illustration: DoodleBook,
    title: 'الأذكار والأدعية',
    titleEn: 'Duas & Daily Wird',
    description: 'Access the complete Shajra Tayyiba, Darood Ghawthiyya, Panch Ganj Qadiri, and all daily wazaif — in Arabic, Urdu, and English.',
  },
  {
    Illustration: DoodleCalendar,
    title: 'طلب الملاقات',
    titleEn: 'Request a Mulaqat',
    description: 'Book a personal meeting with the Sheikh. Browse available time slots and request your Mulaqat in just a few taps.',
  },
];

// ─── Main Screen ─────────────────────────────────────────────────────────────

export default function OnboardingScreen() {
  const router = useRouter();
  const colors = useColors();
  const { setHasSeenOnboarding } = useAuthStore();
  const { fs, hPad } = useResponsive();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Per-slide animation values
  const slideOpacity = useSharedValue(1);
  const slideY = useSharedValue(0);
  const illustrationScale = useSharedValue(1);
  const illustrationRotate = useSharedValue(0);

  // Entry animation
  const entryOpacity = useSharedValue(0);
  const entryY = useSharedValue(30);

  useEffect(() => {
    entryOpacity.value = withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) });
    entryY.value = withTiming(0, { duration: 600, easing: Easing.out(Easing.cubic) });
    // Illustration gentle bob
    illustrationScale.value = withSequence(
      withTiming(1.04, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
      withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
    );
  }, []);

  // Illustration bob loop
  useEffect(() => {
    const bob = () => {
      illustrationScale.value = withSequence(
        withTiming(1.04, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
      );
    };
    const interval = setInterval(bob, 4200);
    return () => clearInterval(interval);
  }, []);

  const transitionToNext = useCallback((nextIndex: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    // Slide out current
    slideOpacity.value = withTiming(0, { duration: 220, easing: Easing.in(Easing.cubic) });
    slideY.value = withTiming(-20, { duration: 220, easing: Easing.in(Easing.cubic) });

    setTimeout(() => {
      setCurrentIndex(nextIndex);
      slideY.value = 30;
      slideOpacity.value = withTiming(1, { duration: 280, easing: Easing.out(Easing.cubic) });
      slideY.value = withTiming(0, { duration: 280, easing: Easing.out(Easing.cubic) });
      illustrationScale.value = withSequence(
        withTiming(0.92, { duration: 0 }),
        withSpring(1, { damping: 14, stiffness: 180 }),
      );
      setIsTransitioning(false);
    }, 230);
  }, [isTransitioning]);

  const handleNext = async () => {
    if (currentIndex < STEPS.length - 1) {
      transitionToNext(currentIndex + 1);
    } else {
      await setHasSeenOnboarding();
      router.replace('/(auth)/sign-in' as any);
    }
  };

  const handleSkip = async () => {
    await setHasSeenOnboarding();
    router.replace('/(auth)/sign-in' as any);
  };

  const entryStyle = useAnimatedStyle(() => ({
    opacity: entryOpacity.value,
    transform: [{ translateY: entryY.value }],
  }));

  const slideStyle = useAnimatedStyle(() => ({
    opacity: slideOpacity.value,
    transform: [{ translateY: slideY.value }],
  }));

  const illustrationStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: illustrationScale.value },
      { rotate: `${illustrationRotate.value}deg` },
    ],
  }));

  const step = STEPS[currentIndex];
  const { Illustration } = step;
  const illustrationSize = Math.min(W * 0.62, 240);
  const doodleColor = colors.primary;

  return (
    <ScreenContainer
      edges={['top', 'bottom', 'left', 'right']}
      containerClassName="bg-background"
    >
      {/* Floating doodle background */}
      <FloatingDoodles color={doodleColor} />

      <Animated.View style={[styles.root, entryStyle]}>

        {/* Top bar */}
        <View style={[styles.topBar, { paddingHorizontal: hPad }]}>
          {/* Step indicator */}
          <View style={styles.stepPills}>
            {STEPS.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.pill,
                  {
                    backgroundColor: i <= currentIndex ? colors.primary : colors.border,
                    width: i === currentIndex ? 28 : 8,
                    opacity: i < currentIndex ? 0.5 : 1,
                  },
                ]}
              />
            ))}
          </View>
          <Pressable
            onPress={handleSkip}
            style={({ pressed }) => [styles.skipBtn, pressed && { opacity: 0.5 }]}
          >
            <Text style={[styles.skipText, { color: colors.muted, fontSize: fs(14) }]}>Skip</Text>
          </Pressable>
        </View>

        {/* Illustration area */}
        <View style={styles.illustrationWrap}>
          <Animated.View style={[illustrationStyle]}>
            <Illustration color={doodleColor} size={illustrationSize} />
          </Animated.View>
        </View>

        {/* Text content */}
        <Animated.View style={[styles.textWrap, { paddingHorizontal: hPad }, slideStyle]}>
          <Text style={[styles.arabicTitle, { color: colors.primary, fontSize: fs(28) }]}>
            {step.title}
          </Text>
          <Text style={[styles.engTitle, { color: colors.foreground, fontSize: fs(20) }]}>
            {step.titleEn}
          </Text>
          <Text style={[styles.description, { color: colors.muted, fontSize: fs(15) }]}>
            {step.description}
          </Text>
        </Animated.View>

        {/* Bottom actions */}
        <View style={[styles.bottomWrap, { paddingHorizontal: hPad }]}>
          {/* Next / Get Started button */}
          <Pressable
            onPress={handleNext}
            style={({ pressed }) => [
              styles.nextBtn,
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.85 : 1,
                transform: [{ scale: pressed ? 0.97 : 1 }],
              },
            ]}
          >
            <Text style={[styles.nextBtnText, { color: '#FFFFFF', fontSize: fs(16) }]}>
              {currentIndex === STEPS.length - 1 ? 'Get Started  →' : 'Continue  →'}
            </Text>
          </Pressable>

          {/* Already have account */}
          <Pressable
            onPress={() => router.push('/(auth)/sign-in' as any)}
            style={({ pressed }) => [styles.signInLink, pressed && { opacity: 0.5 }]}
          >
            <Text style={[styles.signInText, { color: colors.muted, fontSize: fs(13) }]}>
              Already have an account?{' '}
              <Text style={{ color: colors.primary, fontWeight: '600' }}>Sign in</Text>
            </Text>
          </Pressable>
        </View>

      </Animated.View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    paddingBottom: 8,
  },
  stepPills: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  pill: { height: 8, borderRadius: 4 },
  skipBtn: { paddingVertical: 8, paddingLeft: 16 },
  skipText: { fontWeight: '500' },
  illustrationWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  textWrap: {
    alignItems: 'center',
    gap: 10,
    paddingBottom: 32,
  },
  arabicTitle: {
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.5,
    writingDirection: 'rtl',
  },
  engTitle: {
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  description: {
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 320,
  },
  bottomWrap: {
    paddingBottom: 32,
    gap: 16,
  },
  nextBtn: {
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: {
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  signInLink: { alignItems: 'center', paddingVertical: 4 },
  signInText: { textAlign: 'center' },
});
