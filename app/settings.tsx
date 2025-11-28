/**
 * Settings Screen
 * App settings and Health Connect configuration
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  FONT_SIZES,
} from '../src/constants/theme';
import { openSettings, openDataManagement } from '../src/services/healthConnectService';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

interface SettingItemProps {
  icon: IconName;
  iconColor: string;
  title: string;
  subtitle?: string;
  onPress: () => void;
  showChevron?: boolean;
}

const SettingItem: React.FC<SettingItemProps> = ({
  icon,
  iconColor,
  title,
  subtitle,
  onPress,
  showChevron = true,
}) => (
  <TouchableOpacity
    style={styles.settingItem}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={[styles.settingIcon, { backgroundColor: `${iconColor}20` }]}>
      <MaterialCommunityIcons name={icon} size={22} color={iconColor} />
    </View>
    <View style={styles.settingContent}>
      <Text style={styles.settingTitle}>{title}</Text>
      {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
    </View>
    {showChevron && (
      <MaterialCommunityIcons
        name="chevron-right"
        size={24}
        color={COLORS.text.tertiary}
      />
    )}
  </TouchableOpacity>
);

const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <Text style={styles.sectionHeader}>{title}</Text>
);

export default function SettingsScreen() {
  const handleOpenHealthConnect = async () => {
    await openSettings();
  };

  const handleOpenDataManagement = async () => {
    await openDataManagement();
  };

  const handleOpenPrivacyPolicy = () => {
    // Replace with your privacy policy URL
    Linking.openURL('https://policies.google.com/privacy');
  };

  const handleContactSupport = () => {
    Linking.openURL('mailto:support@example.com?subject=Health Connect App Support');
  };

  const handleAbout = () => {
    Alert.alert(
      'Health Connect Expo',
      'Versão 1.0.0\n\nUma aplicação para monitorizar os seus dados de saúde através do Health Connect.\n\nDesenvolvido com ❤️ usando React Native e Expo.',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons
            name="close"
            size={24}
            color={COLORS.text.primary}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Definições</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Health Connect Section */}
        <SectionHeader title="Health Connect" />
        <View style={styles.section}>
          <SettingItem
            icon="heart-pulse"
            iconColor={COLORS.accent.heart}
            title="Gerir Permissões"
            subtitle="Controlar acesso aos dados de saúde"
            onPress={handleOpenHealthConnect}
          />
          <SettingItem
            icon="database"
            iconColor={COLORS.accent.steps}
            title="Gerir Dados"
            subtitle="Ver e eliminar dados guardados"
            onPress={handleOpenDataManagement}
          />
        </View>

        {/* App Section */}
        <SectionHeader title="Aplicação" />
        <View style={styles.section}>
          <SettingItem
            icon="bell-outline"
            iconColor={COLORS.accent.calories}
            title="Notificações"
            subtitle="Gerir alertas e lembretes"
            onPress={() => Alert.alert('Em breve', 'Esta funcionalidade estará disponível em breve.')}
          />
          <SettingItem
            icon="target"
            iconColor={COLORS.accent.weight}
            title="Metas de Saúde"
            subtitle="Definir objetivos diários"
            onPress={() => Alert.alert('Em breve', 'Esta funcionalidade estará disponível em breve.')}
          />
        </View>

        {/* Support Section */}
        <SectionHeader title="Suporte" />
        <View style={styles.section}>
          <SettingItem
            icon="help-circle-outline"
            iconColor={COLORS.accent.water}
            title="Ajuda & FAQ"
            subtitle="Perguntas frequentes"
            onPress={() => Alert.alert('Ajuda', 'Visite a nossa página de suporte para mais informações.')}
          />
          <SettingItem
            icon="email-outline"
            iconColor={COLORS.accent.sleep}
            title="Contactar Suporte"
            subtitle="Enviar feedback ou reportar problemas"
            onPress={handleContactSupport}
          />
          <SettingItem
            icon="shield-check-outline"
            iconColor={COLORS.accent.exercise}
            title="Política de Privacidade"
            subtitle="Como protegemos os seus dados"
            onPress={handleOpenPrivacyPolicy}
          />
        </View>

        {/* About Section */}
        <SectionHeader title="Sobre" />
        <View style={styles.section}>
          <SettingItem
            icon="information-outline"
            iconColor={COLORS.text.secondary}
            title="Sobre a App"
            subtitle="Versão 1.0.0"
            onPress={handleAbout}
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Health Connect Expo
          </Text>
          <Text style={styles.footerVersion}>
            Feito com ❤️ usando React Native + Expo
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.primary,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },
  sectionHeader: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text.tertiary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  section: {
    backgroundColor: COLORS.background.secondary,
    marginHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.primary,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: '500',
    color: COLORS.text.primary,
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  footerText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.tertiary,
    marginBottom: SPACING.xs,
  },
  footerVersion: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.tertiary,
  },
});


