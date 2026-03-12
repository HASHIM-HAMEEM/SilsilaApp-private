import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { PageHeader } from '@/components/ui/page-header';
import { useColors } from '@/hooks/use-colors';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ForgotPasswordScreen() {
  const colors = useColors();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSend = () => {
    if (!email.trim()) { setError('Email is required.'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Enter a valid email address.'); return; }
    setError('');
    setSent(true);
  };

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']}>
      <PageHeader title="Reset Password" showBack />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {sent ? (
            <View style={styles.successState}>
              <View style={[styles.iconWrap, { backgroundColor: colors.primaryMuted }]}>
                <IconSymbol name="checkmark.circle.fill" size={40} color={colors.primary} />
              </View>
              <Text style={[styles.successTitle, { color: colors.foreground }]}>Check your inbox</Text>
              <Text style={[styles.successDesc, { color: colors.muted }]}>
                If an account exists for {email}, you'll receive a password reset link shortly.
              </Text>
            </View>
          ) : (
            <>
              <Text style={[styles.desc, { color: colors.muted }]}>
                Enter your email address and we'll send you a link to reset your password.
              </Text>
              <View style={styles.form}>
                <TextField
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="you@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  error={error}
                  returnKeyType="done"
                  onSubmitEditing={handleSend}
                />
                <Button label="Send Reset Link" onPress={handleSend} fullWidth size="lg" />
              </View>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, paddingHorizontal: 24, paddingBottom: 32 },
  desc: { fontSize: 15, lineHeight: 22, marginBottom: 28 },
  form: { gap: 16 },
  successState: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, paddingVertical: 60 },
  iconWrap: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  successTitle: { fontSize: 22, fontWeight: '700' },
  successDesc: { fontSize: 15, textAlign: 'center', lineHeight: 22 },
});
