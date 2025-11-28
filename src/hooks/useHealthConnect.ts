/**
 * useHealthConnect Hook
 * React hook for managing Health Connect state and data
 */

import { useState, useCallback, useEffect } from 'react';
import {
  initializeHealthConnect,
  checkSdkAvailability,
  requestHealthPermissions,
  checkPermissionsGranted,
  openSettings,
  readSteps,
  readDistance,
  readActiveCalories,
  readHeartRate,
  readRestingHeartRate,
  readWeight,
  readSleep,
  readHydration,
  readExerciseSessions,
  readBloodPressure,
  readOxygenSaturation,
  calculateTotalSteps,
  calculateTotalDistance,
  calculateTotalCalories,
  calculateAverageHeartRate,
  calculateSleepDuration,
  getLatestWeight,
  calculateWaterIntake,
  isAndroid,
} from '../services/healthConnectService';
import type {
  HealthConnectState,
  DailyHealthData,
  HealthDataSummary,
} from '../types/healthConnect';
import { DEFAULT_PERMISSIONS } from '../constants/permissions';

// Helper function to get start of day
const getStartOfDay = (date: Date): Date => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

// Helper function to get end of day
const getEndOfDay = (date: Date): Date => {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
};

// Helper function to format date string
const formatDateString = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export interface UseHealthConnectReturn extends HealthConnectState {
  // Actions
  initialize: () => Promise<boolean>;
  requestPermissions: () => Promise<boolean>;
  checkPermissions: () => Promise<boolean>;
  openHealthConnectSettings: () => Promise<void>;
  refreshData: () => Promise<void>;

  // Data
  todayData: DailyHealthData | null;
  weekData: DailyHealthData[];
  summary: HealthDataSummary | null;

  // Data fetching
  fetchTodayData: () => Promise<DailyHealthData | null>;
  fetchWeekData: () => Promise<DailyHealthData[]>;
  fetchDataForDateRange: (startDate: Date, endDate: Date) => Promise<DailyHealthData | null>;
}

