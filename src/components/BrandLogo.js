import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function BrandLogo({ size = 'md', style, showName = true }) {
  const { theme } = useTheme();
  const sizeStyles = size === 'sm' ? styles.small : size === 'lg' ? styles.large : styles.medium;

  return (
    <View style={[styles.container, sizeStyles, style, { backgroundColor: theme.card, borderColor: theme.border }]}> 
      <View style={[styles.mark, { backgroundColor: theme.accent }]}> 
        <Text style={[styles.markText, { color: theme.textPrimary }]}>L</Text>
      </View>
      {showName && (
        <View style={styles.titleWrapper}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>LUNEX</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Fintech</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 28,
    paddingVertical: 8,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  mark: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  markText: {
    fontSize: 24,
    fontWeight: '800',
  },
  titleWrapper: {
    flexDirection: 'column',
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 12,
  },
  small: {
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  medium: {},
  large: {
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
});
