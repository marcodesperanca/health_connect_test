/**
 * MetricCard Component
 * Displays a single health metric with icon, value, and optional progress
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES, SHADOWS } from '../constants/theme';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: IconName;
  iconColor: string;
  progress?: number; // 0-100
  onPress?: () => void;
  style?: ViewStyle;
  size?: 'small' | 'medium' | 'large';
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  iconColor,
  progress,
  onPress,
  style,
  size = 'medium',
}) => {
  const sizeStyles = {
    small: {
      container: styles.containerSmall,
      title: styles.titleSmall,
      value: styles.valueSmall,
    },
    medium: {
      container: styles.containerMedium,
      title: styles.titleMedium,
      value: styles.valueMedium,
    },
    large: {
      container: styles.containerLarge,
      title: styles.titleLarge,
      value: styles.valueLarge,
    },
  };

  const currentSize = sizeStyles[size];

  const content = (
    <View style={[styles.container, currentSize.container, style]}>
      {/* Icon */}
      <View style={[styles.iconContainer, { backgroundColor: `${iconColor}20` }]}>
        <MaterialCommunityIcons
          name={icon}
          size={size === 'large' ? 32 : size === 'small' ? 20 : 24}
          color={iconColor}
        />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={[styles.title, currentSize.title]}>{title}</Text>
        <Text style={[styles.value, currentSize.value, { color: iconColor }]}>
          {value}
        </Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>

      {/* Progress Bar */}
      {progress !== undefined && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.min(100, progress)}%`,
                  backgroundColor: iconColor,
                },
              ]}
            />
          </View>
          <Text style={styles.progressText}>{Math.round(progress)}%</Text>
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        style={styles.touchable}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  touchable: {
    flex: 1,
  },
  container: {
    backgroundColor: COLORS.background.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border.primary,
    ...SHADOWS.sm,
  },
  containerSmall: {
    padding: SPACING.sm,
  },
  containerMedium: {
    padding: SPACING.md,
  },
  containerLarge: {
    padding: SPACING.lg,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  content: {
    flex: 1,
  },
  title: {
    color: COLORS.text.secondary,
    marginBottom: SPACING.xs,
  },
  titleSmall: {
    fontSize: FONT_SIZES.xs,
  },
  titleMedium: {
    fontSize: FONT_SIZES.sm,
  },
  titleLarge: {
    fontSize: FONT_SIZES.md,
  },
  value: {
    fontWeight: '700',
  },
  valueSmall: {
    fontSize: FONT_SIZES.lg,
  },
  valueMedium: {
    fontSize: FONT_SIZES.xl,
  },
  valueLarge: {
    fontSize: FONT_SIZES.xxl,
  },
  subtitle: {
    color: COLORS.text.tertiary,
    fontSize: FONT_SIZES.xs,
    marginTop: SPACING.xs,
  },
  progressContainer: {
    marginTop: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  progressBackground: {
    flex: 1,
    height: 6,
    backgroundColor: COLORS.background.tertiary,
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: BORDER_RADIUS.full,
  },
  progressText: {
    color: COLORS.text.tertiary,
    fontSize: FONT_SIZES.xs,
    minWidth: 36,
    textAlign: 'right',
  },
});

export default MetricCard;


