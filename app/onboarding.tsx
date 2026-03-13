import React, { useEffect, useCallback, useState } from 'react';
import {
  View, Text, Pressable, StyleSheet, Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay,
  withSpring, withSequence, withRepeat, interpolate,
  Easing, cancelAnimation,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import Svg, {
  Circle, Path, Line, G, Polygon, Rect,
} from 'react-native-svg';
import { ScreenContainer } from '@/components/screen-container';
import { useAuthStore } from '@/lib/store';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';

const { width: W, height: H } = Dimensions.get('window');

// ─── Islamic Geometric Medallion ─────────────────────────────────────────────
// An 8-pointed star / arabesque centerpiece
function Medallion({ color, gold, size }: { color: string; gold: string; size: number }) {
  const s = size;
  const cx = s / 2;
  const cy = s / 2;
  const R = s * 0.44;
  const r = s * 0.28;
  const r2 = s * 0.16;

  // 8-pointed star points
  const starPoints = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const innerAngle = angle + Math.PI / 8;
    return [
      cx + R * Math.cos(angle),
      cy + R * Math.sin(angle),
      cx + r2 * Math.cos(innerAngle),
      cy + r2 * Math.sin(innerAngle),
    ];
  });
  const starPath = starPoints.map(([ox, oy, ix, iy], i) => {
    const next = starPoints[(i + 1) % 8];
    return `${i === 0 ? 'M' : 'L'}${ox.toFixed(2)},${oy.toFixed(2)} L${ix.toFixed(2)},${iy.toFixed(2)} L${next[0].toFixed(2)},${next[1].toFixed(2)}`;
  }).join(' ') + ' Z';

  // 8 petal arcs
  const petals = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    const x1 = cx + r * Math.cos(a);
    const y1 = cy + r * Math.sin(a);
    const x2 = cx + r * Math.cos(a + Math.PI / 4);
    const y2 = cy + r * Math.sin(a + Math.PI / 4);
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
  });

  return (
    <Svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      {/* Outer ring */}
      <Circle cx={cx} cy={cy} r={R * 1.12} stroke={color} strokeWidth="1.2" fill="none" opacity={0.25} />
      <Circle cx={cx} cy={cy} r={R * 1.22} stroke={color} strokeWidth="0.8" fill="none" opacity={0.15} />
      {/* 8 radial lines */}
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <Line
            key={i}
            x1={(cx + r2 * Math.cos(a)).toFixed(2)}
            y1={(cy + r2 * Math.sin(a)).toFixed(2)}
            x2={(cx + R * 1.1 * Math.cos(a)).toFixed(2)}
            y2={(cy + R * 1.1 * Math.sin(a)).toFixed(2)}
            stroke={color}
            strokeWidth="0.8"
            opacity={0.2}
          />
        );
      })}
      {/* Inner petal arcs */}
      {petals.map((d, i) => (
        <Path key={i} d={d} stroke={gold} strokeWidth="1.5" fill="none" opacity={0.5} />
      ))}
      {/* 8-pointed star */}
      <Path d={starPath} stroke={color} strokeWidth="1.8" fill="none" opacity={0.7} />
      {/* Inner star ring */}
      <Circle cx={cx} cy={cy} r={r * 0.55} stroke={gold} strokeWidth="1.5" fill="none" opacity={0.6} />
      {/* Center dot */}
      <Circle cx={cx} cy={cy} r={4} stroke={gold} strokeWidth="2" fill="none" opacity={0.9} />
      {/* 4 corner ornaments */}
      {[0, 1, 2, 3].map(i => {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        const ox = cx + R * 1.15 * Math.cos(a);
        const oy = cy + R * 1.15 * Math.sin(a);
        return (
          <G key={i}>
            <Circle cx={ox.toFixed(2)} cy={oy.toFixed(2)} r="3.5" stroke={gold} strokeWidth="1.5" fill="none" opacity={0.5} />
          </G>
        );
      })}
    </Svg>
  );
}

// ─── Doodle Illustration per slide ───────────────────────────────────────────

