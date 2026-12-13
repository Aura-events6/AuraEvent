import React from 'react';
import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { getThemeColors, getSemanticTone, SemanticVariant } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { AppCard, AppCardPadding, AppCardVariant } from './AppCard';
import { IconContainer } from './IconContainer';
import { StatusBadge } from './StatusBadge';
import { useAuth } from '../../context/AuthContext';

export interface DashboardCardProps {
  title?: string;
  subtitle?: string;
  icon?: LucideIcon;
  variant?: SemanticVariant;
  surface?: AppCardVariant;
  padding?: AppCardPadding;
  badgeLabel?: string;
  badgeVariant?: SemanticVariant;
  headerRight?: React.ReactNode;
  footer?: React.ReactNode;
  loading?: boolean;
  isDark?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/**
 * Standardized Dashboard content container for charts, lists, financial blocks,
 * and summary cards, sharing the same header/divider/surface language.
 */
export const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  subtitle,
  icon: Icon,
  variant = 'gold',
  surface = 'glass',
  padding = 'lg',
  badgeLabel,
  badgeVariant,
  headerRight,
  footer,
  loading = false,
  isDark: isDarkProp,
  onPress,
  style,
  children,
}) => {
  const { theme } = useAuth();
  const isDark = isDarkProp ?? theme === 'dark';
  const t = getThemeColors(isDark);
  const tone = getSemanticTone(isDark, variant);

  const hasHeader = Boolean(title || subtitle || Icon || badgeLabel || headerRight);

  return (
    <AppCard
      variant={surface}
      padding={padding}
      loading={loading}
      isDark={isDark}
      onPress={onPress}
      style={style}
    >
      {hasHeader ? (
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            {Icon ? (
              <IconContainer variant={variant} size="sm" isDark={isDark}>
                <Icon size={17} color={tone.text} strokeWidth={2.2} />
              </IconContainer>
            ) : null}
            <View style={styles.titleCol}>
              {title ? (
                <Text numberOfLines={1} style={[typography.cardTitle, { color: t.text }]}>
                  {title}
                </Text>
              ) : null}
              {subtitle ? (
                <Text numberOfLines={2} style={[typography.subtitle, { color: t.textMuted, marginTop: 1 }]}>
                  {subtitle}
                </Text>
              ) : null}
            </View>
          </View>

          <View style={styles.headerRight}>
            {badgeLabel ? (
              <StatusBadge
                label={badgeLabel}
                variant={badgeVariant || variant}
                size="sm"
                isDark={isDark}
              />
            ) : null}
            {headerRight}
          </View>
        </View>
      ) : null}

      <View>{children}</View>

      {footer ? (
        <View style={[styles.footer, { borderTopColor: t.divider }]}>{footer}</View>
      ) : null}
    </AppCard>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.base,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
    minWidth: 0,
  },
  titleCol: {
    flex: 1,
    minWidth: 0,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flexShrink: 0,
  },
  footer: {
    marginTop: spacing.base,
    paddingTop: spacing.md,
    borderTopWidth: 1,
  },
});

