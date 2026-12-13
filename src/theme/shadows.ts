/**
 * Aura Design System - Elevation & Shadow Tokens
 */

import { ViewStyle } from 'react-native';

export function getCardShadow(isDark: boolean): ViewStyle {
  return {
    shadowColor: isDark ? '#000000' : '#1C1917',
    shadowOffset: { width: 0, height: isDark ? 16 : 10 },
    shadowOpacity: isDark ? 0.55 : 0.055,
    shadowRadius: isDark ? 24 : 20,
    elevation: isDark ? 6 : 2,
  };
}

export function getSubcardShadow(isDark: boolean): ViewStyle {
  return {
    shadowColor: isDark ? '#000000' : '#1C1917',
    shadowOffset: { width: 0, height: isDark ? 6 : 3 },
    shadowOpacity: isDark ? 0.3 : 0.03,
    shadowRadius: isDark ? 10 : 8,
    elevation: isDark ? 3 : 1,
  };
}

export function getModalShadow(isDark: boolean): ViewStyle {
  return {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: isDark ? 0.65 : 0.16,
    shadowRadius: 32,
    elevation: 16,
  };
}

export function getGoldGlowShadow(): ViewStyle {
  return {
    shadowColor: '#B8863B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.38,
    shadowRadius: 14,
    elevation: 4,
  };
}

export function getDangerGlowShadow(): ViewStyle {
  return {
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  };
}

export const shadows = {
  card: getCardShadow,
  subcard: getSubcardShadow,
  modal: getModalShadow,
  goldGlow: getGoldGlowShadow,
  dangerGlow: getDangerGlowShadow,
} as const;

