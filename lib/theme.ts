// ERC Companion — Design tokens
export const colors = {
  // Core
  bg: '#0a0f1a',
  surface: '#111827',
  surface2: '#1f2937',
  border: '#374151',

  // Navy brand
  navy: '#1e3a5f',
  navyLight: '#2d5a8e',

  // Text
  text: '#e2e8f0',
  textDim: '#94a3b8',
  textFaint: '#64748b',

  // Status
  emerald: '#10b981',
  amber: '#f59e0b',
  red: '#ef4444',
  blue: '#3b82f6',

  // License dots
  licenseGreen: '#22c55e',
  licenseYellow: '#eab308',
  licenseRed: '#ef4444',
  licenseBlack: '#6b7280',

  // Capabilities
  capHF: '#8b5cf6',
  capVHF: '#3b82f6',
  capUHF: '#06b6d4',
  capGMRS: '#f97316',
  capMesh: '#ec4899',
  capStarlink: '#6366f1',
  capGoKit: '#10b981',
  capSolar: '#eab308',
  capRepeater: '#14b8a6',

  white: '#ffffff',
  black: '#000000',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const fontSize = {
  xs: 10,
  sm: 11,
  base: 13,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 22,
  xxxl: 28,
} as const;

export const borderRadius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  full: 999,
} as const;
