import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, TextInputProps } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { IconSymbol } from './icon-symbol';

interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  secureToggle?: boolean;
}

export function TextField({ label, error, hint, secureToggle, secureTextEntry, style, ...props }: TextFieldProps) {
  const colors = useColors();
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
      )}
      <View style={[
        styles.inputWrap,
        { borderColor: error ? colors.error : colors.border, backgroundColor: colors.surface },
      ]}>
        <TextInput
          {...props}
          secureTextEntry={secureToggle ? !visible : secureTextEntry}
          style={[styles.input, { color: colors.foreground }, style]}
          placeholderTextColor={colors.muted}
        />
        {secureToggle && (
          <Pressable onPress={() => setVisible(v => !v)} style={styles.eyeBtn}>
            <IconSymbol
              name={visible ? 'eye.slash' : 'eye'}
              size={18}
              color={colors.muted}
            />
          </Pressable>
        )}
      </View>
      {error && <Text style={[styles.error, { color: colors.error }]}>{error}</Text>}
      {hint && !error && <Text style={[styles.hint, { color: colors.muted }]}>{hint}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  label: { fontSize: 13, fontWeight: '500', letterSpacing: 0.2 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 48,
  },
  input: { flex: 1, fontSize: 15, lineHeight: 22 },
  eyeBtn: { padding: 4 },
  error: { fontSize: 12, marginTop: 2 },
  hint: { fontSize: 12, marginTop: 2 },
});
