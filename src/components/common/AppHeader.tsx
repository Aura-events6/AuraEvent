import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  useWindowDimensions,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { getThemeColors } from '../../theme/colors';
import { glassStyles } from '../../theme/glass';
import { typography } from '../../theme/typography';
import { spacing, layout } from '../../theme/spacing';
import { radius } from '../../theme/radius';
import { OPTICAL_THEME } from '../../theme/opticalSurfaceTokens';
import { OpticalCard } from './OpticalCard';
import { IconContainer } from './IconContainer';
import { StatusBadge } from './StatusBadge';
import { useAuth } from '../../context/AuthContext';

export interface AppHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  leftIcon?: React.ReactNode;
  badgeLabel?: string;
  badgeVariant?: 'gold' | 'emerald' | 'amber' | 'rose' | 'info' | 'neutral';
  rightActions?: React.ReactNode;
  isDark?: boolean;
  floating?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Standardized screen header supporting both brand-emblem floating headers
 * and back-navigation subscreen headers.
 */
export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  subtitle,
  onBack,
  leftIcon,
  badgeLabel,
  badgeVariant = 'emerald',
  rightActions,
  isDark: isDarkProp,
  floating = true,
  style,
}) => {
  const { theme } = useAuth();
  const isDark = isDarkProp ?? theme === 'dark';
  const t = getThemeColors(isDark);
  const { width } = useWindowDimensions();
  const isMobile = width < 600;

  const headerBody = (
    <>
      <View style={styles.leftRow}>
        {onBack ? (
          <Pressable
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={({ pressed }) => [
              styles.backBtn,
              glassStyles.getControlStyle(isDark),
              pressed ? { transform: [{ scale: OPTICAL_THEME.layout.pressScale }] } : null,
            ]}
          >
            <ArrowLeft size={19} color={t.text} strokeWidth={2.2} />
          </Pressable>
        ) : leftIcon ? (
          <IconContainer variant="goldGradient" size="md" isDark={isDark}>
            {leftIcon}
          </IconContainer>
        ) : null}

        <View style={styles.titleCol}>
          <View style={styles.titleLine}>
            <Text numberOfLines={1} style={[typography.screenTitle, { color: t.text, flexShrink: 1 }]}>
              {title}
            </Text>
            {badgeLabel ? (
              <StatusBadge
                label={badgeLabel}
                variant={badgeVariant}
                size="sm"
                dot
                isDark={isDark}
              />
            ) : null}
          </View>
          {subtitle ? (
            <Text numberOfLines={1} style={[typography.caption, { color: t.textMuted, marginTop: 1 }]}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      {rightActions ? <View style={styles.rightRow}>{rightActions}</View> : null}
    </>
  );

  return (
    <View
      style={[
        styles.wrapper,
        {
          paddingTop: Platform.OS === 'android' ? 24 : 12,
          paddingHorizontal: isMobile ? layout.screenPaddingMobile : layout.screenPaddingTablet,
        },
        style,
      ]}
    >
      {floating ? (
        <OpticalCard
          isDark={isDark}
          radius={OPTICAL_THEME.layout.cardRadius}
          style={styles.bar}
        >
          {headerBody}
        </OpticalCard>
      ) : (
        <View
          style={[
            styles.bar,
            {
              borderBottomWidth: 1,
              borderBottomColor: t.divider,
            },
          ]}
        >
          {headerBody}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    marginBottom: spacing.xs,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.xl,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
    minWidth: 0,
  },
  backBtn: {
    width: layout.touchTargetMin,
    height: layout.touchTargetMin,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  titleCol: {
    flex: 1,
    minWidth: 0,
  },
  titleLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 0,
  },
});

