/**
 * Header Component
 * App header with greeting and refresh button
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  BORDER_RADIUS,
} from '../constants/theme';
import { getGreeting, formatDate } from '../utils/formatters';

interface HeaderProps {
  onRefresh?: () => void;
  onSettings?: () => void;
  isLoading?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onRefresh,
  onSettings,
  isLoading = false,
}) => {
  const today = new Date();

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        {/* App Icon */}
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons
            name="heart-pulse"
            size={28}
            color={COLORS.accent.heart}
          />
        </View>

        {/* Greeting & Date */}
        <View style={styles.textContainer}>
          <Text style={styles.greeting}>{getGreeting()}</Text>
          <Text style={styles.date}>{formatDate(today)}</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        {onRefresh && (
          <TouchableOpacity
            style={[styles.actionButton, isLoading && styles.actionButtonLoading]}
            onPress={onRefresh}
            disabled={isLoading}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name="refresh"
              size={22}
              color={isLoading ? COLORS.text.tertiary : COLORS.text.secondary}
            />
          </TouchableOpacity>
        )}

        {onSettings && (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={onSettings}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons
              name="cog-outline"
              size={22}
              color={COLORS.text.secondary}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border.primary,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: `${COLORS.accent.heart}15`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    gap: 2,
  },
  greeting: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  date: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonLoading: {
    opacity: 0.5,
  },
});

export default Header;