function IllustrationMosque({ color, gold, size }: { color: string; gold: string; size: number }) {
  return (
    <Svg width={size} height={size * 0.9} viewBox="0 0 220 200">
      {/* Ground */}
      <Line x1="10" y1="172" x2="210" y2="172" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity={0.6} />
      {/* Main dome */}
      <Path d="M75 108 Q110 42 145 108" stroke={color} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <Line x1="75" y1="108" x2="145" y2="108" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      {/* Dome finial */}
      <Line x1="110" y1="42" x2="110" y2="28" stroke={gold} strokeWidth="2.5" strokeLinecap="round" />
      <Path d="M104 34 Q110 24 116 34" stroke={gold} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Circle cx="110" cy="26" r="3.5" stroke={gold} strokeWidth="2" fill="none" />
      {/* Main body */}
      <Rect x="65" y="108" width="90" height="64" rx="2" stroke={color} strokeWidth="2.2" fill="none" />
      {/* Door arch */}
      <Path d="M96 172 L96 142 Q110 127 124 142 L124 172" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Windows */}
      <Path d="M73 128 Q80 118 87 128" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <Path d="M133 128 Q140 118 147 128" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Minaret left */}
      <Rect x="22" y="78" width="20" height="94" rx="3" stroke={color} strokeWidth="2" fill="none" />
      <Path d="M22 78 Q32 56 42 78" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Line x1="32" y1="56" x2="32" y2="40" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="32" cy="38" r="3.5" stroke={gold} strokeWidth="2" fill="none" />
      {/* Minaret right */}
      <Rect x="178" y="78" width="20" height="94" rx="3" stroke={color} strokeWidth="2" fill="none" />
      <Path d="M178 78 Q188 56 198 78" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Line x1="188" y1="56" x2="188" y2="40" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <Circle cx="188" cy="38" r="3.5" stroke={gold} strokeWidth="2" fill="none" />
      {/* Crescent moon */}
      <Path d="M168 28 Q180 22 180 38 Q168 46 160 38 Q168 38 168 28 Z" stroke={gold} strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Stars */}
      <Path d="M18 38 L20 30 L22 38 L30 38 L24 43 L26 51 L20 46 L14 51 L16 43 L10 38 Z" stroke={gold} strokeWidth="1.8" fill="none" strokeLinejoin="round" />
      <Path d="M192 18 L193.5 12 L195 18 L201 18 L196.5 22 L198 28 L193.5 24 L189 28 L190.5 22 L186 18 Z" stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" opacity={0.5} />
      {/* Decorative dots */}
      <Circle cx="55" cy="155" r="2.5" stroke={color} strokeWidth="1.5" fill="none" opacity={0.4} />
      <Circle cx="165" cy="155" r="2.5" stroke={color} strokeWidth="1.5" fill="none" opacity={0.4} />
      <Circle cx="110" cy="155" r="2" stroke={gold} strokeWidth="1.5" fill="none" opacity={0.4} />
    </Svg>
  );
}

function IllustrationBook({ color, gold, size }: { color: string; gold: string; size: number }) {
  return (
    <Svg width={size} height={size * 0.9} viewBox="0 0 220 200">
      {/* Left page */}
      <Path d="M20 45 Q20 32 32 32 L110 32 L110 162 Q65 150 20 162 Z" stroke={color} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      {/* Right page */}
      <Path d="M200 45 Q200 32 188 32 L110 32 L110 162 Q155 150 200 162 Z" stroke={color} strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      {/* Spine shadow */}
      <Line x1="110" y1="32" x2="110" y2="162" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      {/* Text lines left */}
      {[55, 70, 85, 100, 115, 130, 145].map((y, i) => (
        <Line key={i} x1={30 + (i % 2) * 5} y1={y} x2={95 - (i % 3) * 4} y2={y} stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.5} />
      ))}
      {/* Text lines right */}
      {[55, 70, 85, 100, 115, 130, 145].map((y, i) => (
        <Line key={i} x1={125 + (i % 3) * 3} y1={y} x2={185 - (i % 2) * 5} y2={y} stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.5} />
      ))}
      {/* Bismillah ornament */}
      <Circle cx="110" cy="48" r="6" stroke={gold} strokeWidth="2" fill="none" />
      <Circle cx="110" cy="48" r="2.5" stroke={gold} strokeWidth="1.5" fill="none" />
      {/* Bookmark */}
      <Path d="M168 32 L168 62 L176 56 L184 62 L184 32" stroke={gold} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Stars */}
      <Path d="M22 22 L23.5 16 L25 22 L31 22 L26.5 26 L28 32 L23.5 28 L19 32 L20.5 26 L16 22 Z" stroke={gold} strokeWidth="1.8" fill="none" strokeLinejoin="round" />
      <Path d="M190 18 L191 14 L192 18 L196 18 L193 21 L194 25 L191 22 L188 25 L189 21 L186 18 Z" stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" opacity={0.5} />
    </Svg>
  );
}

