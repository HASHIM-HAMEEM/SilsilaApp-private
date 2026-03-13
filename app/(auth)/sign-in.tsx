import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay,
  Easing,
} from 'react-native-reanimated';
import Svg, { Path, Circle, Line } from 'react-native-svg';
import { ScreenContainer } from '@/components/screen-container';
import { useAuthStore } from '@/lib/store';
import { signInWithGoogleCredential } from '@/lib/firebase-auth';
import { useColors } from '@/hooks/use-colors';
import { useToast } from '@/components/ui/toast';
import { useResponsive } from '@/hooks/use-responsive';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';

WebBrowser.maybeCompleteAuthSession();

// ─── Doodle header illustration ───────────────────────────────────────────────
function HeaderDoodle({ color }: { color: string }) {
  return (
    <Svg width="100%" height={90} viewBox="0 0 360 90" preserveAspectRatio="xMidYMid meet">
      {/* Crescent */}
      <Path d="M40 55 Q55 30 55 55 Q55 80 40 75 Q55 70 52 55 Q49 40 40 55 Z"
        stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity={0.3} />
      {/* Star */}
      <Path d="M320 25 L322 18 L324 25 L331 25 L326 29 L328 36 L322 32 L316 36 L318 29 L313 25 Z"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" opacity={0.3} />
      {/* Geometric hexagon */}
      <Path d="M180 8 L196 17 L196 35 L180 44 L164 35 L164 17 Z"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" opacity={0.2} />
      <Path d="M180 16 L190 22 L190 34 L180 40 L170 34 L170 22 Z"
        stroke={color} strokeWidth="1" fill="none" strokeLinejoin="round" opacity={0.15} />
      {/* Dots pattern left */}
      {[0,1,2].map(r => [0,1,2].map(c => (
        <Circle key={`${r}-${c}`} cx={80 + c * 12} cy={20 + r * 12} r="2"
          stroke={color} strokeWidth="1.2" fill="none" opacity={0.2} />
      )))}
      {/* Dots pattern right */}
      {[0,1,2].map(r => [0,1,2].map(c => (
        <Circle key={`r${r}-c${c}`} cx={248 + c * 12} cy={20 + r * 12} r="2"
          stroke={color} strokeWidth="1.2" fill="none" opacity={0.2} />
      )))}
      {/* Wave bottom */}
      <Path d="M0 75 Q45 55 90 75 Q135 95 180 75 Q225 55 270 75 Q315 95 360 75"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity={0.12} />
    </Svg>
  );
}

