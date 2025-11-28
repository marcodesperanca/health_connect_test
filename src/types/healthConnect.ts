/**
 * Health Connect Type Definitions
 * Types for all health data records and permissions
 */

// ============================================================
// Permission Types
// ============================================================

export type AccessType = 'read' | 'write';

export type RecordType =
  // Activity & Fitness
  | 'Steps'
  | 'Distance'
  | 'ActiveCaloriesBurned'
  | 'TotalCaloriesBurned'
  | 'FloorsClimbed'
  | 'ExerciseSession'
  // Body Measurements
  | 'Weight'
  | 'Height'
  | 'BodyFat'
  | 'BodyWaterMass'
  | 'BoneMass'
  | 'LeanBodyMass'
  | 'BasalMetabolicRate'
  // Vitals
  | 'HeartRate'
  | 'RestingHeartRate'
  | 'HeartRateVariabilityRmssd'
  | 'BloodPressure'
  | 'BloodGlucose'
  | 'OxygenSaturation'
  | 'BodyTemperature'
  | 'RespiratoryRate'
  // Sleep
  | 'SleepSession'
  // Nutrition
  | 'Nutrition'
  | 'Hydration';

export interface HealthPermission {
  accessType: AccessType;
  recordType: RecordType;
}

// ============================================================
// Time Range Filter
// ============================================================

export interface TimeRangeFilter {
  operator: 'between' | 'after' | 'before';
  startTime?: string;
  endTime?: string;
}

// ============================================================
// Base Record
// ============================================================

export interface BaseRecord {
  metadata?: {
    id: string;
    clientRecordId?: string;
    clientRecordVersion?: number;
    dataOrigin: string;
    device?: {
      manufacturer?: string;
      model?: string;
      type?: number;
    };
    lastModifiedTime: string;
    recordingMethod?: number;
  };
}

// ============================================================
// Activity & Fitness Records
// ============================================================

export interface StepsRecord extends BaseRecord {
  startTime: string;
  endTime: string;
  count: number;
}

export interface DistanceRecord extends BaseRecord {
  startTime: string;
  endTime: string;
  distance: {
    value: number;
    unit: string;
  };
}

export interface ActiveCaloriesBurnedRecord extends BaseRecord {
  startTime: string;
  endTime: string;
  energy: {
    value: number;
    unit: string;
  };
}

export interface TotalCaloriesBurnedRecord extends BaseRecord {
  startTime: string;
  endTime: string;
  energy: {
    value: number;
    unit: string;
  };
}

export interface FloorsClimbedRecord extends BaseRecord {
  startTime: string;
  endTime: string;
  floors: number;
}

export interface ExerciseSessionRecord extends BaseRecord {
  startTime: string;
  endTime: string;
  exerciseType: number;
  title?: string;
  notes?: string;
}

// ============================================================
// Body Measurements Records
// ============================================================

export interface WeightRecord extends BaseRecord {
  time: string;
  weight: {
    value: number;
    unit: string;
  };
}

export interface HeightRecord extends BaseRecord {
  time: string;
  height: {
    value: number;
    unit: string;
  };
}

export interface BodyFatRecord extends BaseRecord {
  time: string;
  percentage: number;
}

export interface BasalMetabolicRateRecord extends BaseRecord {
  time: string;
  basalMetabolicRate: {
    value: number;
    unit: string;
  };
}

// ============================================================
// Vitals Records
// ============================================================

export interface HeartRateRecord extends BaseRecord {
  startTime: string;
  endTime: string;
  samples: Array<{
    time: string;
    beatsPerMinute: number;
  }>;
}

export interface RestingHeartRateRecord extends BaseRecord {
  time: string;
  beatsPerMinute: number;
}

export interface HeartRateVariabilityRecord extends BaseRecord {
  time: string;
  heartRateVariabilityMillis: number;
}

export interface BloodPressureRecord extends BaseRecord {
  time: string;
  systolic: {
    value: number;
    unit: string;
  };
  diastolic: {
    value: number;
    unit: string;
  };
  bodyPosition?: number;
  measurementLocation?: number;
}

export interface BloodGlucoseRecord extends BaseRecord {
  time: string;
  level: {
    value: number;
    unit: string;
  };
  specimenSource?: number;
  mealType?: number;
  relationToMeal?: number;
}

export interface OxygenSaturationRecord extends BaseRecord {
  time: string;
  percentage: number;
}

export interface BodyTemperatureRecord extends BaseRecord {
  time: string;
  temperature: {
    value: number;
    unit: string;
  };
  measurementLocation?: number;
}

export interface RespiratoryRateRecord extends BaseRecord {
  time: string;
  rate: number;
}

// ============================================================
// Sleep Records
// ============================================================

