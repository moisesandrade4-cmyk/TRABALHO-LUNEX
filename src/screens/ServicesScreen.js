import React from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { SPACING } from '../constants/theme';
import ServiceCard from '../components/ServiceCard';

const services = [
  { icon: 'account-balance-wallet', title: 'Conta Digital', description: 'Gerencie gastos, controle pagamentos e acompanhe suas finanças.' },
  { icon: 'bolt', title: 'PIX', description: 'Envie e receba dinheiro instantaneamente sem tarifas escondidas.' },
  { icon: 'credit-card', title: 'Cartão Virtual', description: 'Use um cartão seguro para compras online com limites controlados.' },
  { icon: 'trending-up', title: 'Investimentos', description: 'Acesse opções de investimento simples com rentabilidade transparente.' },
  { icon: 'attach-money', title: 'Empréstimos', description: 'Crédito rápido para seus planos com taxas justas e parceiras flexíveis.' },
  { icon: 'card-giftcard', title: 'Cashback', description: 'Receba parte das compras de volta e aproveite recompensas automáticas.' },
];

export default function ServicesScreen() {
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
        <Text style={[styles.title, { color: theme.textPrimary }]}>Serviços disponíveis</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>Descubra os recursos que tornam a LUNEX rápida, segura e simples de usar.</Text>

        {services.map((service) => (
          <ServiceCard
            key={service.title}
            icon={service.icon}
            title={service.title}
            description={service.description}
          />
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
    fontSize: 28,
    fontWeight: '800',
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: SPACING.lg,
    lineHeight: 22,
  },
});
