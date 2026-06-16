import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export default function PrimaryButton({ label, onPress, style }) {
  const { theme } = useTheme();

  return (
    <TouchableOpacity style={[styles.button, { backgroundColor: theme.accent }, style]} onPress={onPress} activeOpacity={0.8}>
      <Text style={[styles.label, { color: theme.textPrimary }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
  },
});
