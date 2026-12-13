import { ViewStyle, TextStyle } from 'react-native';
import { getThemeColors, getSemanticTone, SemanticVariant } from './colors';
import { radius } from './radius';
import { getCardShadow, getSubcardShadow, getModalShadow } from './shadows';

export const glassStyles = {
  // Border Radii adhering to the centralized radius system
  radius,

  // Tier 1: Primary Glassmorphic Card Style
  getCardStyle: (isDark: boolean): ViewStyle => {
    const t = getThemeColors(isDark);
    return {
      backgroundColor: t.card,
      borderColor: t.cardBorder,
      borderWidth: 1,
      borderRadius: radius.xl,
      ...getCardShadow(isDark),
    };
  },

  // Tier 2: Subcard / Nested Surface Style
  getSubcardStyle: (isDark: boolean): ViewStyle => {
    const t = getThemeColors(isDark);
    return {
      backgroundColor: t.subcard,
      borderColor: t.subcardBorder,
      borderWidth: 1,
      borderRadius: radius.lg,
      ...getSubcardShadow(isDark),
    };
  },

  // Tier 3: Elevated Interactive Control Surface
  getControlStyle: (isDark: boolean): ViewStyle => {
    const t = getThemeColors(isDark);
    return {
      backgroundColor: t.controlSurface,
      borderColor: t.controlBorder,
      borderWidth: 1,
      borderRadius: radius.md,
    };
  },

  // Tier 4: Modal / Sheet Surface
  getModalStyle: (isDark: boolean): ViewStyle => {
    const t = getThemeColors(isDark);
    return {
      backgroundColor: t.modalSurface,
      borderColor: t.controlBorder,
      borderWidth: 1,
      borderRadius: radius.sheet,
      ...getModalShadow(isDark),
    };
  },

  // Input style for given mode
  getInputStyle: (isDark: boolean): TextStyle => {
    const t = getThemeColors(isDark);
    return {
      backgroundColor: t.input,
      borderColor: t.inputBorder,
      borderWidth: 1.5,
      borderRadius: radius.md,
      color: t.text,
    };
  },

  // Pill / badge background
  getPillStyle: (
    isDark: boolean,
    colorType: 'gold' | 'success' | 'danger' | 'warning' | 'info' | 'neutral' = 'gold'
  ): ViewStyle => {
    const variantMap: Record<string, SemanticVariant> = {
      gold: 'gold',
      success: 'emerald',
      danger: 'rose',
      warning: 'amber',
      info: 'info',
      neutral: 'neutral',
    };
    const tone = getSemanticTone(isDark, variantMap[colorType] || 'gold');
    return {
      backgroundColor: tone.bg,
      borderRadius: radius.full,
      paddingHorizontal: 10,
      paddingVertical: 4,
    };
  },
};
