/**
 * Aura Design System - Typography Hierarchy
 * Calibrated to the reference HTML Inter scale with tabular numerals.
 */

import { TextStyle } from 'react-native';

export const tabularNumbers: TextStyle = {
  fontVariant: ['tabular-nums'],
};

export const typography = {
  // Large hero / banner numerical values
  heroValue: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
    lineHeight: 34,
    fontVariant: ['tabular-nums'],
  } satisfies TextStyle,

  // Standard KPI & Dashboard card numerical value
  kpiValue: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.4,
    lineHeight: 28,
    fontVariant: ['tabular-nums'],
  } satisfies TextStyle,

  // Compact KPI / secondary numerical value
  kpiValueCompact: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 24,
    fontVariant: ['tabular-nums'],
  } satisfies TextStyle,

  // Screen & Modal Header Title
  screenTitle: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 22,
  } satisfies TextStyle,

  // Section Header Title
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 22,
  } satisfies TextStyle,

  // Card Title / Customer Name / Row Heading
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.2,
    lineHeight: 20,
  } satisfies TextStyle,

  // Standard Body Text
  body: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: -0.1,
    lineHeight: 19,
  } satisfies TextStyle,

  // Secondary / Subtitle Text
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: -0.1,
    lineHeight: 17,
  } satisfies TextStyle,

  // KPI Card Top Label
  kpiLabel: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0,
    lineHeight: 16,
  } satisfies TextStyle,

  // KPI Subtitle / Trend / Caption
  caption: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 15,
    fontVariant: ['tabular-nums'],
  } satisfies TextStyle,

  // Status Pill / Micro Badge Text
  micro: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.2,
    lineHeight: 14,
    fontVariant: ['tabular-nums'],
  } satisfies TextStyle,

  // Uppercase Overline Label (Modals, Sections)
  overline: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    lineHeight: 14,
    textTransform: 'uppercase',
  } satisfies TextStyle,

  // Primary CTA Button Label
  buttonPrimary: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.1,
    lineHeight: 18,
  } satisfies TextStyle,

  // Compact / Secondary Button Label
  buttonCompact: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.1,
    lineHeight: 16,
  } satisfies TextStyle,
} as const;

export type TypographyVariant = keyof typeof typography;