function IllustrationCalendar({ color, gold, size }: { color: string; gold: string; size: number }) {
  return (
    <Svg width={size} height={size * 0.9} viewBox="0 0 220 200">
      {/* Calendar body */}
      <Rect x="22" y="40" width="176" height="140" rx="10" stroke={color} strokeWidth="2.5" fill="none" />
      {/* Header */}
      <Rect x="22" y="40" width="176" height="42" rx="10" stroke={color} strokeWidth="2.5" fill="none" />
      <Line x1="22" y1="82" x2="198" y2="82" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Rings */}
      <Line x1="72" y1="28" x2="72" y2="56" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      <Line x1="148" y1="28" x2="148" y2="56" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
      {/* Month label line */}
      <Line x1="80" y1="58" x2="140" y2="58" stroke={color} strokeWidth="2" strokeLinecap="round" opacity={0.5} />
      {/* Day grid — 5 rows × 5 cols */}
      {[0, 1, 2, 3, 4].map(row =>
        [0, 1, 2, 3, 4].map(col => {
          const cx = 46 + col * 38;
          const cy = 100 + row * 28;
          const isHighlight = row === 1 && col === 2;
          const isCheck = row === 2 && col === 3;
          return (
            <G key={`${row}-${col}`}>
              {isHighlight ? (
                <>
                  <Circle cx={cx} cy={cy} r="12" stroke={gold} strokeWidth="2.5" fill="none" />
                  <Path d={`M${cx} ${cy - 6} L${cx + 2.5} ${cy + 2} L${cx + 8} ${cy - 4}`} stroke={gold} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </>
              ) : isCheck ? (
                <>
                  <Circle cx={cx} cy={cy} r="10" stroke={color} strokeWidth="1.5" fill="none" opacity={0.4} />
                  <Path d={`M${cx - 5} ${cy} L${cx - 1} ${cy + 4} L${cx + 6} ${cy - 4}`} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </>
              ) : (
                <Circle cx={cx} cy={cy} r="10" stroke={color} strokeWidth="1.5" fill="none" opacity={0.3} />
              )}
            </G>
          );
        })
      )}
      {/* Decorative star */}
      <Path d="M12 22 L14 14 L16 22 L24 22 L18 27 L20 35 L14 30 L8 35 L10 27 L4 22 Z" stroke={gold} strokeWidth="1.8" fill="none" strokeLinejoin="round" />
      <Path d="M198 16 L199.5 10 L201 16 L207 16 L202.5 20 L204 26 L199.5 22 L195 26 L196.5 20 L192 16 Z" stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" opacity={0.5} />
    </Svg>
  );
}

// ─── Floating Doodle Background ───────────────────────────────────────────────
// Dense layered Islamic geometric elements at 3 depth levels

