/**
 * PermissionRequest Component
 * Screen shown when Health Connect permissions are needed
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Linking,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  FONT_SIZES,
  SHADOWS,
} from '../constants/theme';

interface PermissionRequestProps {
  isAvailable: boolean;
  isLoading: boolean;
  error: string | null;
  onRequestPermissions: () => void;
  onOpenSettings: () => void;
}

export const PermissionRequest: React.FC<PermissionRequestProps> = ({
  isAvailable,
  isLoading,
  error,
  onRequestPermissions,
  onOpenSettings,
}) => {
  const openPlayStore = async () => {
    const url = 'https://play.google.com/store/apps/details?id=com.google.android.apps.healthdata';
    try {
      await Linking.openURL(url);
    } catch (e) {
      console.error('Could not open Play Store:', e);
    }
  };

  if (Platform.OS !== 'android') {
    return (
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons
            name="apple"
            size={64}
            color={COLORS.text.tertiary}
          />
        </View>
        <Text style={styles.title}>Plataforma Não Suportada</Text>
        <Text style={styles.description}>
          O Health Connect está disponível apenas em dispositivos Android.
          {'\n\n'}
          Para iOS, utilize o Apple HealthKit.
        </Text>
      </View>
    );
  }

  if (!isAvailable) {
    return (
      <View style={styles.container}>
        <View style={[styles.iconContainer, styles.iconWarning]}>
          <MaterialCommunityIcons
            name="alert-circle-outline"
            size={64}
            color={COLORS.status.warning}
          />
        </View>
        <Text style={styles.title}>Health Connect Indisponível</Text>
        <Text style={styles.description}>
          O Health Connect não está instalado ou disponível no seu dispositivo.
          {'\n\n'}
          Por favor, instale o Health Connect através da Google Play Store.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={openPlayStore}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name="google-play"
            size={24}
            color={COLORS.text.inverse}
          />
          <Text style={styles.primaryButtonText}>Instalar Health Connect</Text>
        </TouchableOpacity>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Main Icon */}
      <View style={styles.iconContainer}>
        <MaterialCommunityIcons
          name="heart-pulse"
          size={64}
          color={COLORS.accent.heart}
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>Conectar ao Health Connect</Text>

      {/* Description */}
      <Text style={styles.description}>
        Para mostrar os seus dados de saúde, precisamos de acesso ao Health Connect.
        {'\n\n'}
        A app irá ler dados como passos, frequência cardíaca, sono, peso e muito mais.
      </Text>

      {/* Permission Features */}
      <View style={styles.featuresContainer}>
        <FeatureItem
          icon="walk"
          color={COLORS.accent.steps}
          text="Passos e Distância"
        />
        <FeatureItem
          icon="heart-pulse"
          color={COLORS.accent.heart}
          text="Frequência Cardíaca"
        />
        <FeatureItem
          icon="sleep"
          color={COLORS.accent.sleep}
          text="Dados de Sono"
        />
        <FeatureItem
          icon="scale-bathroom"
          color={COLORS.accent.weight}
          text="Peso e Corpo"
        />
        <FeatureItem
          icon="fire"
          color={COLORS.accent.calories}
          text="Calorias Queimadas"
        />
        <FeatureItem
          icon="water"
          color={COLORS.accent.water}
          text="Hidratação"
        />
      </View>

      {/* Primary Button */}
      <TouchableOpacity
        style={[styles.primaryButton, isLoading && styles.buttonDisabled]}
        onPress={onRequestPermissions}
        disabled={isLoading}
        activeOpacity={0.8}
      >
        {isLoading ? (
          <Text style={styles.primaryButtonText}>A verificar...</Text>
        ) : (
          <>
            <MaterialCommunityIcons
              name="shield-check"
              size={24}
              color={COLORS.text.inverse}
            />
            <Text style={styles.primaryButtonText}>Autorizar Acesso</Text>
          </>
        )}
      </TouchableOpacity>

      {/* Secondary Button */}
      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={onOpenSettings}
        activeOpacity={0.7}
      >
        <MaterialCommunityIcons
          name="cog"
          size={20}
          color={COLORS.text.secondary}
        />
        <Text style={styles.secondaryButtonText}>Abrir Definições</Text>
      </TouchableOpacity>

      {/* Error Message */}
      {error && (
        <View style={styles.errorContainer}>
          <MaterialCommunityIcons
            name="alert-circle"
            size={16}
            color={COLORS.status.error}
          />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Privacy Notice */}
      <Text style={styles.privacyText}>
        Os seus dados permanecem seguros no seu dispositivo.{'\n'}
        Não partilhamos informações com terceiros.
      </Text>
    </View>
  );
};

// Feature Item Component
const FeatureItem: React.FC<{
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
  text: string;
}> = ({ icon, color, text }) => (
  <View style={styles.featureItem}>
    <View style={[styles.featureIcon, { backgroundColor: `${color}20` }]}>
      <MaterialCommunityIcons name={icon} size={20} color={color} />
    </View>
    <Text style={styles.featureText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: `${COLORS.accent.heart}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  iconWarning: {
    backgroundColor: `${COLORS.status.warning}15`,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.text.primary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  description: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: SPACING.lg,
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background.secondary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    gap: SPACING.sm,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.primary,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.accent.heart,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    gap: SPACING.sm,
    width: '100%',
    ...SHADOWS.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  primaryButtonText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text.primary,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  secondaryButtonText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text.secondary,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${COLORS.status.error}15`,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    marginTop: SPACING.md,
    gap: SPACING.sm,
  },
  errorText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.status.error,
    flex: 1,
  },
  privacyText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text.tertiary,
    textAlign: 'center',
    marginTop: SPACING.xl,
    lineHeight: 18,
  },
});

export default PermissionRequest;


