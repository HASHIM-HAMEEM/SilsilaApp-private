import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { useAuthStore } from '@/lib/store';
import { useColors } from '@/hooks/use-colors';
import { useToast } from '@/components/ui/toast';

export default function SignInScreen() {
  const router = useRouter();
  const colors = useColors();
  const { signIn } = useAuthStore();
  const { showToast } = useToast();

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

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {/* Header */}
          <View style={styles.header}>
            <View style={[styles.logoWrap, { backgroundColor: colors.primaryMuted }]}>
              <Text style={[styles.logoLetter, { color: colors.primary }]}>P</Text>
            </View>
            <Text style={[styles.title, { color: colors.foreground }]}>Welcome back</Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
              Sign in to manage your appointments.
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
              <Text style={[styles.forgotText, { color: colors.primary }]}>Forgot password?</Text>
            </Pressable>

            <Button label="Sign In" onPress={handleSignIn} loading={loading} fullWidth size="lg" />
          </View>

          {/* Demo hint */}
          <View style={[styles.hint, { backgroundColor: colors.surface2, borderColor: colors.border }]}>
            <Text style={[styles.hintText, { color: colors.muted }]}>
              Demo: use <Text style={{ color: colors.foreground, fontWeight: '600' }}>admin@pureprofile.com</Text> or <Text style={{ color: colors.foreground, fontWeight: '600' }}>james@example.com</Text> with any password (6+ chars)
            </Text>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.muted }]}>Don't have an account?</Text>
            <Pressable
              onPress={() => router.push('/(auth)/sign-up' as any)}
              style={({ pressed }) => pressed && { opacity: 0.6 }}
            >
              <Text style={[styles.footerLink, { color: colors.primary }]}> Create one</Text>
            </Pressable>
          </View>

          <View style={styles.guestWrap}>
            <Pressable
              onPress={() => router.replace('/(tabs)' as any)}
              style={({ pressed }) => pressed && { opacity: 0.6 }}
            >
              <Text style={[styles.guestText, { color: colors.muted }]}>Continue as guest</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 40, paddingBottom: 32 },
  header: { alignItems: 'center', gap: 12, marginBottom: 40 },
  logoWrap: { width: 64, height: 64, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  logoLetter: { fontSize: 32, fontWeight: '800' },
  title: { fontSize: 26, fontWeight: '700', letterSpacing: -0.3 },
  subtitle: { fontSize: 15, textAlign: 'center' },
  form: { gap: 16, marginBottom: 24 },
  forgotBtn: { alignSelf: 'flex-end', marginTop: -8 },
  forgotText: { fontSize: 13, fontWeight: '500' },
  hint: { borderRadius: 10, padding: 14, borderWidth: 1, marginBottom: 24 },
  hintText: { fontSize: 13, lineHeight: 18 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  footerText: { fontSize: 14 },
  footerLink: { fontSize: 14, fontWeight: '600' },
  guestWrap: { alignItems: 'center', marginTop: 16 },
  guestText: { fontSize: 14, textDecorationLine: 'underline' },
});
