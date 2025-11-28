/**
 * Health Connect Service
 * Core service for interacting with Android Health Connect API
 */

import {
  initialize,
  requestPermission,
  getGrantedPermissions,
  revokeAllPermissions,
  readRecords,
  getSdkStatus,
  openHealthConnectSettings,
  openHealthConnectDataManagement,
  SdkAvailabilityStatus,
} from 'react-native-health-connect';
import { Platform } from 'react-native';
import type {
  HealthPermission,
  TimeRangeFilter,
  StepsRecord,
  DistanceRecord,
  ActiveCaloriesBurnedRecord,
  TotalCaloriesBurnedRecord,
  FloorsClimbedRecord,
  HeartRateRecord,
  RestingHeartRateRecord,
  WeightRecord,
  HeightRecord,
  SleepSessionRecord,
  HydrationRecord,
  ExerciseSessionRecord,
  BloodPressureRecord,
  OxygenSaturationRecord,
  BodyTemperatureRecord,
  RecordType,
} from '../types/healthConnect';
import { DEFAULT_PERMISSIONS } from '../constants/permissions';

/**
 * Check if running on Android
 */
export const isAndroid = (): boolean => Platform.OS === 'android';

/**
 * Check if Health Connect SDK is available
 */
export const checkSdkAvailability = async (): Promise<{
  isAvailable: boolean;
  status: SdkAvailabilityStatus;
}> => {
  if (!isAndroid()) {
    return { isAvailable: false, status: SdkAvailabilityStatus.SDK_UNAVAILABLE };
  }

  try {
    const status = await getSdkStatus();
    return {
      isAvailable: status === SdkAvailabilityStatus.SDK_AVAILABLE,
      status,
    };
  } catch (error) {
    console.error('[HealthConnect] Error checking SDK availability:', error);
    return { isAvailable: false, status: SdkAvailabilityStatus.SDK_UNAVAILABLE };
  }
};

/**
 * Initialize Health Connect
 */
export const initializeHealthConnect = async (): Promise<boolean> => {
  if (!isAndroid()) {
    console.warn('[HealthConnect] Not running on Android');
    return false;
  }

  try {
    const isInitialized = await initialize();
    console.log('[HealthConnect] Initialized:', isInitialized);
    return isInitialized;
  } catch (error) {
    console.error('[HealthConnect] Initialization error:', error);
    return false;
  }
};

/**
 * Request Health Connect permissions
 */
export const requestHealthPermissions = async (
  permissions: HealthPermission[] = DEFAULT_PERMISSIONS
): Promise<HealthPermission[]> => {
  if (!isAndroid()) {
    console.warn('[HealthConnect] Not running on Android');
    return [];
  }

  try {
    const grantedPermissions = await requestPermission(permissions);
    console.log('[HealthConnect] Granted permissions:', grantedPermissions);
    return grantedPermissions;
  } catch (error) {
    console.error('[HealthConnect] Permission request error:', error);
    return [];
  }
};

/**
 * Get currently granted permissions
 */
export const getHealthPermissions = async (): Promise<HealthPermission[]> => {
  if (!isAndroid()) {
    return [];
  }

  try {
    const permissions = await getGrantedPermissions();
    return permissions;
  } catch (error) {
    console.error('[HealthConnect] Error getting permissions:', error);
    return [];
  }
};

/**
 * Check if specific permissions are granted
 */
export const checkPermissionsGranted = async (
  requiredPermissions: HealthPermission[] = DEFAULT_PERMISSIONS
): Promise<boolean> => {
  const grantedPermissions = await getHealthPermissions();

  return requiredPermissions.every((required) =>
    grantedPermissions.some(
      (granted) =>
        granted.accessType === required.accessType &&
        granted.recordType === required.recordType
    )
  );
};

/**
 * Revoke all permissions
 */
