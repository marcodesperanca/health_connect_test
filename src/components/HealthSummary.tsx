/**
 * HealthSummary Component
 * Main dashboard showing health metrics overview
 */

import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { MetricCard } from './MetricCard';
import type { HealthDataSummary } from '../types/healthConnect';
import { COLORS, SPACING } from '../constants/theme';
import {
  formatNumber,
  formatDistance,
  formatCalories,
  formatHeartRate,
  formatWeight,
  formatSleepDuration,
  formatWaterIntake,
  calculatePercentage,
} from '../utils/formatters';

interface HealthSummaryProps {
  summary: HealthDataSummary;
  targets?: {
    steps: number;
    calories: number;
    sleepHours: number;
    waterLiters: number;
  };
}

const DEFAULT_TARGETS = {
  steps: 10000,
  calories: 500,
  sleepHours: 8,
  waterLiters: 2,
};

export const HealthSummary: React.FC<HealthSummaryProps> = ({
  summary,
  targets = DEFAULT_TARGETS,
}) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Primary Metrics - Steps & Calories */}
      <View style={styles.row}>
        <MetricCard
          title="Passos"
          value={formatNumber(summary.steps)}
          icon="walk"
          iconColor={COLORS.accent.steps}
          progress={calculatePercentage(summary.steps, targets.steps)}
          subtitle={`Meta: ${formatNumber(targets.steps)}`}
          size="large"
          style={styles.card}
        />
      </View>

      <View style={styles.row}>
        <MetricCard
          title="Distância"
          value={formatDistance(summary.distance)}
          icon="map-marker-distance"
          iconColor={COLORS.accent.steps}
          style={styles.halfCard}
        />
        <MetricCard
          title="Calorias Ativas"
          value={formatCalories(summary.activeCalories)}
          icon="fire"
          iconColor={COLORS.accent.calories}
          progress={calculatePercentage(summary.activeCalories, targets.calories)}
          style={styles.halfCard}
        />
      </View>

      {/* Heart Rate Section */}
      <View style={styles.row}>
        <MetricCard
          title="Freq. Cardíaca"
          value={summary.avgHeartRate > 0 ? formatHeartRate(summary.avgHeartRate) : '--'}
          subtitle={
            summary.avgHeartRate > 0
              ? `${summary.minHeartRate} - ${summary.maxHeartRate} bpm`
              : 'Sem dados'
          }
          icon="heart-pulse"
          iconColor={COLORS.accent.heart}
          size="large"
          style={styles.card}
        />
      </View>

      <View style={styles.row}>
        <MetricCard
          title="FC em Repouso"
          value={summary.restingHeartRate > 0 ? formatHeartRate(summary.restingHeartRate) : '--'}
          icon="heart"
          iconColor={COLORS.accent.heart}
          style={styles.halfCard}
        />
        <MetricCard
          title="Andares"
          value={formatNumber(summary.floorsClimbed)}
          icon="stairs"
          iconColor={COLORS.accent.exercise}
          style={styles.halfCard}
        />
      </View>

      {/* Sleep & Recovery */}
      <View style={styles.row}>
        <MetricCard
          title="Sono"
          value={summary.sleepDuration > 0 ? formatSleepDuration(summary.sleepDuration) : '--'}
          subtitle={summary.sleepDuration > 0 ? `Meta: ${targets.sleepHours}h` : 'Sem dados'}
          icon="sleep"
          iconColor={COLORS.accent.sleep}
          progress={
            summary.sleepDuration > 0
              ? calculatePercentage(summary.sleepDuration, targets.sleepHours)
              : undefined
          }
          size="large"
          style={styles.card}
        />
      </View>

      {/* Body & Nutrition */}
      <View style={styles.row}>
        <MetricCard
          title="Peso"
          value={summary.weight > 0 ? formatWeight(summary.weight) : '--'}
          icon="scale-bathroom"
          iconColor={COLORS.accent.weight}
          style={styles.halfCard}
        />
        <MetricCard
          title="Hidratação"
          value={summary.waterIntake > 0 ? formatWaterIntake(summary.waterIntake) : '--'}
          icon="water"
          iconColor={COLORS.accent.water}
          progress={
            summary.waterIntake > 0
              ? calculatePercentage(summary.waterIntake, targets.waterLiters)
              : undefined
          }
          style={styles.halfCard}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  card: {
    flex: 1,
  },
  halfCard: {
    flex: 1,
  },
});

export default HealthSummary;


