import React from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { SPACING } from '../constants/theme';
import ActionButton from '../components/ActionButton';
import VirtualCard from '../components/VirtualCard';

const quickActions = [
  { icon: 'bolt', label: 'PIX' },
  { icon: 'send', label: 'Transferir' },
  { icon: 'receipt-long', label: 'Pagamentos' },
  { icon: 'receipt', label: 'Extrato' },
];

export default function HomeScreen() {
  const navigation = useNavigation();
  const { theme } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}> 
      <View style={styles.header}>
        <Text style={[styles.greeting, { color: theme.textPrimary }]}>Olá, Mariana</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={[styles.profileButton, { backgroundColor: theme.card }]}> 
          <MaterialIcons name="account-circle" size={32} color={theme.accent} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.balanceCard, { backgroundColor: theme.card }]}> 
          <View style={styles.balanceLabelRow}>
            <Text style={[styles.balanceLabel, { color: theme.textSecondary }]}>Saldo disponível</Text>
            <Text style={[styles.percentage, { color: theme.success }]}>+8,2%</Text>
          </View>
          <Text style={[styles.balanceValue, { color: theme.textPrimary }]}>R$ 12.980,50</Text>
          <Text style={[styles.balanceSmall, { color: theme.textSecondary }]}>Conta digital LUNEX</Text>
        </View>

        <VirtualCard number="5234 7845 6723 4401" holder="MARIA O.`s" expiry="08/28" />

        <View style={styles.actionsRow}>
          {quickActions.map((action) => (
            <ActionButton key={action.label} icon={action.icon} label={action.label} onPress={() => {}} />
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Mais serviços</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Services')}>
            <Text style={[styles.linkText, { color: theme.accentLight }]}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.infoCard, { backgroundColor: theme.card }]}> 
          <View style={[styles.infoBubble, { backgroundColor: theme.accentLight }]}> 
            <MaterialIcons name="shield" size={20} color={theme.textPrimary} />
          </View>
          <View style={styles.infoTextWrapper}>
            <Text style={[styles.infoTitle, { color: theme.textPrimary }]}>Segurança em primeiro lugar</Text>
            <Text style={[styles.infoDescription, { color: theme.textSecondary }]}>Autenticação por biometria e criptografia de dados para sua tranquilidade.</Text>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.cardLink, { backgroundColor: theme.card }]} onPress={() => navigation.navigate('About')}>
            <Text style={[styles.cardLinkTitle, { color: theme.textPrimary }]}>Sobre a empresa</Text>
            <MaterialIcons name="chevron-right" size={24} color={theme.accent} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.cardLink, { backgroundColor: theme.card }]} onPress={() => navigation.navigate('Profile')}>
            <Text style={[styles.cardLinkTitle, { color: theme.textPrimary }]}>Perfil</Text>
            <MaterialIcons name="chevron-right" size={24} color={theme.accent} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '800',
  },
  profileButton: {
    borderRadius: 16,
    padding: SPACING.sm,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  balanceCard: {
    borderRadius: 28,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  balanceLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  balanceLabel: {
    fontSize: 14,
  },
  percentage: {
    fontSize: 14,
    fontWeight: '700',
  },
  balanceValue: {
    fontSize: 36,
    fontWeight: '800',
    marginBottom: SPACING.sm,
  },
  balanceSmall: {
    fontSize: 14,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
  },
  infoCard: {
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  infoBubble: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  infoTextWrapper: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  infoDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  buttonRow: {
    marginTop: SPACING.sm,
  },
  cardLink: {
    borderRadius: 24,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  cardLinkTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
});
