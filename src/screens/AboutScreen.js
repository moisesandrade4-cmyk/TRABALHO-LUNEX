import React from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { SPACING } from '../constants/theme';

const items = [
  { label: 'Missão', value: 'Oferecer serviços financeiros simples, seguros e inclusivos para todos.' },
  { label: 'Visão', value: 'Ser a fintech de referência em experiência digital para o futuro financeiro.' },
  { label: 'Valores', value: 'Transparência, inovação, confiança e empatia.' },
  { label: 'Diferenciais', value: 'Design moderno, taxas claras e suporte digital ágil 24/7.' },
];

export default function AboutScreen() {
  const navigation = useNavigation();
  const { theme } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}> 
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios" size={18} color={theme.textPrimary} />
          <Text style={[styles.backText, { color: theme.textPrimary }]}>Voltar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Sobre a LUNEX</Text>
        <Text style={[styles.description, { color: theme.textSecondary }]}>A LUNEX nasce para facilitar a vida financeira com tecnologia e atendimento humanizado.</Text>

        {items.map((item) => (
          <View key={item.label} style={[styles.infoBlock, { backgroundColor: theme.card }]}> 
            <Text style={[styles.infoLabel, { color: theme.accent }]}>{item.label}</Text>
            <Text style={[styles.infoValue, { color: theme.textSecondary }]}>{item.value}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 80,
  },
  backText: {
    marginLeft: SPACING.xs,
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    marginBottom: SPACING.sm,
  },
  description: {
    fontSize: 15,
    marginBottom: SPACING.lg,
    lineHeight: 22,
  },
  infoBlock: {
    borderRadius: 24,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: SPACING.xs,
  },
  infoValue: {
    fontSize: 15,
    lineHeight: 22,
  },
});
