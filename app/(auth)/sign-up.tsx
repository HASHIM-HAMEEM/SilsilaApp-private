import React, { useState } from 'react';
import {
  View, Text, ScrollView, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { PageHeader } from '@/components/ui/page-header';
import { useAuthStore } from '@/lib/store';
import { useColors } from '@/hooks/use-colors';
import { useToast } from '@/components/ui/toast';
import { useResponsive } from '@/hooks/use-responsive';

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
      showToast('Account created successfully!', 'success');
      router.replace('/(tabs)' as any);
    } else {
      showToast(result.error ?? 'Sign up failed.', 'error');
    }
  };

  const formWidth = isTablet ? Math.min(contentWidth, 480) : width;

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']}>
      <PageHeader title="Create Account" showBack />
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
          <Text style={[styles.subtitle, { color: colors.muted, fontSize: fs(15), lineHeight: fs(22) }]}>
            Create your account to book and manage your Mulaqat.
          </Text>

          <View style={styles.form}>
            <TextField
              label="Full Name"
              value={fullName}
              onChangeText={setFullName}
              placeholder="Your full name"
              autoCapitalize="words"
              error={errors.fullName}
            />
            <TextField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
            />
            <TextField
              label="Phone"
              value={phone}
              onChangeText={setPhone}
              placeholder="+1 (555) 000-0000"
              keyboardType="phone-pad"
              error={errors.phone}
            />
            <TextField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="At least 6 characters"
              secureToggle
              error={errors.password}
              returnKeyType="done"
              onSubmitEditing={handleSignUp}
            />
            <Button label="Create Account" onPress={handleSignUp} loading={loading} fullWidth size="lg" />
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.muted, fontSize: fs(14) }]}>
              Already have an account?
            </Text>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => pressed && { opacity: 0.6 }}
            >
              <Text style={[styles.footerLink, { color: colors.primary, fontSize: fs(14) }]}>
                {' '}Sign in
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, paddingBottom: 40 },
  subtitle: { marginBottom: 28 },
  form: { gap: 16, marginBottom: 32 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' },
  footerText: {},
  footerLink: { fontWeight: '600' },
});
