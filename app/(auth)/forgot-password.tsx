import React, { useState, useEffect } from 'react';
import {
  View, Text, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay, Easing,
} from 'react-native-reanimated';
import Svg, { Path, Circle } from 'react-native-svg';
import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import { useToast } from '@/components/ui/toast';
import { sendPasswordReset } from '@/lib/firebase-auth';

function HeaderDoodle({ color }: { color: string }) {
  return (
    <Svg width="100%" height={70} viewBox="0 0 360 70" preserveAspectRatio="xMidYMid meet">
      <Path d="M30 45 Q55 20 55 45 Q55 70 30 65 Q55 60 52 45 Q49 30 30 45 Z"
        stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity={0.22} />
      <Path d="M315 15 L317 8 L319 15 L326 15 L321 19 L323 26 L317 22 L311 26 L313 19 L308 15 Z"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" opacity={0.22} />
      {[0,1,2].map(r => [0,1,2,3].map(c => (
        <Circle key={`${r}-${c}`} cx={90 + c * 14} cy={12 + r * 14} r="2"
          stroke={color} strokeWidth="1.2" fill="none" opacity={0.15} />
      )))}
      <Path d="M0 60 Q45 40 90 60 Q135 80 180 60 Q225 40 270 60 Q315 80 360 60"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity={0.1} />
    </Svg>
  );
}

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const colors = useColors();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();

  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [focused, setFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const formOpacity = useSharedValue(0);
  const formY = useSharedValue(20);

  useEffect(() => {
    formOpacity.value = withDelay(100, withTiming(1, { duration: 450 }));
    formY.value = withDelay(100, withTiming(0, { duration: 450, easing: Easing.out(Easing.cubic) }));
  }, []);

  const formStyle = useAnimatedStyle(() => ({
    opacity: formOpacity.value,
    transform: [{ translateY: formY.value }],
  }));

  const handleSend = async () => {
    if (!email.trim()) { setError('Email is required.'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Enter a valid email address.'); return; }
    setError('');
    setLoading(true);
    const result = await sendPasswordReset(email.trim());
    setLoading(false);
    if (result.success) {
      setSent(true);
      showToast('Password reset email sent! Check your inbox.', 'success');
    } else {
      setError(result.error ?? 'Failed to send reset email.');
      showToast(result.error ?? 'Failed to send reset email.', 'error');
    }
  };

  const formWidth = isTablet ? Math.min(contentWidth, 480) : width;
  const borderColor = error ? colors.error : focused ? colors.primary : colors.border;

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']} containerClassName="bg-background">
      <View style={styles.doodleHeader} pointerEvents="none">
        <HeaderDoodle color={colors.primary} />
      </View>

      {/* Back button */}
      <Pressable
        onPress={() => router.back()}
        style={({ pressed }) => [
          styles.backBtn,
          { backgroundColor: colors.surface, borderColor: colors.border },
          pressed && { opacity: 0.6 },
        ]}
      >
        <Text style={[styles.backText, { color: colors.foreground, fontSize: fs(14) }]}>← Back</Text>
      </Pressable>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            {
              paddingHorizontal: hPad,
              alignSelf: isTablet ? 'center' : undefined,
              width: formWidth,
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {sent ? (
            <Animated.View style={[styles.successState, formStyle]}>
              <View style={[styles.successIcon, { backgroundColor: colors.primaryMuted }]}>
                <Text style={{ fontSize: fs(36) }}>✉️</Text>
              </View>
              <Text style={[styles.successTitle, { color: colors.foreground, fontSize: fs(24) }]}>
                Check your inbox
              </Text>
              <Text style={[styles.successDesc, { color: colors.muted, fontSize: fs(15) }]}>
                If an account exists for{'\n'}
                <Text style={{ color: colors.foreground, fontWeight: '600' }}>{email}</Text>
                {'\n'}you&apos;ll receive a reset link shortly.
              </Text>
              <Pressable
                onPress={() => router.back()}
                style={({ pressed }) => [
                  styles.backToSignIn,
                  { backgroundColor: colors.primary, opacity: pressed ? 0.88 : 1 },
                ]}
              >
                <Text style={[styles.backToSignInText, { fontSize: fs(16), color: colors.onPrimary }]}>
                  Back to Sign In
                </Text>
              </Pressable>
            </Animated.View>
          ) : (
            <>
              <Animated.View style={[styles.header, formStyle]}>
                <Text style={[styles.title, { color: colors.foreground, fontSize: fs(26) }]}>
                  Reset Password
                </Text>
                <Text style={[styles.subtitle, { color: colors.muted, fontSize: fs(15) }]}>
                  Enter your email and we&apos;ll send you a reset link
                </Text>
              </Animated.View>

              <Animated.View style={[
                styles.formCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderWidth: StyleSheet.hairlineWidth,
                },
                formStyle,
              ]}>
                <View style={{ gap: 6 }}>
                  <Text style={[styles.fieldLabel, { color: colors.muted, fontSize: fs(12) }]}>
                    EMAIL
                  </Text>
                  <View style={[
                    styles.inputWrap,
                    {
                      borderColor,
                      backgroundColor: colors.background,
                      borderWidth: focused ? 1.5 : StyleSheet.hairlineWidth,
                    },
                  ]}>
                    <TextInput
                      value={email}
                      onChangeText={t => { setEmail(t); if (error) setError(''); }}
                      placeholder="you@example.com"
                      placeholderTextColor={colors.muted}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoComplete="email"
                      returnKeyType="done"
                      onSubmitEditing={handleSend}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      style={[styles.input, { color: colors.foreground, fontSize: fs(16) }]}
                    />
                  </View>
                  {error ? (
                    <Text style={[styles.errorText, { color: colors.error, fontSize: fs(12) }]}>
                      {error}
                    </Text>
                  ) : null}
                </View>

                <Pressable
                  onPress={handleSend}
                  disabled={loading}
                  style={({ pressed }) => [
                    styles.sendBtn,
                    { backgroundColor: colors.primary, opacity: loading ? 0.6 : pressed ? 0.88 : 1 },
                  ]}
                >
                  <Text style={[styles.sendBtnText, { fontSize: fs(16), color: colors.onPrimary }]}>
                    {loading ? 'Sending...' : 'Send Reset Link'}
                  </Text>
                </Pressable>
              </Animated.View>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  doodleHeader: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    zIndex: 0,
    pointerEvents: 'none',
  },
  backBtn: {
    position: 'absolute',
    top: 56, left: 20,
    zIndex: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
  },
  backText: { fontWeight: '500' },
  scroll: {
    flexGrow: 1,
    paddingTop: 110,
    paddingBottom: 40,
    gap: 20,
  },
  header: { gap: 6, marginBottom: 4 },
  title: { fontWeight: '700', letterSpacing: -0.3 },
  subtitle: {},
  formCard: {
    borderRadius: 18,
    padding: 20,
    gap: 16,
  },
  fieldLabel: { fontWeight: '600', letterSpacing: 0.8 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
  },
  input: { flex: 1, paddingVertical: 0 },
  errorText: { fontWeight: '500' },
  sendBtn: {
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  sendBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  successState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingVertical: 60,
  },
  successIcon: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  successTitle: { fontWeight: '700', letterSpacing: -0.3, textAlign: 'center' },
  successDesc: { textAlign: 'center', lineHeight: 24 },
  backToSignIn: {
    marginTop: 8,
    height: 52,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backToSignInText: {
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
