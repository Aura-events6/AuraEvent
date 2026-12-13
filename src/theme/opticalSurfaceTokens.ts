/**
 * Aura Design System - Zero-Blur Optical Match Tokens
 * Mathematically pre-blended 100% opaque surface fills, specular highlights,
 * warm ambient shadows, semantic pills, and layout rhythm.
 */

import type { FontVariant } from 'react-native';

export const OPTICAL_THEME = {
  // Screen Canvas (Cards MUST sit on this warm canvas, never pure #FFFFFF)
  canvas: {
    light: {
      gradient: ['#FCFBF9', '#F5F1EA', '#EFECE6'] as const,
      solidFallback: '#F5F1EA',
    },
    dark: {
      gradient: ['#0F0E0C', '#141210', '#171512'] as const,
      solidFallback: '#141210',
    },
  },

  // Surface Elevation Tiers (100% Opaque Optical Matches)
  surface: {
    light: {
      // Tier 1: Primary Cards (KPI, Header, Pending Dues, Timeline, Empty State)
      cardGradient: ['#FDFBF7', '#F8F4EC'] as const,
      cardSolid: '#FAF7F2',
      cardBorder: 'rgba(198, 151, 73, 0.14)',      // Subtle warm edge for Android/iOS contrast
      cardSpecularTop: 'rgba(255, 255, 255, 0.96)', // 1px inner top rim

      // Tier 2: Nested Subcards / Breakdown Boxes
      subcardBg: '#F6F1E8',
      subcardBorder: 'rgba(198, 151, 73, 0.20)',

      // Tier 3: Interactive Controls, Inputs, Pills, Search Button
      controlBg: '#FDFBF7',
      controlBorder: 'rgba(198, 151, 73, 0.28)',

      // Tier 4: Modals & Bottom Sheets
      modalBg: '#FFFDFA',
      modalBorder: 'rgba(198, 151, 73, 0.24)',

      // Soft Warm Shadow (Safe on opaque surfaces)
      shadow: {
        shadowColor: '#583E1D',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.06,
        shadowRadius: 20,
        elevation: 2,
      },
    },

    dark: {
      // Tier 1: Primary Cards (Warm Espresso, NOT cold grey/black)
      cardGradient: ['#211E1A', '#181613'] as const,
      cardSolid: '#1D1A16',
      cardBorder: 'rgba(229, 198, 135, 0.16)',
      cardSpecularTop: 'rgba(255, 248, 235, 0.10)',

      // Tier 2: Nested Subcards (+3% luminance step)
      subcardBg: '#24211D',
      subcardBorder: 'rgba(229, 198, 135, 0.14)',

      // Tier 3: Interactive Controls (+7% luminance step)
      controlBg: '#2E2A25',
      controlBorder: 'rgba(229, 198, 135, 0.26)',

      // Tier 4: Modals & Bottom Sheets
      modalBg: '#26231F',
      modalBorder: 'rgba(229, 198, 135, 0.22)',

      shadow: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 14 },
        shadowOpacity: 0.50,
        shadowRadius: 24,
        elevation: 5,
      },
    },
  },

  // Typography Hierarchy (Anti-Halation Alabaster in Dark, Warm Espresso in Light)
  text: {
    light: { primary: '#1C1917', secondary: '#57534E', muted: '#78716C' },
    dark:  { primary: '#F5F2EB', secondary: '#C7C1B8', muted: '#8F887D' },
  },

  // Brand Gold & Semantic Accents (Fill-Only Pills — NO Borders)
  accents: {
    goldButton: {
      light: ['#D6AE6B', '#B8863B'] as const,
      dark:  ['#DFB978', '#C29142'] as const,
    },
    gold: {
      light: { text: '#9A6B26', bg: 'rgba(198, 151, 73, 0.14)' },
      dark:  { text: '#E5C687', bg: 'rgba(229, 198, 135, 0.14)' },
    },
    emerald: {
      light: { text: '#047857', bg: 'rgba(16, 185, 129, 0.14)' },
      dark:  { text: '#4ADE80', bg: 'rgba(74, 222, 128, 0.14)' },
    },
    amber: {
      light: { text: '#B45309', bg: 'rgba(245, 158, 11, 0.14)' },
      dark:  { text: '#FBBF24', bg: 'rgba(251, 191, 36, 0.14)' },
    },
    rose: {
      light: { text: '#E11D48', bg: 'rgba(244, 63, 94, 0.12)' },
      dark:  { text: '#FB7185', bg: 'rgba(251, 113, 133, 0.15)' },
    },
    neutral: {
      light: { text: '#57534E', bg: 'rgba(120, 113, 108, 0.12)' },
      dark:  { text: '#C7C1B8', bg: 'rgba(199, 193, 184, 0.12)' },
    },
  },

  // Layout & Geometry
  layout: {
    screenPaddingX: 16,
    sectionGap: 28,
    kpiRowGap: 14,
    kpiCellWidth: '48.1%',
    cardRadius: 24,
    timelineCardRadius: 22,
    cardPadding: 20,
    iconBoxSize: 44,
    iconBoxRadius: 16,
    touchMin: 44,
    pressScale: 0.965,
  },

  typography: {
    kpiLabel:    { fontSize: 12, fontWeight: '500' as const, lineHeight: 16 },
    kpiValue:    { fontSize: 20, fontWeight: '700' as const, letterSpacing: -0.4, lineHeight: 26, fontVariant: ['tabular-nums'] as FontVariant[] },
    kpiSubtitle: { fontSize: 11, fontWeight: '600' as const, lineHeight: 15, fontVariant: ['tabular-nums'] as FontVariant[] },
  },
} as const;