function FloatingLayer({
  color, gold, depth, offsetY,
}: { color: string; gold: string; depth: 1 | 2 | 3; offsetY: SharedValue<number> }) {
  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: offsetY.value }],
  }));

  const opacity = depth === 1 ? 0.18 : depth === 2 ? 0.11 : 0.07;
  const strokeW = depth === 1 ? 1.8 : depth === 2 ? 1.4 : 1.0;

  return (
    <Animated.View style={[StyleSheet.absoluteFillObject, style]} pointerEvents="none">
      <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={StyleSheet.absoluteFillObject}>
        {/* ── Layer 1: large corner medallions ── */}
        {depth === 1 && (
          <>
            {/* Top-left 8-point star */}
            <G opacity={opacity} transform="translate(-20, -20) rotate(22.5, 70, 70)">
              {Array.from({ length: 8 }, (_, i) => {
                const a = (i * Math.PI) / 4;
                const a2 = a + Math.PI / 8;
                const R = 55, r = 22;
                return (
                  <Path key={i}
                    d={`M${(70 + R * Math.cos(a)).toFixed(1)},${(70 + R * Math.sin(a)).toFixed(1)} L${(70 + r * Math.cos(a2)).toFixed(1)},${(70 + r * Math.sin(a2)).toFixed(1)}`}
                    stroke={color} strokeWidth={strokeW} strokeLinecap="round"
                  />
                );
              })}
              <Circle cx="70" cy="70" r="55" stroke={color} strokeWidth={strokeW * 0.6} fill="none" />
              <Circle cx="70" cy="70" r="30" stroke={gold} strokeWidth={strokeW * 0.8} fill="none" />
              <Circle cx="70" cy="70" r="12" stroke={color} strokeWidth={strokeW} fill="none" />
            </G>
            {/* Bottom-right arabesque */}
            <G opacity={opacity} transform={`translate(${W - 80}, ${H - 80})`}>
              <Circle cx="40" cy="40" r="38" stroke={color} strokeWidth={strokeW * 0.6} fill="none" />
              <Circle cx="40" cy="40" r="26" stroke={gold} strokeWidth={strokeW * 0.8} fill="none" />
              {Array.from({ length: 8 }, (_, i) => {
                const a = (i * Math.PI) / 4;
                return (
                  <Line key={i}
                    x1={(40 + 10 * Math.cos(a)).toFixed(1)} y1={(40 + 10 * Math.sin(a)).toFixed(1)}
                    x2={(40 + 38 * Math.cos(a)).toFixed(1)} y2={(40 + 38 * Math.sin(a)).toFixed(1)}
                    stroke={color} strokeWidth={strokeW * 0.6}
                  />
                );
              })}
              <Circle cx="40" cy="40" r="10" stroke={color} strokeWidth={strokeW} fill="none" />
            </G>
            {/* Mid-right crescent */}
            <G opacity={opacity} transform={`translate(${W - 55}, ${H * 0.38})`}>
              <Path d="M20 8 Q35 2 35 22 Q20 32 10 22 Q20 22 20 8 Z" stroke={gold} strokeWidth={strokeW * 1.2} fill="none" strokeLinecap="round" />
              <Circle cx="38" cy="6" r="3" stroke={gold} strokeWidth={strokeW} fill="none" />
            </G>
          </>
        )}

        {/* ── Layer 2: mid-size geometric shapes ── */}
        {depth === 2 && (
          <>
            {/* Top-right hexagon */}
            <G opacity={opacity} transform={`translate(${W - 65}, 30)`}>
              <Polygon points="30,0 55,15 55,45 30,60 5,45 5,15" stroke={color} strokeWidth={strokeW} fill="none" />
              <Polygon points="30,12 45,21 45,39 30,48 15,39 15,21" stroke={gold} strokeWidth={strokeW * 0.7} fill="none" />
              <Circle cx="30" cy="30" r="8" stroke={color} strokeWidth={strokeW} fill="none" />
            </G>
            {/* Mid-left diamond grid */}
            <G opacity={opacity} transform={`translate(8, ${H * 0.42})`}>
              {[0, 1, 2].map(row =>
                [0, 1].map(col => (
                  <G key={`${row}-${col}`} transform={`translate(${col * 28}, ${row * 28})`}>
                    <Polygon points="14,0 28,14 14,28 0,14" stroke={color} strokeWidth={strokeW * 0.8} fill="none" />
                  </G>
                ))
              )}
            </G>
            {/* Bottom-left star */}
            <G opacity={opacity} transform={`translate(15, ${H - 110})`}>
              <Path d="M25 0 L29 12 L42 12 L32 20 L36 32 L25 24 L14 32 L18 20 L8 12 L21 12 Z" stroke={gold} strokeWidth={strokeW} fill="none" strokeLinejoin="round" />
            </G>
            {/* Dot grid top-center */}
            <G opacity={opacity * 0.8} transform={`translate(${W / 2 - 35}, 18)`}>
              {[0, 1, 2, 3].map(row =>
                [0, 1, 2, 3, 4].map(col => (
                  <Circle key={`${row}-${col}`} cx={col * 16} cy={row * 16} r="2" stroke={color} strokeWidth={strokeW * 0.8} fill="none" />
                ))
              )}
            </G>
          </>
        )}

        {/* ── Layer 3: fine detail / texture ── */}
        {depth === 3 && (
          <>
            {/* Wavy lines bottom */}
            <G opacity={opacity} transform={`translate(0, ${H - 55})`}>
              <Path d={`M0 20 Q${W * 0.1} 5 ${W * 0.2} 20 Q${W * 0.3} 35 ${W * 0.4} 20 Q${W * 0.5} 5 ${W * 0.6} 20 Q${W * 0.7} 35 ${W * 0.8} 20 Q${W * 0.9} 5 ${W} 20`} stroke={color} strokeWidth={strokeW} fill="none" strokeLinecap="round" />
            </G>
            {/* Small scattered stars */}
            {[
              [W * 0.15, H * 0.12],
              [W * 0.82, H * 0.22],
              [W * 0.08, H * 0.65],
              [W * 0.9, H * 0.6],
              [W * 0.5, H * 0.08],
            ].map(([x, y], i) => (
              <G key={i} opacity={opacity * 1.2} transform={`translate(${x - 8}, ${y - 8})`}>
                <Path d="M8 0 L9.5 5.5 L15 5.5 L10.5 9 L12 14.5 L8 11 L4 14.5 L5.5 9 L1 5.5 L6.5 5.5 Z" stroke={i % 2 === 0 ? gold : color} strokeWidth={strokeW} fill="none" strokeLinejoin="round" />
              </G>
            ))}
            {/* Thin concentric circles mid */}
            <G opacity={opacity * 0.7} transform={`translate(${W * 0.12}, ${H * 0.25})`}>
              <Circle cx="0" cy="0" r="18" stroke={color} strokeWidth={strokeW * 0.6} fill="none" />
              <Circle cx="0" cy="0" r="12" stroke={color} strokeWidth={strokeW * 0.5} fill="none" />
              <Circle cx="0" cy="0" r="6" stroke={gold} strokeWidth={strokeW * 0.8} fill="none" />
            </G>
            <G opacity={opacity * 0.7} transform={`translate(${W * 0.88}, ${H * 0.72})`}>
              <Circle cx="0" cy="0" r="16" stroke={color} strokeWidth={strokeW * 0.6} fill="none" />
              <Circle cx="0" cy="0" r="10" stroke={gold} strokeWidth={strokeW * 0.5} fill="none" />
            </G>
          </>
        )}
      </Svg>
    </Animated.View>
  );
}