export const revokeHealthPermissions = async (): Promise<void> => {
  if (!isAndroid()) return;

  try {
    await revokeAllPermissions();
    console.log('[HealthConnect] All permissions revoked');
  } catch (error) {
    console.error('[HealthConnect] Error revoking permissions:', error);
  }
};

/**
 * Open Health Connect settings
 */
export const openSettings = async (): Promise<void> => {
  if (!isAndroid()) return;

  try {
    await openHealthConnectSettings();
  } catch (error) {
    console.error('[HealthConnect] Error opening settings:', error);
  }
};

/**
 * Open Health Connect data management
 */
export const openDataManagement = async (
  providerPackageName?: string
): Promise<void> => {
  if (!isAndroid()) return;

  try {
    await openHealthConnectDataManagement(providerPackageName);
  } catch (error) {
    console.error('[HealthConnect] Error opening data management:', error);
  }
};

/**
 * Create time range filter
 */
export const createTimeRangeFilter = (
  startDate: Date,
  endDate: Date
): TimeRangeFilter => ({
  operator: 'between',
  startTime: startDate.toISOString(),
  endTime: endDate.toISOString(),
});

/**
 * Generic read records function
 */
const readHealthRecords = async <T>(
  recordType: RecordType,
  startDate: Date,
  endDate: Date
): Promise<T[]> => {
  if (!isAndroid()) return [];

  try {
    const result = await readRecords(recordType, {
      timeRangeFilter: createTimeRangeFilter(startDate, endDate),
    });
    return (result.records || []) as T[];
  } catch (error) {
    console.error(`[HealthConnect] Error reading ${recordType}:`, error);
    return [];
  }
};

// ============================================================
// Specific Data Readers
// ============================================================

/**
 * Read steps data
 */
export const readSteps = async (
  startDate: Date,
  endDate: Date
): Promise<StepsRecord[]> => {
  return readHealthRecords<StepsRecord>('Steps', startDate, endDate);
};

/**
 * Read distance data
 */
export const readDistance = async (
  startDate: Date,
  endDate: Date
): Promise<DistanceRecord[]> => {
  return readHealthRecords<DistanceRecord>('Distance', startDate, endDate);
};

/**
 * Read active calories burned
 */
export const readActiveCalories = async (
  startDate: Date,
  endDate: Date
): Promise<ActiveCaloriesBurnedRecord[]> => {
  return readHealthRecords<ActiveCaloriesBurnedRecord>(
    'ActiveCaloriesBurned',
    startDate,
    endDate
  );
};

/**
 * Read total calories burned
 */
export const readTotalCalories = async (
  startDate: Date,
  endDate: Date
): Promise<TotalCaloriesBurnedRecord[]> => {
  return readHealthRecords<TotalCaloriesBurnedRecord>(
    'TotalCaloriesBurned',
    startDate,
    endDate
  );
};

/**
 * Read floors climbed
 */
export const readFloorsClimbed = async (
  startDate: Date,
  endDate: Date
): Promise<FloorsClimbedRecord[]> => {
  return readHealthRecords<FloorsClimbedRecord>(
    'FloorsClimbed',
    startDate,
    endDate
  );
};

/**
 * Read heart rate data
 */
export const readHeartRate = async (
  startDate: Date,
  endDate: Date
): Promise<HeartRateRecord[]> => {
  return readHealthRecords<HeartRateRecord>('HeartRate', startDate, endDate);
};

/**
 * Read resting heart rate
 */
export const readRestingHeartRate = async (
  startDate: Date,
  endDate: Date
): Promise<RestingHeartRateRecord[]> => {
  return readHealthRecords<RestingHeartRateRecord>(
    'RestingHeartRate',
    startDate,
    endDate
  );
};

/**
 * Read weight data
 */
export const readWeight = async (
  startDate: Date,
  endDate: Date
): Promise<WeightRecord[]> => {
  return readHealthRecords<WeightRecord>('Weight', startDate, endDate);
};

/**
 * Read height data
 */
export const readHeight = async (
  startDate: Date,
  endDate: Date
): Promise<HeightRecord[]> => {
  return readHealthRecords<HeightRecord>('Height', startDate, endDate);
};

