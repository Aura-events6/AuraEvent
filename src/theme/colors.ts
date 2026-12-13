/**
 * Aura Design System - Colors & Semantic Tokens
 * Extracted from the Royal Palace Glassmorphism reference design language.
 */

import { OPTICAL_THEME } from './opticalSurfaceTokens';

export const colors = {
  // Royal Champagne Gold Scale
  gold: {
    50: '#FCF9F2',
    100: '#F7EFE0',
    200: '#EFE0C2',
    300: '#E4C998',
    400: '#D6AE6B', // Champagne highlight & Dark mode accent
    500: '#C69749', // True Royal Gold (Borders, active nodes)
    600: '#B07E34', // Deep Rich Gold (Light mode text/icons)
    700: '#8E6227',
    800: '#6F4D22',
    900: '#583E1D',
  },

  // Primary Button Gradients (135deg Metallic Champagne Gold)
  goldGradient: OPTICAL_THEME.accents.goldButton.light,
  goldGradientDark: OPTICAL_THEME.accents.goldButton.dark,

  // Ambient Screen Gradients (160deg Warm Ivory / Warm Espresso)
  lightGradient: OPTICAL_THEME.canvas.light.gradient,
  darkGradient: OPTICAL_THEME.canvas.dark.gradient,

  // Fixed Contrast Colors
  onGold: '#FFFFFF',
  onSuccess: '#FFFFFF',
  onDanger: '#FFFFFF',
  white: '#FFFFFF',
  black: '#000000',

  // Light Mode Tokens (Warm Ivory Elevation & Calibrated Contrast)
  light: {
    // Screen & Backdrop
    background: '#FCFBF9',
    backgroundSecondary: '#F5F1EA',
    backgroundTertiary: '#EFECE6',
    backdrop: 'rgba(28, 25, 23, 0.48)',

    // 4-Tier Surface Elevation (100% Opaque Optical Match)
    card: OPTICAL_THEME.surface.light.cardSolid,
    cardBorder: OPTICAL_THEME.surface.light.cardBorder,
    subcard: OPTICAL_THEME.surface.light.subcardBg,
    subcardBorder: OPTICAL_THEME.surface.light.subcardBorder,
    controlSurface: OPTICAL_THEME.surface.light.controlBg,
    controlBorder: OPTICAL_THEME.surface.light.controlBorder,
    readonlySurface: OPTICAL_THEME.surface.light.cardSolid,
    modalSurface: OPTICAL_THEME.surface.light.modalBg,
    modalBorder: OPTICAL_THEME.surface.light.modalBorder,
    modalHeaderSurface: OPTICAL_THEME.surface.light.subcardBg,

    // Inputs & Focus
    input: OPTICAL_THEME.surface.light.controlBg,
    inputBorder: OPTICAL_THEME.surface.light.controlBorder,
    focusBorder: '#C69749',
    focusRing: 'rgba(198, 151, 73, 0.28)',
    floatingLabelBg: OPTICAL_THEME.surface.light.controlBg,

    // Typography Hierarchy
    text: OPTICAL_THEME.text.light.primary,
    textSecondary: OPTICAL_THEME.text.light.secondary,
    textMuted: OPTICAL_THEME.text.light.muted,
    textSubtle: 'rgba(28, 25, 23, 0.45)',

    // Brand & Semantic Accents
    accent: OPTICAL_THEME.accents.gold.light.text,
    accentBg: OPTICAL_THEME.accents.gold.light.bg,
    goldText: OPTICAL_THEME.accents.gold.light.text,
    goldPillBg: OPTICAL_THEME.accents.gold.light.bg,
    emeraldText: OPTICAL_THEME.accents.emerald.light.text,
    emeraldPillBg: OPTICAL_THEME.accents.emerald.light.bg,
    amberText: OPTICAL_THEME.accents.amber.light.text,
    amberPillBg: OPTICAL_THEME.accents.amber.light.bg,
    roseText: OPTICAL_THEME.accents.rose.light.text,
    rosePillBg: OPTICAL_THEME.accents.rose.light.bg,
    infoText: '#4F46E5',
    infoPillBg: 'rgba(99, 102, 241, 0.12)',
    neutralPillBg: OPTICAL_THEME.accents.neutral.light.bg,

    // Borders, Dividers & Ambient Glows
    border: 'rgba(198, 151, 73, 0.15)',
    divider: 'rgba(198, 151, 73, 0.15)',
    subtleBorder: 'rgba(28, 25, 23, 0.08)',
    openBorder: 'rgba(16, 185, 129, 0.34)',
    warningBorder: 'rgba(245, 158, 11, 0.36)',
    dangerBorder: 'rgba(244, 63, 94, 0.34)',
    shadow: 'rgba(28, 25, 23, 0.055)',
    freeSlotBorder: 'rgba(198, 151, 73, 0.45)',
    ambientGlowTop: 'rgba(214, 174, 107, 0.11)',
    ambientGlowBottom: 'rgba(198, 151, 73, 0.07)',
    switchTrackOff: 'rgba(120, 113, 108, 0.30)',
    tabInactive: 'rgba(40, 36, 32, 0.55)',
  },

  // Dark Mode Tokens (Progressive Luminance Elevation + Warm Espresso Undertone)
  dark: {
    // Screen & Backdrop
    background: '#0F0E0C',
    backgroundSecondary: '#141210',
    backgroundTertiary: '#171512',
    backdrop: 'rgba(0, 0, 0, 0.72)',

    // 4-Tier Surface Elevation (100% Opaque Optical Match)
    card: OPTICAL_THEME.surface.dark.cardSolid,
    cardBorder: OPTICAL_THEME.surface.dark.cardBorder,
    subcard: OPTICAL_THEME.surface.dark.subcardBg,
    subcardBorder: OPTICAL_THEME.surface.dark.subcardBorder,
    controlSurface: OPTICAL_THEME.surface.dark.controlBg,
    controlBorder: OPTICAL_THEME.surface.dark.controlBorder,
    readonlySurface: '#1F1C18',
    modalSurface: OPTICAL_THEME.surface.dark.modalBg,
    modalBorder: OPTICAL_THEME.surface.dark.modalBorder,
    modalHeaderSurface: '#23201C',

    // Inputs & Focus
    input: OPTICAL_THEME.surface.dark.controlBg,
    inputBorder: OPTICAL_THEME.surface.dark.controlBorder,
    focusBorder: '#E5C687',
    focusRing: 'rgba(229, 198, 135, 0.24)',
    floatingLabelBg: OPTICAL_THEME.surface.dark.modalBg,

    // Typography Hierarchy (Anti-Halation Alabaster)
    text: OPTICAL_THEME.text.dark.primary,
    textSecondary: OPTICAL_THEME.text.dark.secondary,
    textMuted: OPTICAL_THEME.text.dark.muted,
    textSubtle: 'rgba(245, 242, 235, 0.45)',

    // Brand & Semantic Accents (Lifted for Dark Mode)
    accent: OPTICAL_THEME.accents.gold.dark.text,
    accentBg: OPTICAL_THEME.accents.gold.dark.bg,
    goldText: OPTICAL_THEME.accents.gold.dark.text,
    goldPillBg: OPTICAL_THEME.accents.gold.dark.bg,
    emeraldText: OPTICAL_THEME.accents.emerald.dark.text,
    emeraldPillBg: OPTICAL_THEME.accents.emerald.dark.bg,
    amberText: OPTICAL_THEME.accents.amber.dark.text,
    amberPillBg: OPTICAL_THEME.accents.amber.dark.bg,
    roseText: OPTICAL_THEME.accents.rose.dark.text,
    rosePillBg: OPTICAL_THEME.accents.rose.dark.bg,
    infoText: '#A5B4FC',
    infoPillBg: 'rgba(165, 180, 252, 0.14)',
    neutralPillBg: OPTICAL_THEME.accents.neutral.dark.bg,

    // Borders, Dividers & Ambient Glows
    border: 'rgba(229, 198, 135, 0.14)',
    divider: 'rgba(229, 198, 135, 0.14)',
    subtleBorder: 'rgba(255, 255, 255, 0.08)',
    openBorder: 'rgba(74, 222, 128, 0.28)',
    warningBorder: 'rgba(251, 191, 36, 0.30)',
    dangerBorder: 'rgba(251, 113, 133, 0.30)',
    shadow: 'rgba(0, 0, 0, 0.62)',
    freeSlotBorder: 'rgba(214, 174, 107, 0.35)',
    ambientGlowTop: 'rgba(229, 198, 135, 0.08)',
    ambientGlowBottom: 'rgba(198, 151, 73, 0.05)',
    switchTrackOff: 'rgba(143, 136, 125, 0.32)',
    tabInactive: 'rgba(245, 242, 235, 0.55)',
  },

  // Semantic Status Colors (Mode-Aware Lifted Values)
  status: {
    success: {
      light: '#047857',
      dark: '#4ADE80',
      solid: '#10B981',
      bgLight: 'rgba(16, 185, 129, 0.14)',
      bgDark: 'rgba(74, 222, 128, 0.14)',
    },
    danger: {
      light: '#E11D48',
      dark: '#FB7185',
      solid: '#EF4444',
      bgLight: 'rgba(244, 63, 94, 0.12)',
      bgDark: 'rgba(251, 113, 133, 0.15)',
    },
    warning: {
      light: '#B45309',
      dark: '#FBBF24',
      solid: '#F59E0B',
      bgLight: 'rgba(245, 158, 11, 0.14)',
      bgDark: 'rgba(251, 191, 36, 0.14)',
    },
    info: {
      light: '#4F46E5',
      dark: '#A5B4FC',
      solid: '#6366F1',
      bgLight: 'rgba(99, 102, 241, 0.12)',
      bgDark: 'rgba(165, 180, 252, 0.14)',
    },
  },
};

