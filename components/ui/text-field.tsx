import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, TextInputProps } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import { IconSymbol } from './icon-symbol';

interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  secureToggle?: boolean;
}

export function TextField({ label, error, hint, secureToggle, secureTextEntry, style, ...props }: TextFieldProps) {
  const colors = useColors();
  const { fs } = useResponsive();
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: colors.muted, fontSize: fs(13) }]}>{label}</Text>
      )}
      <View style={[
        styles.inputWrap,
        { borderColor: error ? colors.error : colors.border, backgroundColor: colors.surface },
      ]}>
        <TextInput
          {...props}
          secureTextEntry={secureToggle ? !visible : secureTextEntry}
          style={[styles.input, { color: colors.foreground, fontSize: fs(15) }, style]}
          placeholderTextColor={colors.muted}
        />
        {secureToggle && (
          <Pressable onPress={() => setVisible(v => !v)} style={styles.eyeBtn} hitSlop={8}>
            <IconSymbol
              name={visible ? 'eye.slash' : 'eye'}
              size={fs(18)}
              color={colors.muted}
            />
          </Pressable>
        )}
      </View>
      {error && <Text style={[styles.error, { color: colors.error, fontSize: fs(12) }]}>{error}</Text>}
      {hint && !error && <Text style={[styles.hint, { color: colors.muted, fontSize: fs(12) }]}>{hint}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  label: { fontWeight: '500', letterSpacing: 0.2 },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 50,
  },
  input: { flex: 1, lineHeight: 22 },
  eyeBtn: { padding: 6 },
  error: { marginTop: 2 },
  hint: { marginTop: 2 },
});
