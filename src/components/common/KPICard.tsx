import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  StyleSheet,
  StyleProp,
  ViewStyle,
  GestureResponderEvent,
} from 'react-native';
import { LucideIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react-native';
import { getThemeColors, getSemanticTone, SemanticVariant } from '../../theme/colors';
import { typography, tabularNumbers } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { radius } from '../../theme/radius';
import { OPTICAL_THEME } from '../../theme/opticalSurfaceTokens';
import { RollingNumberTicker } from '../dashboard/RollingNumberTicker';
import { AppCard } from './AppCard';
import { IconContainer } from './IconContainer';
import { StatusBadge } from './StatusBadge';
import { useAuth } from '../../context/AuthContext';

export interface KPITrend {
  value: string;
  direction?: 'up' | 'down' | 'neutral';
}

export interface KPICardProps {
  label: string;
  value?: string;
  numericValue?: number;
  isCurrency?: boolean;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  subtitle?: string;
  comparisonText?: string;
  trend?: KPTrendCompat;
  statusLabel?: string;
  statusVariant?: SemanticVariant;
  subtitleVariant?: SemanticVariant;
  icon?: LucideIcon;
  iconElement?: React.ReactNode;
  variant?: SemanticVariant;
  size?: 'sm' | 'md' | 'hero';
  loading?: boolean;
  pulseIcon?: boolean;
  selected?: boolean;
  accentBorder?: boolean;
  isDark?: boolean;
  onPress?: (e: GestureResponderEvent) => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

type KPTrendCompat = KPITrend;

/**
 * Standardized KPI / Statistic card shared across Dashboard, Calendar,
 * Analytics, Khatabook, Customer Profile, and SuperAdmin screens.
 */
export const KPICard: React.FC<KPICardProps> = ({
  label,
  value,
  numericValue,
  isCurrency = false,
  prefix = '',
  suffix = '',
  decimals = 0,
  subtitle,
  comparisonText,
  trend,
  statusLabel,
  statusVariant,
  subtitleVariant,
  icon: Icon,
  iconElement,
  variant = 'gold',
  size = 'md',
  loading = false,
  pulseIcon = false,
  selected = false,
  accentBorder = false,
  isDark: isDarkProp,
  onPress,
  accessibilityLabel,
  style,
}) => {
  const { theme } = useAuth();
  const isDark = isDarkProp ?? theme === 'dark';
  const t = getThemeColors(isDark);
  const tone = getSemanticTone(isDark, variant);
  const subtitleTone = getSemanticTone(isDark, subtitleVariant ?? variant);

  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (pulseIcon) {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 0.55,
            duration: 850,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 850,
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
      return () => loop.stop();
    } else {
      pulseAnim.setValue(1);
    }
  }, [pulseIcon, pulseAnim]);

  const valueTypography =
    size === 'hero'
      ? typography.heroValue
      : size === 'sm'
      ? typography.kpiValueCompact
      : typography.kpiValue;

  const iconBoxSize = size === 'sm' ? 'sm' : 'md';
  const iconPixelSize = size === 'sm' ? 16 : 20;

  const trendColor =
    trend?.direction === 'up'
      ? t.emeraldText
      : trend?.direction === 'down'
      ? t.roseText
      : t.textSecondary;

  return (
    <AppCard
      variant="glass"
      padding={size === 'sm' ? 'md' : 'lg'}
      accent={accentBorder ? variant : undefined}
      selected={selected}
      loading={loading}
      isDark={isDark}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel || `${label}: ${value ?? numericValue ?? ''}`}
      style={[
        styles.card,
        style,
      ]}
    >
      <View style={styles.row}>
        <View style={styles.textCol}>
          <View style={styles.labelRow}>
            <Text numberOfLines={1} style={[typography.kpiLabel, { color: t.textMuted }]}>
              {label}
            </Text>
            {statusLabel ? (
              <StatusBadge
                label={statusLabel}
                variant={statusVariant || variant}
                size="sm"
                isDark={isDark}
              />
            ) : null}
          </View>

          {numericValue !== undefined ? (
            <RollingNumberTicker
              targetValue={numericValue}
              isCurrency={isCurrency}
              prefix={prefix}
              suffix={suffix}
              decimals={decimals}
              fallbackText={value}
              style={[valueTypography, styles.valueSpacing, tabularNumbers, { color: t.text }]}
            />
          ) : (
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.78}
              style={[valueTypography, styles.valueSpacing, tabularNumbers, { color: t.text }]}
            >
              {value ?? '—'}
            </Text>
          )}

          {(subtitle || trend || comparisonText) ? (
            <View style={styles.footerRow}>
              {subtitle ? (
                <Text
                  numberOfLines={1}
                  style={[
                    typography.caption,
                    { color: subtitleTone.text, flexShrink: 1 },
                  ]}
                >
                  {subtitle}
                </Text>
              ) : null}

              {trend ? (
                <View style={styles.trendPill}>
                  {trend.direction === 'up' ? (
                    <ArrowUpRight size={12} color={trendColor} strokeWidth={2.5} />
                  ) : trend.direction === 'down' ? (
                    <ArrowDownRight size={12} color={trendColor} strokeWidth={2.5} />
                  ) : null}
                  <Text style={[typography.micro, { color: trendColor }]}>
                    {trend.value}
                  </Text>
                </View>
              ) : null}

              {comparisonText ? (
                <Text numberOfLines={1} style={[typography.micro, { color: t.textMuted }]}>
                  {comparisonText}
                </Text>
              ) : null}
            </View>
          ) : null}
        </View>

        {(Icon || iconElement) ? (
          <Animated.View style={{ opacity: pulseIcon ? pulseAnim : 1 }}>
            <IconContainer variant={variant} size={iconBoxSize} isDark={isDark}>
              {iconElement ?? (Icon ? <Icon size={iconPixelSize} color={tone.text} strokeWidth={2.3} /> : null)}
            </IconContainer>
          </Animated.View>
        ) : null}
      </View>
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: OPTICAL_THEME.layout.cardRadius,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  textCol: {
    flex: 1,
    minWidth: 0,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  valueSpacing: {
    marginTop: spacing.xxs,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.xxs,
  },
  trendPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
});