// ─── Shimmer Button ───────────────────────────────────────────────────────────

function ShimmerButton({
  label, onPress, color, textColor, fs: fontSize,
}: { label: string; onPress: () => void; color: string; textColor: string; fs: (n: number) => number }) {
  const shimmer = useSharedValue(-1);

  useEffect(() => {
    shimmer.value = withRepeat(
      withSequence(
        withDelay(2000, withTiming(1, { duration: 900, easing: Easing.inOut(Easing.quad) })),
        withTiming(-1, { duration: 0 }),
      ),
      -1,
      false,
    );
    return () => cancelAnimation(shimmer);
  }, []);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(shimmer.value, [-1, 1], [-200, 200]) }],
    opacity: interpolate(shimmer.value, [-1, -0.5, 0, 0.5, 1], [0, 0.3, 0.5, 0.3, 0]),
  }));

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.nextBtn,
        { backgroundColor: color, transform: [{ scale: pressed ? 0.97 : 1 }], opacity: pressed ? 0.9 : 1 },
      ]}
    >
      {/* Shimmer overlay */}
      <Animated.View style={[styles.shimmerOverlay, shimmerStyle]} />
      <Text style={[styles.nextBtnText, { color: textColor, fontSize: fontSize(16) }]}>
        {label}
      </Text>
    </Pressable>
  );
}

// ─── Slide Data ───────────────────────────────────────────────────────────────