/**
 * Read sleep sessions
 */
export const readSleep = async (
  startDate: Date,
  endDate: Date
): Promise<SleepSessionRecord[]> => {
  return readHealthRecords<SleepSessionRecord>('SleepSession', startDate, endDate);
};

/**
 * Read hydration data
 */
export const readHydration = async (
  startDate: Date,
  endDate: Date
): Promise<HydrationRecord[]> => {
  return readHealthRecords<HydrationRecord>('Hydration', startDate, endDate);
};

/**
 * Read exercise sessions
 */
export const readExerciseSessions = async (
  startDate: Date,
  endDate: Date
): Promise<ExerciseSessionRecord[]> => {
  return readHealthRecords<ExerciseSessionRecord>(
    'ExerciseSession',
    startDate,
    endDate
  );
};

/**
 * Read blood pressure
 */
export const readBloodPressure = async (
  startDate: Date,
  endDate: Date
): Promise<BloodPressureRecord[]> => {
  return readHealthRecords<BloodPressureRecord>(
    'BloodPressure',
    startDate,
    endDate
  );
};

/**
 * Read oxygen saturation
 */
export const readOxygenSaturation = async (
  startDate: Date,
  endDate: Date
): Promise<OxygenSaturationRecord[]> => {
  return readHealthRecords<OxygenSaturationRecord>(
    'OxygenSaturation',
    startDate,
    endDate
  );
};

/**
 * Read body temperature
 */
export const readBodyTemperature = async (
  startDate: Date,
  endDate: Date
): Promise<BodyTemperatureRecord[]> => {
  return readHealthRecords<BodyTemperatureRecord>(
    'BodyTemperature',
    startDate,
    endDate
  );
};

// ============================================================
// Aggregation Helpers
// ============================================================

/**
 * Calculate total steps from records
 */
export const calculateTotalSteps = (records: StepsRecord[]): number => {
  return records.reduce((total, record) => total + record.count, 0);
};

/**
 * Calculate total distance from records (in meters)
 */
export const calculateTotalDistance = (records: DistanceRecord[]): number => {
  return records.reduce((total, record) => total + record.distance.value, 0);
};

/**
 * Calculate total calories from records
 */
export const calculateTotalCalories = (
  records: ActiveCaloriesBurnedRecord[]
): number => {
  return records.reduce((total, record) => total + record.energy.value, 0);
};

/**
 * Calculate average heart rate from records
 */
export const calculateAverageHeartRate = (
  records: HeartRateRecord[]
): { avg: number; min: number; max: number } => {
  const allBpm: number[] = [];

  records.forEach((record) => {
    record.samples?.forEach((sample) => {
      allBpm.push(sample.beatsPerMinute);
    });
  });

  if (allBpm.length === 0) {
    return { avg: 0, min: 0, max: 0 };
  }

  return {
    avg: Math.round(allBpm.reduce((a, b) => a + b, 0) / allBpm.length),
    min: Math.min(...allBpm),
    max: Math.max(...allBpm),
  };
};

/**
 * Calculate total sleep duration in hours
 */
export const calculateSleepDuration = (records: SleepSessionRecord[]): number => {
  return records.reduce((total, record) => {
    const start = new Date(record.startTime).getTime();
    const end = new Date(record.endTime).getTime();
    const durationHours = (end - start) / (1000 * 60 * 60);
    return total + durationHours;
  }, 0);
};

/**
 * Get latest weight from records
 */
export const getLatestWeight = (records: WeightRecord[]): number | null => {
  if (records.length === 0) return null;

  const sorted = [...records].sort(
    (a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()
  );

  return sorted[0].weight.value;
};

/**
 * Calculate total water intake in liters
 */
export const calculateWaterIntake = (records: HydrationRecord[]): number => {
  return records.reduce((total, record) => {
    // Assuming volume is in liters
    return total + record.volume.value;
  }, 0);
};


