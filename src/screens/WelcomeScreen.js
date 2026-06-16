import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { SPACING } from '../constants/theme';
import PrimaryButton from '../components/PrimaryButton';

export default function WelcomeScreen() {
  const navigation = useNavigation();
  const { theme } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}> 
      <View style={styles.brandBar}>
        <View style={[styles.logoCircle, { backgroundColor: theme.accent }]} />
        <Text style={[styles.brandName, { color: theme.textPrimary }]}>LUNEX</Text>
      </View>

      <View style={styles.heroContainer}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>SEU FUTURO FINANCEIRO COMEÇA AQUI</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Conta digital, pagamentos rápidos e gestão financeira em um app moderno e seguro.</Text>
      </View>

      <View style={[styles.card, { backgroundColor: theme.card }]}> 
        <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>Transparente, simples e sempre disponível.</Text>
        <Text style={[styles.cardDescription, { color: theme.textSecondary }]}>Acompanhe seu saldo, envie PIX e descubra serviços pensados para você.</Text>
      </View>

      <PrimaryButton label="Acessar aplicativo" onPress={() => navigation.replace('Main')} style={styles.button} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'space-between',
  },
  brandBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  logoCircle: {
    width: 48,
    height: 48,
    borderRadius: 18,
  },
  brandName: {
    marginLeft: SPACING.sm,
    fontSize: 22,
    fontWeight: '800',
  },
  heroContainer: {
    marginTop: SPACING.xl,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 16,
    marginTop: SPACING.md,
    lineHeight: 24,
  },
  card: {
    borderRadius: 28,
    padding: SPACING.lg,
    marginVertical: SPACING.xl,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    marginBottom: SPACING.lg,
  },
});
