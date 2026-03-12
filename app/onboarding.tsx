import React, { useState, useRef } from 'react';
import { View, Text, Pressable, Animated, Dimensions, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/lib/store';
import { useColors } from '@/hooks/use-colors';
import { IconSymbol } from '@/components/ui/icon-symbol';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const STEPS = [
  {
    icon: 'person.fill' as const,
    iconColor: '#2D6A4F',
    title: 'Discover the Profile',
    description: 'Explore the professional profile, qualifications, services, and documents — all in one elegant place.',
  },
  {
    icon: 'calendar.badge.plus' as const,
    iconColor: '#7C3AED',
    title: 'Book with Ease',
    description: 'Browse available time slots and request an appointment in just a few taps. No hassle, no confusion.',
  },
  {
    icon: 'doc.fill' as const,
    iconColor: '#0369A1',
    title: 'Stay Informed',
    description: 'Access program calendars, read documents, and receive updates — everything you need, always at hand.',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const colors = useColors();
  const { setHasSeenOnboarding } = useAuthStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = async () => {
    if (currentIndex < STEPS.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
      setCurrentIndex(currentIndex + 1);
    } else {
      await setHasSeenOnboarding();
      router.replace('/(tabs)' as any);
    }
  };

  const handleSkip = async () => {
    await setHasSeenOnboarding();
    router.replace('/(tabs)' as any);
  };

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']} containerClassName="bg-background">
      <View style={styles.container}>
        {/* Skip button */}
        <View style={styles.topBar}>
          <Pressable
            onPress={handleSkip}
            style={({ pressed }) => [styles.skipBtn, pressed && { opacity: 0.6 }]}
          >
            <Text style={[styles.skipText, { color: colors.muted }]}>Skip</Text>
          </Pressable>
        </View>

        {/* Slides */}
        <FlatList
          ref={flatListRef}
          data={STEPS}
          horizontal
          pagingEnabled
          scrollEnabled={false}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => (
            <View style={[styles.slide, { width: SCREEN_WIDTH }]}>
              <View style={[styles.iconCircle, { backgroundColor: `${item.iconColor}15` }]}>
                <IconSymbol name={item.icon} size={52} color={item.iconColor} />
              </View>
              <Text style={[styles.title, { color: colors.foreground }]}>{item.title}</Text>
              <Text style={[styles.description, { color: colors.muted }]}>{item.description}</Text>
            </View>
          )}
        />

        {/* Dots */}
        <View style={styles.dots}>
          {STEPS.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor: i === currentIndex ? colors.primary : colors.border,
                  width: i === currentIndex ? 20 : 8,
                },
              ]}
            />
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            label={currentIndex === STEPS.length - 1 ? 'Get Started' : 'Continue'}
            onPress={handleNext}
            fullWidth
            size="lg"
          />
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 24, paddingTop: 8 },
  skipBtn: { padding: 8 },
  skipText: { fontSize: 15, fontWeight: '500' },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 24,
    paddingBottom: 40,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 26, fontWeight: '700', textAlign: 'center', letterSpacing: -0.3 },
  description: { fontSize: 16, textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 24 },
  dot: { height: 8, borderRadius: 4 },
  actions: { paddingHorizontal: 24, paddingBottom: 32 },
});
