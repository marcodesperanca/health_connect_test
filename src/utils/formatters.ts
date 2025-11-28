/**
 * Data Formatting Utilities
 */

/**
 * Format number with thousand separators
 */
export const formatNumber = (value: number, decimals: number = 0): string => {
  return value.toLocaleString('pt-PT', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

/**
 * Format distance in meters to km or m
 */
export const formatDistance = (meters: number): string => {
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(2)} km`;
  }
  return `${Math.round(meters)} m`;
};

/**
 * Format calories
 */
export const formatCalories = (kcal: number): string => {
  return `${formatNumber(Math.round(kcal))} kcal`;
};

/**
 * Format heart rate
 */
export const formatHeartRate = (bpm: number): string => {
  return `${Math.round(bpm)} bpm`;
};

/**
 * Format weight in kg
 */
export const formatWeight = (kg: number): string => {
  return `${kg.toFixed(1)} kg`;
};

/**
 * Format sleep duration in hours to hours and minutes
 */
export const formatSleepDuration = (hours: number): string => {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);

  if (h === 0) {
    return `${m}min`;
  }
  if (m === 0) {
    return `${h}h`;
  }
  return `${h}h ${m}min`;
};

/**
 * Format water intake in liters
 */
export const formatWaterIntake = (liters: number): string => {
  if (liters < 1) {
    return `${Math.round(liters * 1000)} ml`;
  }
  return `${liters.toFixed(1)} L`;
};

/**
 * Format date to readable string
 */
export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('pt-PT', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
};

/**
 * Format time
 */
export const formatTime = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('pt-PT', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Format date range
 */
export const formatDateRange = (start: Date | string, end: Date | string): string => {
  return `${formatTime(start)} - ${formatTime(end)}`;
};

/**
 * Get relative day name (Hoje, Ontem, etc.)
 */
export const getRelativeDay = (dateStr: string): string => {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const dateOnly = date.toDateString();

  if (dateOnly === today.toDateString()) {
    return 'Hoje';
  }
  if (dateOnly === yesterday.toDateString()) {
    return 'Ontem';
  }

  return date.toLocaleDateString('pt-PT', {
    weekday: 'short',
    day: 'numeric',
  });
};

/**
 * Calculate percentage
 */
export const calculatePercentage = (value: number, target: number): number => {
  if (target === 0) return 0;
  return Math.min(100, Math.round((value / target) * 100));
};

/**
 * Get greeting based on time of day
 */
export const getGreeting = (): string => {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'Bom dia';
  }
  if (hour < 19) {
    return 'Boa tarde';
  }
  return 'Boa noite';
};


