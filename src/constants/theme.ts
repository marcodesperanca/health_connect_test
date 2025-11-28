/**
 * Theme Constants
 * Dark theme inspired by modern health apps with vibrant accents
 */

export const COLORS = {
  // Background colors
  background: {
    primary: '#0D1117',
    secondary: '#161B22',
    tertiary: '#21262D',
    card: '#1C2128',
    elevated: '#2D333B',
  },

  // Text colors
  text: {
    primary: '#F0F6FC',
    secondary: '#8B949E',
    tertiary: '#6E7681',
    inverse: '#0D1117',
  },

  // Accent colors for different health metrics
  accent: {
    steps: '#58A6FF',        // Blue - Steps & Distance
    heart: '#F85149',        // Red - Heart Rate
    calories: '#FFA657',     // Orange - Calories
    sleep: '#A371F7',        // Purple - Sleep
    weight: '#3FB950',       // Green - Weight & Body
    water: '#79C0FF',        // Light Blue - Hydration
    exercise: '#D29922',     // Gold - Exercise
    oxygen: '#56D4DD',       // Cyan - Oxygen
    glucose: '#DB61A2',      // Pink - Blood Glucose
  },

  // Status colors
  status: {
    success: '#3FB950',
    warning: '#D29922',
    error: '#F85149',
    info: '#58A6FF',
  },

  // Gradients
  gradients: {
    primary: ['#58A6FF', '#A371F7'],
    health: ['#3FB950', '#58A6FF'],
    warning: ['#FFA657', '#F85149'],
    sleep: ['#A371F7', '#79C0FF'],
  },

  // Border colors
  border: {
    primary: '#30363D',
    secondary: '#21262D',
    highlight: '#58A6FF',
  },

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const FONT_SIZES = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 20,
  xxl: 28,
  xxxl: 36,
  display: 48,
};

export const FONT_WEIGHTS = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};


