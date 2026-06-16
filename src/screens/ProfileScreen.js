import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { SPACING } from '../constants/theme';

const settings = [
  { icon: 'notifications', label: 'Notificações' },
  { icon: 'security', label: 'Segurança' },
  { icon: 'payment', label: 'Métodos de pagamento' },
  { icon: 'help-outline', label: 'Central de ajuda' },
];

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { theme, mode, toggleTheme } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}> 
      <View style={[styles.topBar, { justifyContent: 'space-between' }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios" size={18} color={theme.textPrimary} />
          <Text style={[styles.backText, { color: theme.textPrimary }]}>Voltar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={toggleTheme} style={[styles.toggleButton, { backgroundColor: theme.card, borderColor: theme.border }]}> 
          <MaterialIcons name={mode === 'dark' ? 'brightness-2' : 'wb-sunny'} size={18} color={theme.accent} />
          <Text style={[styles.toggleText, { color: theme.accent }]}>{mode === 'dark' ? 'Tema claro' : 'Tema escuro'}</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.profileCard, { backgroundColor: theme.card }]}> 
        <View style={[styles.avatar, { backgroundColor: theme.accent }]}> 
          <Text style={[styles.avatarLabel, { color: theme.textPrimary }]}>M</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={[styles.userName, { color: theme.textPrimary }]}>Mariana Oliveira</Text>
          <Text style={[styles.userEmail, { color: theme.textSecondary }]}>mariana.oliveira@lunex.com</Text>
        </View>
      </View>

      <View style={[styles.detailsCard, { backgroundColor: theme.card }]}> 
        <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Conta</Text>
        <Text style={[styles.detail, { color: theme.textSecondary }]}>Agência 3421 • Conta 0012345-6</Text>
        <Text style={[styles.detail, { color: theme.textSecondary }]}>Limite do cartão virtual: R$ 5.000,00</Text>
      </View>

      <View style={[styles.detailsCard, { backgroundColor: theme.card }]}> 
        <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Configurações</Text>
        {settings.map((item) => (
          <View key={item.label} style={[styles.settingItem, { borderBottomColor: theme.border }]}> 
            <MaterialIcons name={item.icon} size={22} color={theme.accent} />
            <Text style={[styles.settingLabel, { color: theme.textPrimary }]}>{item.label}</Text>
            <MaterialIcons name="chevron-right" size={22} color={theme.textSecondary} />
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.lg,
  },
  topBar: {
    marginTop: SPACING.sm,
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
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  toggleText: {
    marginLeft: SPACING.xs,
    fontSize: 14,
    fontWeight: '700',
  },
  profileCard: {
    borderRadius: 28,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarLabel: {
    fontSize: 28,
    fontWeight: '800',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  userEmail: {
    fontSize: 14,
  },
  detailsCard: {
    borderRadius: 28,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  detail: {
    fontSize: 14,
    marginBottom: SPACING.sm,
    lineHeight: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
  },
  settingLabel: {
    fontSize: 15,
    flex: 1,
    marginLeft: SPACING.md,
  },
});
