/**
 * Health Connect Permissions Configuration
 * Define which permissions the app should request
 */

import type { HealthPermission } from '../types/healthConnect';

/**
 * All available Health Connect permissions for reading data
 */
export const READ_PERMISSIONS: HealthPermission[] = [
  // Activity & Fitness
  { accessType: 'read', recordType: 'Steps' },
  { accessType: 'read', recordType: 'Distance' },
  { accessType: 'read', recordType: 'ActiveCaloriesBurned' },
  { accessType: 'read', recordType: 'TotalCaloriesBurned' },
  { accessType: 'read', recordType: 'FloorsClimbed' },
  { accessType: 'read', recordType: 'ExerciseSession' },

  // Body Measurements
  { accessType: 'read', recordType: 'Weight' },
  { accessType: 'read', recordType: 'Height' },
  { accessType: 'read', recordType: 'BodyFat' },
  { accessType: 'read', recordType: 'BasalMetabolicRate' },

  // Vitals
  { accessType: 'read', recordType: 'HeartRate' },
  { accessType: 'read', recordType: 'RestingHeartRate' },
  { accessType: 'read', recordType: 'HeartRateVariabilityRmssd' },
  { accessType: 'read', recordType: 'BloodPressure' },
  { accessType: 'read', recordType: 'BloodGlucose' },
  { accessType: 'read', recordType: 'OxygenSaturation' },
  { accessType: 'read', recordType: 'BodyTemperature' },
  { accessType: 'read', recordType: 'RespiratoryRate' },

  // Sleep
  { accessType: 'read', recordType: 'SleepSession' },

  // Nutrition
  { accessType: 'read', recordType: 'Nutrition' },
  { accessType: 'read', recordType: 'Hydration' },
];

/**
 * Permissions for writing data (if needed)
 */
export const WRITE_PERMISSIONS: HealthPermission[] = [
  { accessType: 'write', recordType: 'Steps' },
  { accessType: 'write', recordType: 'Weight' },
  { accessType: 'write', recordType: 'Hydration' },
  { accessType: 'write', recordType: 'SleepSession' },
];

/**
 * Default permissions used by the app (read-only)
 */
export const DEFAULT_PERMISSIONS: HealthPermission[] = READ_PERMISSIONS;

/**
 * Full permissions (read + write)
 */
export const ALL_PERMISSIONS: HealthPermission[] = [
  ...READ_PERMISSIONS,
  ...WRITE_PERMISSIONS,
];