export interface SleepSessionRecord extends BaseRecord {
  startTime: string;
  endTime: string;
  title?: string;
  notes?: string;
  stages?: Array<{
    startTime: string;
    endTime: string;
    stage: number;
  }>;
}

export type SleepStage =
  | 'UNKNOWN'
  | 'AWAKE'
  | 'SLEEPING'
  | 'OUT_OF_BED'
  | 'LIGHT'
  | 'DEEP'
  | 'REM';

export const SLEEP_STAGE_MAP: Record<number, SleepStage> = {
  0: 'UNKNOWN',
  1: 'AWAKE',
  2: 'SLEEPING',
  3: 'OUT_OF_BED',
  4: 'LIGHT',
  5: 'DEEP',
  6: 'REM',
};

// ============================================================
// Nutrition Records
// ============================================================

export interface HydrationRecord extends BaseRecord {
  startTime: string;
  endTime: string;
  volume: {
    value: number;
    unit: string;
  };
}

export interface NutritionRecord extends BaseRecord {
  startTime: string;
  endTime: string;
  name?: string;
  mealType?: number;
  energy?: {
    value: number;
    unit: string;
  };
  protein?: {
    value: number;
    unit: string;
  };
  totalCarbohydrate?: {
    value: number;
    unit: string;
  };
  totalFat?: {
    value: number;
    unit: string;
  };
}

// ============================================================
// Exercise Types
// ============================================================

export const EXERCISE_TYPE_MAP: Record<number, string> = {
  0: 'Desconhecido',
  1: 'Badminton',
  2: 'Basebol',
  3: 'Basquetebol',
  4: 'Ciclismo',
  5: 'Ciclismo Estacionário',
  6: 'Boot Camp',
  7: 'Boxe',
  8: 'Calistenia',
  9: 'Críquete',
  10: 'Dança',
  11: 'Elíptica',
  12: 'Esgrima',
  13: 'Futebol Americano',
  14: 'Frisbee',
  15: 'Golfe',
  16: 'Guiada Respiração',
  17: 'Ginástica',
  18: 'Handball',
  19: 'Caminhada',
  20: 'Hóquei',
  21: 'Equitação',
  22: 'Treino Intervalado',
  23: 'Salto à Corda',
  24: 'Caiaque',
  25: 'Artes Marciais',
  26: 'Padel',
  27: 'Parapente',
  28: 'Pilates',
  29: 'Racquetball',
  30: 'Escalada',
  31: 'Remo',
  32: 'Máquina de Remo',
  33: 'Rugby',
  34: 'Corrida',
  35: 'Passadeira',
  36: 'Vela',
  37: 'Scuba Diving',
  38: 'Patinagem',
  39: 'Ski',
  40: 'Ski Cross-Country',
  41: 'Snowboard',
  42: 'Snowshoeing',
  43: 'Futebol',
  44: 'Softball',
  45: 'Squash',
  46: 'Subir Escadas',
  47: 'Máquina de Escadas',
  48: 'Treino de Força',
  49: 'Alongamentos',
  50: 'Surf',
  51: 'Natação (Piscina)',
  52: 'Natação (Mar)',
  53: 'Ténis de Mesa',
  54: 'Ténis',
  55: 'Voleibol',
  56: 'Voleibol de Praia',
  57: 'Polo Aquático',
  58: 'Levantamento de Pesos',
  59: 'Cadeira de Rodas',
  60: 'Windsurf',
  61: 'Yoga',
};

// ============================================================
// Aggregated Data Types
// ============================================================

export interface HealthDataSummary {
  steps: number;
  distance: number;
  activeCalories: number;
  totalCalories: number;
  floorsClimbed: number;
  avgHeartRate: number;
  minHeartRate: number;
  maxHeartRate: number;
  restingHeartRate: number;
  weight: number;
  sleepDuration: number;
  waterIntake: number;
}

export interface DailyHealthData {
  date: string;
  summary: HealthDataSummary;
  steps: StepsRecord[];
  heartRate: HeartRateRecord[];
  sleep: SleepSessionRecord[];
  weight: WeightRecord[];
  distance: DistanceRecord[];
  calories: ActiveCaloriesBurnedRecord[];
  exercise: ExerciseSessionRecord[];
}

// ============================================================
// Hook State Types
// ============================================================

export interface HealthConnectState {
  isAvailable: boolean;
  isInitialized: boolean;
  permissionsGranted: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface HealthConnectActions {
  initialize: () => Promise<boolean>;
  requestPermissions: () => Promise<boolean>;
  checkPermissions: () => Promise<boolean>;
  openHealthConnectSettings: () => Promise<void>;
  fetchHealthData: (startDate: Date, endDate: Date) => Promise<DailyHealthData | null>;
  fetchTodayData: () => Promise<DailyHealthData | null>;
  fetchWeekData: () => Promise<DailyHealthData[] | null>;
}