// ─── Custom text field with theme support ─────────────────────────────────────
function AuthField({
  label, value, onChangeText, placeholder, secureTextEntry,
  keyboardType, autoCapitalize, autoComplete, error, returnKeyType,
  onSubmitEditing, inputRef,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences';
  autoComplete?: 'email' | 'password' | 'off';
  error?: string;
  returnKeyType?: 'next' | 'done';
  onSubmitEditing?: () => void;
  inputRef?: React.RefObject<TextInput | null>;
}) {
  const colors = useColors();
  const { fs } = useResponsive();
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const borderColor = error ? colors.error : focused ? colors.primary : colors.border;

  return (
    <View style={{ gap: 6 }}>
      <Text style={[authFieldStyles.label, { color: colors.muted, fontSize: fs(12) }]}>
        {label.toUpperCase()}
      </Text>
      <View style={[
        authFieldStyles.inputWrap,
        {
          borderColor,
          backgroundColor: colors.surface,
          borderWidth: focused ? 1.5 : StyleSheet.hairlineWidth,
        },
      ]}>
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          secureTextEntry={secureTextEntry && !showPassword}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize ?? 'sentences'}
          autoComplete={autoComplete}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[
            authFieldStyles.input,
            {
              color: colors.foreground,
              fontSize: fs(16),
              flex: 1,
            },
          ]}
        />
        {secureTextEntry && (
          <Pressable
            onPress={() => setShowPassword(s => !s)}
            style={({ pressed }) => [authFieldStyles.eyeBtn, pressed && { opacity: 0.5 }]}
          >
            <Text style={{ color: colors.muted, fontSize: fs(13) }}>
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </Pressable>
        )}
      </View>
      {error ? (
        <Text style={[authFieldStyles.errorText, { color: colors.error, fontSize: fs(12) }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const authFieldStyles = StyleSheet.create({
  label: { fontWeight: '600', letterSpacing: 0.8 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
  },
  input: { flex: 1, paddingVertical: 0 },
  eyeBtn: { paddingLeft: 12, paddingVertical: 8 },
  errorText: { fontWeight: '500' },
});

// ─── Main Screen ─────────────────────────────────────────────────────────────
export default function SignInScreen() {
  const router = useRouter();
  const colors = useColors();
  const { signIn } = useAuthStore();
  const { showToast } = useToast();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const [, googleResponse, promptGoogleAsync] = Google.useAuthRequest({
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  });

  useEffect(() => {
    if (googleResponse?.type === 'success') {
      const idToken = googleResponse.authentication?.idToken;
      if (idToken) handleGoogleToken(idToken);
    }
  }, [googleResponse]);

  const handleGoogleToken = async (idToken: string) => {
    setGoogleLoading(true);
    const result = await signInWithGoogleCredential(idToken);
    setGoogleLoading(false);
    if (result.success) {
      showToast('Welcome!', 'success');
      router.replace('/(tabs)' as any);
    } else {
      showToast(result.error ?? 'Google sign-in failed.', 'error');
    }
  };

  const passwordRef = useRef<TextInput | null>(null);

  // Entry animations
  const logoScale = useSharedValue(0.7);
  const logoOpacity = useSharedValue(0);
  const formOpacity = useSharedValue(0);
  const formY = useSharedValue(24);

  useEffect(() => {
    logoScale.value = withTiming(1, { duration: 500, easing: Easing.out(Easing.back(1.4)) });
    logoOpacity.value = withTiming(1, { duration: 400 });
    formOpacity.value = withDelay(200, withTiming(1, { duration: 500 }));
    formY.value = withDelay(200, withTiming(0, { duration: 500, easing: Easing.out(Easing.cubic) }));
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));
  const formStyle = useAnimatedStyle(() => ({
    opacity: formOpacity.value,
    transform: [{ translateY: formY.value }],
  }));

  const validate = () => {
    const e: typeof errors = {};
    if (!email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email address.';
    if (!password) e.password = 'Password is required.';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSignIn = async () => {
    if (!validate()) return;
    setLoading(true);
    const result = await signIn(email.trim(), password);
    setLoading(false);
    if (result.success) {
      showToast('Welcome back!', 'success');
      router.replace('/(tabs)' as any);
    } else {
      showToast(result.error ?? 'Sign in failed.', 'error');
    }
  };

  const formWidth = isTablet ? Math.min(contentWidth, 480) : width;

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']} containerClassName="bg-background">
      {/* Doodle header decoration */}
      <View style={styles.doodleHeader} pointerEvents="none">
        <HeaderDoodle color={colors.primary} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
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
          {/* Logo + heading */}
          <Animated.View style={[styles.header, logoStyle]}>
            <View style={[styles.logoWrap, { backgroundColor: colors.primaryMuted }]}>
              <Text style={[styles.logoArabic, { color: colors.primary, fontSize: fs(34) }]}>
                س
              </Text>
            </View>
            <Text style={[styles.appName, { color: colors.primary, fontSize: fs(13) }]}>
              SILSILA
            </Text>
            <Text style={[styles.title, { color: colors.foreground, fontSize: fs(26) }]}>
              Welcome back
            </Text>
            <Text style={[styles.subtitle, { color: colors.muted, fontSize: fs(15) }]}>
              Sign in to your account
            </Text>
          </Animated.View>

          {/* Form card */}
          <Animated.View style={[
            styles.formCard,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderWidth: StyleSheet.hairlineWidth,
            },
            formStyle,
          ]}>
            <AuthField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={errors.email}
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />
            <AuthField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Your password"
              secureTextEntry
              autoComplete="password"
              error={errors.password}
              returnKeyType="done"
              onSubmitEditing={handleSignIn}
              inputRef={passwordRef}
            />

            {/* Forgot password */}
            <Pressable
              onPress={() => router.push('/(auth)/forgot-password' as any)}
              style={({ pressed }) => [styles.forgotBtn, pressed && { opacity: 0.5 }]}
            >
              <Text style={[styles.forgotText, { color: colors.primary, fontSize: fs(13) }]}>
                Forgot password?
              </Text>
            </Pressable>

            {/* Sign In button */}
            <Pressable
              onPress={handleSignIn}
              disabled={loading}
              style={({ pressed }) => [
                styles.signInBtn,
                { backgroundColor: colors.primary, opacity: loading ? 0.7 : pressed ? 0.88 : 1 },
              ]}
            >
              <Text style={[styles.signInBtnText, { fontSize: fs(16), color: colors.onPrimary }]}>
                {loading ? 'Signing in…' : 'Sign In'}
              </Text>
            </Pressable>

            {/* Divider */}
            <View style={styles.dividerRow}>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
              <Text style={[styles.dividerText, { color: colors.muted, fontSize: fs(12) }]}>or</Text>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            </View>

            {/* Google Sign-In button */}
            <Pressable
              onPress={() => promptGoogleAsync()}
              disabled={googleLoading}
              style={({ pressed }) => [
                styles.googleBtn,
                { borderColor: colors.border, backgroundColor: colors.surface, opacity: googleLoading ? 0.7 : pressed ? 0.85 : 1 },
              ]}
            >
              <Svg width={20} height={20} viewBox="0 0 24 24">
                <Path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <Path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <Path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <Path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </Svg>
              <Text style={[styles.googleBtnText, { color: colors.foreground, fontSize: fs(15) }]}>
                {googleLoading ? 'Signing in…' : 'Continue with Google'}
              </Text>
            </Pressable>
          </Animated.View>

          {/* Firebase auth note */}
          <Animated.View style={formStyle}>
            <View style={[styles.hint, { backgroundColor: colors.primaryMuted, borderColor: colors.border }]}>
              <Text style={[styles.hintLabel, { color: colors.primary, fontSize: fs(11) }]}>
                FIREBASE AUTH ACTIVE
              </Text>
              <Text style={[styles.hintText, { color: colors.muted, fontSize: fs(13) }]}>
                Register a new account or sign in with Google. Admin role is auto-assigned to{' '}
                <Text style={{ color: colors.foreground, fontWeight: '600' }}>admin@silsila.app</Text>.
              </Text>
            </View>
          </Animated.View>

          {/* Footer links */}
          <Animated.View style={[styles.footer, formStyle]}>
            <View style={styles.footerRow}>
              <Text style={[styles.footerText, { color: colors.muted, fontSize: fs(14) }]}>
                Don't have an account?
              </Text>
              <Pressable
                onPress={() => router.push('/(auth)/sign-up' as any)}
                style={({ pressed }) => pressed && { opacity: 0.5 }}
              >
                <Text style={[styles.footerLink, { color: colors.primary, fontSize: fs(14) }]}>
                  {' '}Create one
                </Text>
              </Pressable>
            </View>
            <Pressable
              onPress={() => router.replace('/(tabs)' as any)}
              style={({ pressed }) => [styles.guestBtn, pressed && { opacity: 0.5 }]}
            >
              <Text style={[styles.guestText, { color: colors.muted, fontSize: fs(13) }]}>
                Continue as guest
              </Text>
            </Pressable>
          </Animated.View>

        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  doodleHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 0,
    pointerEvents: 'none',
  },
  scroll: {
    flexGrow: 1,
    paddingTop: 80,
    paddingBottom: 40,
    gap: 20,
  },
  header: {
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  logoWrap: {
    width: 72,
    height: 72,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  logoArabic: {
    fontWeight: '800',
  },
  appName: {
    fontWeight: '700',
    letterSpacing: 3,
  },
  title: {
    fontWeight: '700',
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  formCard: {
    borderRadius: 18,
    padding: 20,
    gap: 16,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginTop: -4,
    paddingVertical: 4,
  },
  forgotText: {
    fontWeight: '500',
  },
  signInBtn: {
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  signInBtnText: {
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
  dividerText: {
    fontWeight: '500',
  },
  googleBtn: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  googleBtnText: {
    fontWeight: '600',
  },
  hint: {
    borderRadius: 12,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 4,
  },
  hintLabel: {
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 4,
  },
  hintText: {},
  footer: {
    gap: 12,
    alignItems: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  footerText: {},
  footerLink: { fontWeight: '600' },
  guestBtn: { paddingVertical: 4 },
  guestText: { textDecorationLine: 'underline' },
});
