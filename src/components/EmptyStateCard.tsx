import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  CheckCheck,
  CalendarPlus,
  Clock,
  WifiOff,
  ChevronRight,
} from 'lucide-react-native';
import { useAuth } from '../context/AuthContext';
import { colors, getThemeColors, SemanticVariant } from '../theme/colors';
import { radius } from '../theme/radius';
import { spacing, layout } from '../theme/spacing';
import { typography } from '../theme/typography';
import { getGoldGlowShadow, getSubcardShadow } from '../theme/shadows';
import { AppCard } from './common/AppCard';

export type EmptyStateVariant = 'settled' | 'no-bookings' | 'timeline-empty' | 'error';

export interface EmptyStateCardProps {
  variant: EmptyStateVariant;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const EmptyStateCard: React.FC<EmptyStateCardProps> = ({
  variant,
  title,
  description,
  actionLabel,
  onAction,
  compact = false,
  style,
}) => {
  const { theme } = useAuth();
  const isDark = theme === 'dark';
  const t = getThemeColors(isDark);

  const getConfig = (): {
    overline: string;
    title: string;
    description: string;
    actionLabel: string;
    icon: React.ReactNode;
    badgeColors: [string, string];
    ringBorder: string;
    glowBg: string;
    accent: SemanticVariant;
    isPrimaryCta: boolean;
  } => {
    switch (variant) {
      case 'settled':
        return {
          overline: 'AUDIT VERIFIED • 2026 CALENDAR',
          title: title || 'All Receivables Reconciled',
          description:
            description ||
            'Every client contract is settled. Zero overdue accounts or disputed balances across all active bookings.',
          actionLabel: actionLabel || 'View All Bookings →',
          icon: <CheckCheck size={20} color={colors.white} strokeWidth={2.5} />,
          badgeColors: ['#10B981', '#059669'],
          ringBorder: t.openBorder,
          glowBg: t.emeraldPillBg,
          accent: 'emerald',
          isPrimaryCta: false,
        };
      case 'no-bookings':
        return {
          overline: 'RESERVATION PIPELINE OPEN',
          title: title || 'No Dates Occupied for 2026',
          description:
            description ||
            'Your grand hall calendar is ready for prestigious reservations. Lock in your first booking to activate live financial analytics.',
          actionLabel: actionLabel || '+ Reserve Grand Event',
          icon: <CalendarPlus size={20} color={colors.white} strokeWidth={2.2} />,
          badgeColors: [...(isDark ? colors.goldGradientDark : colors.goldGradient)] as [string, string],
          ringBorder: t.controlBorder,
          glowBg: t.goldPillBg,
          accent: 'gold',
          isPrimaryCta: true,
        };
      case 'timeline-empty':
        return {
          overline: 'ACTIVITY CHRONICLE',
          title: title || 'Upcoming Functions on Schedule',
          description:
            description ||
            'Real-time execution logs, digital tax receipts, and payment settlements will cascade here once your upcoming events conclude.',
          actionLabel: actionLabel || 'Inspect Bookings Calendar →',
          icon: <Clock size={20} color={colors.white} strokeWidth={2.2} />,
          badgeColors: isDark ? ['#44403C', '#292524'] : ['#C69749', '#9E7432'],
          ringBorder: t.subcardBorder,
          glowBg: isDark ? 'rgba(255, 255, 255, 0.03)' : t.goldPillBg,
          accent: 'gold',
          isPrimaryCta: false,
        };
      case 'error':
        return {
          overline: 'CONNECTION PAUSED',
          title: title || 'Unable to Synchronize',
          description:
            description ||
            'Could not retrieve live server data. Please check your network connection and retry.',
          actionLabel: actionLabel || '↻ Tap to Retry',
          icon: <WifiOff size={20} color={colors.white} strokeWidth={2.2} />,
          badgeColors: ['#EF4444', '#DC2626'],
          ringBorder: t.dangerBorder,
          glowBg: t.rosePillBg,
          accent: 'rose',
          isPrimaryCta: false,
        };
    }
  };

  const config = getConfig();

  return (
    <AppCard
      variant="glass"
      padding="none"
      accent={config.accent}
      isDark={isDark}
      style={[
        styles.cardContainer,
        compact && styles.compactCard,
        style,
      ]}
    >
      <View
        pointerEvents="none"
        style={[styles.ambientGlow, { backgroundColor: config.glowBg }]}
      />

      <View style={[styles.outerRing, { borderColor: config.ringBorder }]}>
        <LinearGradient
          colors={config.badgeColors}
          style={[styles.innerBadgeDisc, getSubcardShadow(isDark)]}
        >
          {config.icon}
        </LinearGradient>
      </View>

      <Text style={[typography.overline, styles.overline, { color: t.goldText }]}>
        {config.overline}
      </Text>

      <Text style={[typography.screenTitle, styles.title, { color: t.text }]}>
        {config.title}
      </Text>

      <Text style={[typography.subtitle, styles.description, { color: t.textMuted }]}>
        {config.description}
      </Text>

      {config.actionLabel && onAction && (
        <View style={styles.actionContainer}>
          {config.isPrimaryCta ? (
            <Pressable
              onPress={onAction}
              accessibilityRole="button"
              accessibilityLabel={config.actionLabel}
              style={({ pressed }) => [
                styles.primaryBtnWrapper,
                getGoldGlowShadow(),
                pressed ? { transform: [{ scale: 0.965 }] } : null,
              ]}
            >
              <LinearGradient
                colors={isDark ? colors.goldGradientDark : colors.goldGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.primaryBtn}
              >
                <Text style={[typography.buttonCompact, styles.primaryBtnText]}>
                  {config.actionLabel}
                </Text>
                <ChevronRight size={15} color={colors.white} strokeWidth={2.5} />
              </LinearGradient>
            </Pressable>
          ) : (
            <Pressable
              onPress={onAction}
              accessibilityRole="button"
              accessibilityLabel={config.actionLabel}
              style={({ pressed }) => [
                styles.ghostBtn,
                {
                  borderColor: t.controlBorder,
                  backgroundColor: t.goldPillBg,
                },
                pressed ? { transform: [{ scale: 0.965 }] } : null,
              ]}
            >
              <Text style={[typography.buttonCompact, { color: t.goldText }]}>
                {config.actionLabel}
              </Text>
            </Pressable>
          )}
        </View>
      )}
    </AppCard>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  compactCard: {
    width: 250,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  ambientGlow: {
    position: 'absolute',
    top: -20,
    left: -20,
    right: -20,
    bottom: -20,
    borderRadius: radius.xxl,
    opacity: 0.35,
  },
  outerRing: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  innerBadgeDisc: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overline: {
    textAlign: 'center',
    marginBottom: spacing.xxs,
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  description: {
    textAlign: 'center',
    maxWidth: 340,
    marginBottom: spacing.lg,
  },
  actionContainer: {
    marginTop: 2,
    width: '100%',
    alignItems: 'center',
  },
  primaryBtnWrapper: {
    borderRadius: radius.full,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.full,
    minHeight: layout.touchTargetMin,
    gap: spacing.xs,
  },
  primaryBtnText: {
    color: colors.onGold,
  },
  ghostBtn: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.full,
    borderWidth: 1,
    minHeight: layout.touchTargetMin,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