export type ThemeMode = 'light' | 'dark';
export type ThemePalette = typeof colors.light | typeof colors.dark;
export type SemanticVariant = 'gold' | 'emerald' | 'amber' | 'rose' | 'info' | 'neutral';

export function getThemeColors(isDark: boolean): ThemePalette {
  return isDark ? colors.dark : colors.light;
}

export interface SemanticTone {
  text: string;
  bg: string;
  border: string;
}

export function getSemanticTone(isDark: boolean, variant: SemanticVariant = 'gold'): SemanticTone {
  const t = getThemeColors(isDark);
  switch (variant) {
    case 'emerald':
      return {
        text: t.emeraldText,
        bg: t.emeraldPillBg,
        border: t.openBorder,
      };
    case 'amber':
      return {
        text: t.amberText,
        bg: t.amberPillBg,
        border: t.warningBorder,
      };
    case 'rose':
      return {
        text: t.roseText,
        bg: t.rosePillBg,
        border: t.dangerBorder,
      };
    case 'info':
      return {
        text: t.infoText,
        bg: t.infoPillBg,
        border: isDark ? 'rgba(165, 180, 252, 0.28)' : 'rgba(99, 102, 241, 0.28)',
      };
    case 'neutral':
      return {
        text: t.textSecondary,
        bg: t.neutralPillBg,
        border: t.cardBorder,
      };
    case 'gold':
    default:
      return {
        text: t.goldText,
        bg: t.goldPillBg,
        border: t.subcardBorder,
      };
  }
}