export const useHealthConnect = (): UseHealthConnectReturn => {
  // State
  const [state, setState] = useState<HealthConnectState>({
    isAvailable: false,
    isInitialized: false,
    permissionsGranted: false,
    isLoading: false,
    error: null,
  });

  const [todayData, setTodayData] = useState<DailyHealthData | null>(null);
  const [weekData, setWeekData] = useState<DailyHealthData[]>([]);
  const [summary, setSummary] = useState<HealthDataSummary | null>(null);

  // Initialize Health Connect
  const initialize = useCallback(async (): Promise<boolean> => {
    if (!isAndroid()) {
      setState((prev) => ({
        ...prev,
        error: 'Health Connect só está disponível em Android',
      }));
      return false;
    }

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      // Check SDK availability
      const { isAvailable, status } = await checkSdkAvailability();

      if (!isAvailable) {
        setState((prev) => ({
          ...prev,
          isAvailable: false,
          isLoading: false,
          error: `Health Connect não disponível. Status: ${status}`,
        }));
        return false;
      }

      // Initialize
      const initialized = await initializeHealthConnect();

      if (!initialized) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: 'Falha ao inicializar Health Connect',
        }));
        return false;
      }

      // Check if permissions are already granted
      const hasPermissions = await checkPermissionsGranted(DEFAULT_PERMISSIONS);

      setState((prev) => ({
        ...prev,
        isAvailable: true,
        isInitialized: true,
        permissionsGranted: hasPermissions,
        isLoading: false,
      }));

      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: `Erro ao inicializar: ${errorMessage}`,
      }));
      return false;
    }
  }, []);

  // Request permissions
  const requestPermissions = useCallback(async (): Promise<boolean> => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const grantedPermissions = await requestHealthPermissions(DEFAULT_PERMISSIONS);
      const hasAllPermissions = grantedPermissions.length >= DEFAULT_PERMISSIONS.length / 2;

      setState((prev) => ({
        ...prev,
        permissionsGranted: hasAllPermissions,
        isLoading: false,
      }));

      return hasAllPermissions;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido';
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: `Erro ao pedir permissões: ${errorMessage}`,
      }));
      return false;
    }
  }, []);

  // Check permissions
  const checkPermissions = useCallback(async (): Promise<boolean> => {
    try {
      const hasPermissions = await checkPermissionsGranted(DEFAULT_PERMISSIONS);
      setState((prev) => ({ ...prev, permissionsGranted: hasPermissions }));
      return hasPermissions;
    } catch (error) {
      console.error('[useHealthConnect] Error checking permissions:', error);
      return false;
    }
  }, []);

  // Open settings
  const openHealthConnectSettings = useCallback(async (): Promise<void> => {
    await openSettings();
  }, []);

  // Fetch data for a specific date range
  const fetchDataForDateRange = useCallback(
    async (startDate: Date, endDate: Date): Promise<DailyHealthData | null> => {
      if (!state.isInitialized || !state.permissionsGranted) {
        return null;
      }

      try {
        // Fetch all data in parallel
        const [
          steps,
          distance,
          calories,
          heartRate,
          restingHeartRate,
          weight,
          sleep,
          hydration,
          exercise,
          bloodPressure,
          oxygenSaturation,
        ] = await Promise.all([
          readSteps(startDate, endDate),
          readDistance(startDate, endDate),
          readActiveCalories(startDate, endDate),
          readHeartRate(startDate, endDate),
          readRestingHeartRate(startDate, endDate),
          readWeight(startDate, endDate),
          readSleep(startDate, endDate),
          readHydration(startDate, endDate),
          readExerciseSessions(startDate, endDate),
          readBloodPressure(startDate, endDate),
          readOxygenSaturation(startDate, endDate),
        ]);

        // Calculate aggregated values
        const heartRateStats = calculateAverageHeartRate(heartRate);
        const latestRestingHR =
          restingHeartRate.length > 0
            ? restingHeartRate[restingHeartRate.length - 1].beatsPerMinute
            : 0;

        const summary: HealthDataSummary = {
          steps: calculateTotalSteps(steps),
          distance: calculateTotalDistance(distance),
          activeCalories: calculateTotalCalories(calories),
          totalCalories: calculateTotalCalories(calories), // Could be different if we have TotalCaloriesBurned
          floorsClimbed: 0, // Add if needed
          avgHeartRate: heartRateStats.avg,
          minHeartRate: heartRateStats.min,
          maxHeartRate: heartRateStats.max,
          restingHeartRate: latestRestingHR,
          weight: getLatestWeight(weight) || 0,
          sleepDuration: calculateSleepDuration(sleep),
          waterIntake: calculateWaterIntake(hydration),
        };

        const data: DailyHealthData = {
          date: formatDateString(startDate),
          summary,
          steps,
          heartRate,
          sleep,
          weight,
          distance,
          calories,
          exercise,
        };

        return data;
      } catch (error) {
        console.error('[useHealthConnect] Error fetching data:', error);
        return null;
      }
    },
    [state.isInitialized, state.permissionsGranted]
  );

  // Fetch today's data
  const fetchTodayData = useCallback(async (): Promise<DailyHealthData | null> => {
    const today = new Date();
    const startOfDay = getStartOfDay(today);
    const endOfDay = getEndOfDay(today);

    const data = await fetchDataForDateRange(startOfDay, endOfDay);
    if (data) {
      setTodayData(data);
      setSummary(data.summary);
    }
    return data;
  }, [fetchDataForDateRange]);

  // Fetch last 7 days data
  const fetchWeekData = useCallback(async (): Promise<DailyHealthData[]> => {
    const results: DailyHealthData[] = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const startOfDay = getStartOfDay(date);
      const endOfDay = getEndOfDay(date);

      const data = await fetchDataForDateRange(startOfDay, endOfDay);
      if (data) {
        results.push(data);
      }
    }

    setWeekData(results);
    return results;
  }, [fetchDataForDateRange]);

  // Refresh all data
  const refreshData = useCallback(async (): Promise<void> => {
    setState((prev) => ({ ...prev, isLoading: true }));

    try {
      await Promise.all([fetchTodayData(), fetchWeekData()]);
    } catch (error) {
      console.error('[useHealthConnect] Error refreshing data:', error);
    } finally {
      setState((prev) => ({ ...prev, isLoading: false }));
    }
  }, [fetchTodayData, fetchWeekData]);

  // Auto-initialize on mount
  useEffect(() => {
    initialize();
  }, [initialize]);

  // Auto-fetch data when permissions are granted
  useEffect(() => {
    if (state.isInitialized && state.permissionsGranted) {
      fetchTodayData();
    }
  }, [state.isInitialized, state.permissionsGranted, fetchTodayData]);

  return {
    // State
    ...state,

    // Actions
    initialize,
    requestPermissions,
    checkPermissions,
    openHealthConnectSettings,
    refreshData,

    // Data
    todayData,
    weekData,
    summary,

    // Data fetching
    fetchTodayData,
    fetchWeekData,
    fetchDataForDateRange,
  };
};

export default useHealthConnect;


