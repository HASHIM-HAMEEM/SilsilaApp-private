import React, { useState } from 'react';
import {
  View, Text, ScrollView, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { useAuthStore } from '@/lib/store';
import { useColors } from '@/hooks/use-colors';
import { useToast } from '@/components/ui/toast';
import { useResponsive } from '@/hooks/use-responsive';

export default function SignInScreen() {
  const router = useRouter();
  const colors = useColors();
  const { signIn } = useAuthStore();
  const { showToast } = useToast();
  const { hPad, fs, isTablet, contentWidth, width } = useResponsive();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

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
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']}>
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
          {/* Header */}
          <View style={styles.header}>
            <View style={[styles.logoWrap, { backgroundColor: colors.primaryMuted, width: fs(64), height: fs(64), borderRadius: fs(18) }]}>
              <Text style={[styles.logoLetter, { color: colors.primary, fontSize: fs(32) }]}>س</Text>
            </View>
            <Text style={[styles.title, { color: colors.foreground, fontSize: fs(26) }]}>
              Welcome back
            </Text>
            <Text style={[styles.subtitle, { color: colors.muted, fontSize: fs(15) }]}>
              Sign in to manage your Mulaqat.
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <TextField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={errors.email}
              returnKeyType="next"
            />
            <TextField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Your password"
              secureToggle
              error={errors.password}
              returnKeyType="done"
              onSubmitEditing={handleSignIn}
            />

            <Pressable
              onPress={() => router.push('/(auth)/forgot-password' as any)}
              style={({ pressed }) => [styles.forgotBtn, pressed && { opacity: 0.6 }]}
            >
              <Text style={[styles.forgotText, { color: colors.primary, fontSize: fs(13) }]}>
                Forgot password?
              </Text>
            </Pressable>

            <Button label="Sign In" onPress={handleSignIn} loading={loading} fullWidth size="lg" />
          </View>

          {/* Demo hint */}
          <View style={[styles.hint, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.hintText, { color: colors.muted, fontSize: fs(13), lineHeight: fs(20) }]}>
              Demo: use{' '}
              <Text style={{ color: colors.foreground, fontWeight: '600' }}>admin@pureprofile.com</Text>
              {' '}or{' '}
              <Text style={{ color: colors.foreground, fontWeight: '600' }}>james@example.com</Text>
              {' '}with any password (6+ chars)
            </Text>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.muted, fontSize: fs(14) }]}>
              Don't have an account?
            </Text>
            <Pressable
              onPress={() => router.push('/(auth)/sign-up' as any)}
              style={({ pressed }) => pressed && { opacity: 0.6 }}
            >
              <Text style={[styles.footerLink, { color: colors.primary, fontSize: fs(14) }]}>
                {' '}Create one
              </Text>
            </Pressable>
          </View>

          <View style={styles.guestWrap}>
            <Pressable
              onPress={() => router.replace('/(tabs)' as any)}
              style={({ pressed }) => pressed && { opacity: 0.6 }}
            >
              <Text style={[styles.guestText, { color: colors.muted, fontSize: fs(14) }]}>
                Continue as guest
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, paddingTop: 40, paddingBottom: 40 },
  header: { alignItems: 'center', gap: 12, marginBottom: 40 },
  logoWrap: { alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  logoLetter: { fontWeight: '800' },
  title: { fontWeight: '700', letterSpacing: -0.3, textAlign: 'center' },
  subtitle: { textAlign: 'center' },
  form: { gap: 16, marginBottom: 24 },
  forgotBtn: { alignSelf: 'flex-end', marginTop: -8 },
  forgotText: { fontWeight: '500' },
  hint: { borderRadius: 10, padding: 14, borderWidth: StyleSheet.hairlineWidth, marginBottom: 24 },
  hintText: {},
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' },
  footerText: {},
  footerLink: { fontWeight: '600' },
  guestWrap: { alignItems: 'center', marginTop: 16, marginBottom: 8 },
  guestText: { textDecorationLine: 'underline' },
});
