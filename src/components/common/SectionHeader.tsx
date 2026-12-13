import React from 'react';
import { View, Text, Pressable, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { getThemeColors, SemanticVariant } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, layout } from '../../theme/spacing';
import { StatusBadge } from './StatusBadge';
import { useAuth } from '../../context/AuthContext';

export interface SectionHeaderProps {
  title: string;
  count?: number;
  badgeLabel?: string;
  badgeVariant?: SemanticVariant;
  subtitle?: string;
  actionLabel?: string;
  onPressAction?: () => void;
  rightElement?: React.ReactNode;
  uppercase?: boolean;
  isDark?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Standardized section header matching the reference HTML section title + badge + action pattern.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  count,
  badgeLabel,
  badgeVariant = 'gold',
  subtitle,
  actionLabel,
  onPressAction,
  rightElement,
  uppercase = false,
  isDark: isDarkProp,
  style,
}) => {
  const { theme } = useAuth();
  const isDark = isDarkProp ?? theme === 'dark';
  const t = getThemeColors(isDark);

  const pillText = badgeLabel ?? (count !== undefined ? String(count) : undefined);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.leftCol}>
        <View style={styles.titleRow}>
          <Text
            numberOfLines={1}
            style={[
              uppercase ? typography.overline : typography.sectionTitle,
              { color: uppercase ? t.goldText : t.text },
            ]}
          >
            {title}
          </Text>
          {pillText !== undefined ? (
            <StatusBadge
              label={pillText}
              variant={badgeVariant}
              size="sm"
              isDark={isDark}
            />
          ) : null}
        </View>
        {subtitle ? (
          <Text numberOfLines={1} style={[typography.subtitle, { color: t.textMuted, marginTop: 2 }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <View style={styles.rightCol}>
        {actionLabel && onPressAction ? (
          <Pressable
            onPress={onPressAction}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={actionLabel}
            style={({ pressed }) => [
              styles.actionBtn,
              pressed ? { transform: [{ scale: 0.96 }] } : null,
            ]}
          >
            <Text style={[typography.buttonCompact, { color: t.goldText }]}>
              {actionLabel}
            </Text>
          </Pressable>
        ) : null}
        {rightElement}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingHorizontal: 2,
    marginBottom: spacing.md,
  },
  leftCol: {
    flex: 1,
    minWidth: 0,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 0,
  },
  actionBtn: {
    minHeight: layout.touchTargetMin,
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
});

