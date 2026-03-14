import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay, Easing,
} from 'react-native-reanimated';
import Svg, { Path, Circle } from 'react-native-svg';
import { ScreenContainer } from '@/components/screen-container';
import { useAuthStore } from '@/lib/store';
import { useColors } from '@/hooks/use-colors';
import { useToast } from '@/components/ui/toast';
import { useResponsive } from '@/hooks/use-responsive';

// ─── Doodle header ────────────────────────────────────────────────────────────
function HeaderDoodle({ color }: { color: string }) {
  return (
    <Svg width="100%" height={70} viewBox="0 0 360 70" preserveAspectRatio="xMidYMid meet">
      <Path d="M30 45 Q55 20 55 45 Q55 70 30 65 Q55 60 52 45 Q49 30 30 45 Z"
        stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity={0.25} />
      <Path d="M315 15 L317 8 L319 15 L326 15 L321 19 L323 26 L317 22 L311 26 L313 19 L308 15 Z"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinejoin="round" opacity={0.25} />
      {[0,1,2].map(r => [0,1,2,3].map(c => (
        <Circle key={`${r}-${c}`} cx={90 + c * 14} cy={15 + r * 14} r="2"
          stroke={color} strokeWidth="1.2" fill="none" opacity={0.18} />
      )))}
      {[0,1,2].map(r => [0,1,2,3].map(c => (
        <Circle key={`r${r}-c${c}`} cx={210 + c * 14} cy={15 + r * 14} r="2"
          stroke={color} strokeWidth="1.2" fill="none" opacity={0.18} />
      )))}
      <Path d="M0 60 Q45 40 90 60 Q135 80 180 60 Q225 40 270 60 Q315 80 360 60"
        stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity={0.1} />
    </Svg>
  );
}

// ─── Custom field ─────────────────────────────────────────────────────────────
function AuthField({
  label, value, onChangeText, placeholder, secureTextEntry,
  keyboardType, autoCapitalize, error, returnKeyType,
  onSubmitEditing, inputRef,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words';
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
      <Text style={[fStyles.label, { color: colors.muted, fontSize: fs(12) }]}>
        {label.toUpperCase()}
      </Text>
      <View style={[
        fStyles.inputWrap,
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
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[fStyles.input, { color: colors.foreground, fontSize: fs(16) }]}
        />
        {secureTextEntry && (
          <Pressable
            onPress={() => setShowPassword(s => !s)}
            style={({ pressed }) => [fStyles.eyeBtn, pressed && { opacity: 0.5 }]}
          >
            <Text style={{ color: colors.muted, fontSize: fs(13) }}>
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </Pressable>
        )}
      </View>
      {error ? (
        <Text style={[fStyles.errorText, { color: colors.error, fontSize: fs(12) }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const fStyles = StyleSheet.create({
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
export default function SignUpScreen() {
  const router = useRouter();
  const colors = useColors();
  const { signUp } = useAuthStore();
  const { showToast } = useToast();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const emailRef = useRef<TextInput | null>(null);
  const phoneRef = useRef<TextInput | null>(null);
  const passwordRef = useRef<TextInput | null>(null);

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

  const validate = () => {
    const e: Record<string, string> = {};
    if (!fullName.trim()) e.fullName = 'Full name is required.';
    if (!email.trim()) e.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email address.';
    if (!phone.trim()) e.phone = 'Phone number is required.';
    if (!password) e.password = 'Password is required.';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSignUp = async () => {
    if (!validate()) return;
    setLoading(true);
    const result = await signUp({ fullName: fullName.trim(), email: email.trim(), phone: phone.trim(), password });
    setLoading(false);
    if (result.success) {
      showToast('Account created! Check your email to verify your account.', 'success');
      router.replace('/(tabs)' as any);
    } else {
      showToast(result.error ?? 'Sign up failed.', 'error');
    }
  };

  const formWidth = isTablet ? Math.min(contentWidth, 480) : width;

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']} containerClassName="bg-background">
      {/* Doodle header decoration */}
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
          {/* Heading */}
          <Animated.View style={[styles.header, formStyle]}>
            <Text style={[styles.title, { color: colors.foreground, fontSize: fs(26) }]}>
              Create Account
            </Text>
            <Text style={[styles.subtitle, { color: colors.muted, fontSize: fs(15) }]}>
              Join to book and manage your Mulaqat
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
              label="Full Name"
              value={fullName}
              onChangeText={setFullName}
              placeholder="Your full name"
              autoCapitalize="words"
              error={errors.fullName}
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
            />
            <AuthField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
              returnKeyType="next"
              onSubmitEditing={() => phoneRef.current?.focus()}
              inputRef={emailRef}
            />
            <AuthField
              label="Phone"
              value={phone}
              onChangeText={setPhone}
              placeholder="+1 (555) 000-0000"
              keyboardType="phone-pad"
              error={errors.phone}
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              inputRef={phoneRef}
            />
            <AuthField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="At least 6 characters"
              secureTextEntry
              error={errors.password}
              returnKeyType="done"
              onSubmitEditing={handleSignUp}
              inputRef={passwordRef}
            />

            <Pressable
              onPress={handleSignUp}
              disabled={loading}
              style={({ pressed }) => [
                styles.createBtn,
                { backgroundColor: colors.primary, opacity: loading ? 0.7 : pressed ? 0.88 : 1 },
              ]}
            >
              <Text style={[styles.createBtnText, { fontSize: fs(16), color: colors.onPrimary }]}>
                {loading ? 'Creating account…' : 'Create Account'}
              </Text>
            </Pressable>
          </Animated.View>

          {/* Footer */}
          <Animated.View style={[styles.footer, formStyle]}>
            <Text style={[styles.footerText, { color: colors.muted, fontSize: fs(14) }]}>
              Already have an account?
            </Text>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => pressed && { opacity: 0.5 }}
            >
              <Text style={[styles.footerLink, { color: colors.primary, fontSize: fs(14) }]}>
                {' '}Sign in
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
  backBtn: {
    position: 'absolute',
    top: 56,
    left: 20,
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
  header: {
    gap: 6,
    marginBottom: 4,
  },
  title: {
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  subtitle: {},
  formCard: {
    borderRadius: 18,
    padding: 20,
    gap: 16,
  },
  createBtn: {
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  createBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  footerText: {},
  footerLink: { fontWeight: '600' },
});