const STEPS = [
  {
    Illustration: IllustrationMosque,
    arabicTitle: 'السلسلة القادرية',
    title: 'The Qadiri Silsila',
    description: 'A blessed chain of light stretching from Sheikh Dawood Qadiri back to the Prophet ﷺ — connecting heart to heart across centuries.',
  },
  {
    Illustration: IllustrationBook,
    arabicTitle: 'الأذكار والأدعية',
    title: 'Duas & Daily Wird',
    description: 'The complete Shajra Tayyiba, Darood Ghawthiyya, Panch Ganj Qadiri, and all daily wazaif — in Arabic, Urdu, and English.',
  },
  {
    Illustration: IllustrationCalendar,
    arabicTitle: 'طلب الملاقات',
    title: 'Request a Mulaqat',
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

  // Layer parallax offsets
  const layer1Y = useSharedValue(0);
  const layer2Y = useSharedValue(0);
  const layer3Y = useSharedValue(0);

  // Entry animation
  const entryOpacity = useSharedValue(0);
  const entryY = useSharedValue(40);

  // Medallion animation
  const medallionScale = useSharedValue(0.6);
  const medallionOpacity = useSharedValue(0);
  const medallionRotate = useSharedValue(-15);

  // Slide content animation
  const slideOpacity = useSharedValue(1);
  const slideY = useSharedValue(0);

  // Illustration bob
  const illustrationY = useSharedValue(0);
  const illustrationScale = useSharedValue(1);

  useEffect(() => {
    // Entry
    entryOpacity.value = withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) });
    entryY.value = withTiming(0, { duration: 700, easing: Easing.out(Easing.cubic) });

    // Medallion reveal
    medallionOpacity.value = withDelay(200, withTiming(1, { duration: 800, easing: Easing.out(Easing.cubic) }));
    medallionScale.value = withDelay(200, withSpring(1, { damping: 12, stiffness: 100 }));
    medallionRotate.value = withDelay(200, withTiming(0, { duration: 1000, easing: Easing.out(Easing.cubic) }));

    // Parallax float loops
    layer1Y.value = withRepeat(
      withSequence(
        withTiming(-14, { duration: 4000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 4000, easing: Easing.inOut(Easing.sin) }),
      ), -1, true,
    );
    layer2Y.value = withDelay(800, withRepeat(
      withSequence(
        withTiming(-9, { duration: 5200, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 5200, easing: Easing.inOut(Easing.sin) }),
      ), -1, true,
    ));
    layer3Y.value = withDelay(1600, withRepeat(
      withSequence(
        withTiming(-6, { duration: 3600, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 3600, easing: Easing.inOut(Easing.sin) }),
      ), -1, true,
    ));

    // Illustration bob
    illustrationY.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 2600, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2600, easing: Easing.inOut(Easing.sin) }),
      ), -1, true,
    );

    return () => {
      cancelAnimation(layer1Y);
      cancelAnimation(layer2Y);
      cancelAnimation(layer3Y);
      cancelAnimation(illustrationY);
    };
  }, []);

  const transitionToSlide = useCallback((nextIndex: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    slideOpacity.value = withTiming(0, { duration: 200, easing: Easing.in(Easing.cubic) });
    slideY.value = withTiming(-16, { duration: 200, easing: Easing.in(Easing.cubic) });
    illustrationScale.value = withTiming(0.88, { duration: 200 });

    setTimeout(() => {
      setCurrentIndex(nextIndex);
      slideY.value = 24;
      slideOpacity.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) });
      slideY.value = withTiming(0, { duration: 300, easing: Easing.out(Easing.cubic) });
      illustrationScale.value = withSpring(1, { damping: 13, stiffness: 160 });
      setIsTransitioning(false);
    }, 210);
  }, [isTransitioning]);

  const handleNext = async () => {
    if (currentIndex < STEPS.length - 1) {
      transitionToSlide(currentIndex + 1);
    } else {
      await setHasSeenOnboarding();
      router.replace('/(auth)/sign-in' as any);
    }
  };

  const handleSkip = async () => {
    await setHasSeenOnboarding();
    router.replace('/(auth)/sign-in' as any);
  };

  // Animated styles
  const entryStyle = useAnimatedStyle(() => ({
    opacity: entryOpacity.value,
    transform: [{ translateY: entryY.value }],
  }));
  const medallionStyle = useAnimatedStyle(() => ({
    opacity: medallionOpacity.value,
    transform: [
      { scale: medallionScale.value },
      { rotate: `${medallionRotate.value}deg` },
    ],
  }));
  const slideStyle = useAnimatedStyle(() => ({
    opacity: slideOpacity.value,
    transform: [{ translateY: slideY.value }],
  }));
  const illustrationStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: illustrationY.value },
      { scale: illustrationScale.value },
    ],
  }));

  const step = STEPS[currentIndex];
  const { Illustration } = step;
  const illustrationSize = Math.min(W * 0.58, 220);
  const medallionSize = Math.min(W * 0.52, 200);

  return (
    <ScreenContainer
      edges={['top', 'bottom', 'left', 'right']}
      containerClassName="bg-background"
    >
      {/* ── Parallax doodle layers ── */}
      <FloatingLayer color={colors.primary} gold={colors.accent} depth={3} offsetY={layer3Y} />
      <FloatingLayer color={colors.primary} gold={colors.accent} depth={2} offsetY={layer2Y} />
      <FloatingLayer color={colors.primary} gold={colors.accent} depth={1} offsetY={layer1Y} />

      <Animated.View style={[styles.root, entryStyle]}>

        {/* ── Top bar ── */}
        <View style={[styles.topBar, { paddingHorizontal: hPad }]}>
          <View style={styles.stepDots}>
            {STEPS.map((_, i) => (
              <Animated.View
                key={i}
                style={[
                  styles.dot,
                  {
                    backgroundColor: i <= currentIndex ? colors.primary : colors.border,
                    width: i === currentIndex ? 28 : 8,
                    opacity: i < currentIndex ? 0.45 : 1,
                  },
                ]}
              />
            ))}
          </View>
          <Pressable
            onPress={handleSkip}
            style={({ pressed }) => [styles.skipBtn, { opacity: pressed ? 0.45 : 1 }]}
          >
            <Text style={[styles.skipText, { color: colors.muted, fontSize: fs(14) }]}>Skip</Text>
          </Pressable>
        </View>

        {/* ── Medallion + Illustration ── */}
        <View style={styles.heroArea}>
          {/* Background medallion */}
          <Animated.View style={[styles.medallionWrap, medallionStyle]}>
            <Medallion color={colors.primary} gold={colors.accent} size={medallionSize} />
          </Animated.View>
          {/* Foreground illustration */}
          <Animated.View style={[styles.illustrationWrap, illustrationStyle]}>
            <Illustration color={colors.primary} gold={colors.accent} size={illustrationSize} />
          </Animated.View>
        </View>

        {/* ── Slide content ── */}
        <Animated.View style={[styles.contentWrap, { paddingHorizontal: hPad }, slideStyle]}>
          {/* Decorative rule */}
          <View style={styles.ruleRow}>
            <View style={[styles.rule, { backgroundColor: colors.accent }]} />
            <View style={[styles.ruleDot, { backgroundColor: colors.accent }]} />
            <View style={[styles.rule, { backgroundColor: colors.accent }]} />
          </View>

          <Text style={[styles.arabicTitle, { color: colors.primary, fontSize: fs(30) }]}>
            {step.arabicTitle}
          </Text>
          <Text style={[styles.engTitle, { color: colors.foreground, fontSize: fs(21) }]}>
            {step.title}
          </Text>
          <Text style={[styles.description, { color: colors.muted, fontSize: fs(15) }]}>
            {step.description}
          </Text>
        </Animated.View>

        {/* ── Bottom actions ── */}
        <View style={[styles.bottomWrap, { paddingHorizontal: hPad }]}>
          <ShimmerButton
            label={currentIndex === STEPS.length - 1 ? 'Get Started  →' : 'Continue  →'}
            onPress={handleNext}
            color={colors.primary}
            textColor="#FFFFFF"
            fs={fs}
          />
          <Pressable
            onPress={() => router.push('/(auth)/sign-in' as any)}
            style={({ pressed }) => [styles.signInLink, { opacity: pressed ? 0.5 : 1 }]}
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
    paddingTop: 10,
    paddingBottom: 6,
  },
  stepDots: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  dot: { height: 8, borderRadius: 4 },
  skipBtn: { paddingVertical: 8, paddingLeft: 16 },
  skipText: { fontWeight: '500' },

  heroArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  medallionWrap: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.55,
  },
  illustrationWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  contentWrap: {
    alignItems: 'center',
    gap: 10,
    paddingBottom: 28,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  rule: { flex: 1, height: 1, maxWidth: 60, borderRadius: 1, opacity: 0.5 },
  ruleDot: { width: 5, height: 5, borderRadius: 2.5, opacity: 0.7 },

  arabicTitle: {
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 0.5,
    writingDirection: 'rtl',
    lineHeight: 42,
  },
  engTitle: {
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: -0.4,
    lineHeight: 28,
  },
  description: {
    textAlign: 'center',
    lineHeight: 23,
    maxWidth: 320,
    opacity: 0.85,
  },

  bottomWrap: {
    paddingBottom: 36,
    gap: 14,
  },
  nextBtn: {
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  shimmerOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 80,
    backgroundColor: '#FFFFFF',
    borderRadius: 40,
  },
  nextBtnText: {
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  signInLink: { alignItems: 'center', paddingVertical: 4 },
  signInText: { textAlign: 'center' },
});
