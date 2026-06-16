import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SPACING } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export default function VirtualCard({ number, holder, expiry }) {
  const { theme } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.card }]}> 
      <View style={styles.topRow}>
        <View style={[styles.chip, { backgroundColor: theme.accent }]} />
        <MaterialIcons name="wifi" size={24} color={theme.textSecondary} />
      </View>
      <Text style={[styles.number, { color: theme.textPrimary }]}>{number}</Text>
      <View style={styles.bottomRow}>
        <View>
          <Text style={[styles.label, { color: theme.textSecondary }]}>Titular</Text>
          <Text style={[styles.text, { color: theme.textPrimary }]}>{holder}</Text>
        </View>
        <View>
          <Text style={[styles.label, { color: theme.textSecondary }]}>Validade</Text>
          <Text style={[styles.text, { color: theme.textPrimary }]}>{expiry}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 28,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  chip: {
    width: 52,
    height: 38,
    borderRadius: 12,
  },
  number: {
    fontSize: 20,
    letterSpacing: 4,
    fontWeight: '700',
    marginBottom: SPACING.lg,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 12,
    textTransform: 'uppercase',
    marginBottom: SPACING.xs,
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
  },
});
