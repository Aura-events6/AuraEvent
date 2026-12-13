import React from 'react';
import {
  View,
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
  GestureResponderEvent,
} from 'react-native';
import { getThemeColors, getSemanticTone, SemanticVariant } from '../../theme/colors';
import { glassStyles } from '../../theme/glass';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { SkeletonShimmer } from '../dashboard/SkeletonShimmer';
import { useAuth } from '../../context/AuthContext';

export type AppCardVariant = 'glass' | 'subcard' | 'control' | 'modal' | 'outlined';
export type AppCardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface AppCardProps {
  children: React.ReactNode;
  variant?: AppCardVariant;
  padding?: AppCardPadding;
  accent?: SemanticVariant;
  selected?: boolean;
  loading?: boolean;
  isDark?: boolean;
  onPress?: (e: GestureResponderEvent) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

const PADDING_MAP: Record<AppCardPadding, number> = {
  none: 0,
  sm: spacing.base,
  md: spacing.lg,
  lg: spacing.xl,
};

/**
 * Centralized Card primitive implementing the 4-tier glass elevation system.
 */
export const AppCard: React.FC<AppCardProps> = ({
  children,
  variant = 'glass',
  padding = 'lg',
  accent,
  selected = false,
  loading = false,
  isDark: isDarkProp,
  onPress,
  disabled = false,
  accessibilityLabel,
  style,
}) => {
  const { theme } = useAuth();
  const isDark = isDarkProp ?? theme === 'dark';
  const t = getThemeColors(isDark);

  const surfaceStyle: ViewStyle = (() => {
    switch (variant) {
      case 'subcard':
        return glassStyles.getSubcardStyle(isDark);
      case 'control':
        return glassStyles.getControlStyle(isDark);
      case 'modal':
        return glassStyles.getModalStyle(isDark);
      case 'outlined':
        return {
          backgroundColor: 'transparent',
          borderColor: t.subcardBorder,
          borderWidth: 1,
          borderRadius: radius.xl,
        };
      case 'glass':
      default:
        return glassStyles.getCardStyle(isDark);
    }
  })();

  const accentBorder = accent
    ? getSemanticTone(isDark, accent).border
    : undefined;
  const resolvedBorderColor = selected
    ? t.focusBorder
    : accentBorder;

  const cardContent = (
    <>
      {children}
      {loading ? (
        <SkeletonShimmer
          active={loading}
          borderRadius={(surfaceStyle.borderRadius as number) || radius.xl}
        />
      ) : null}
    </>
  );

  const combinedStyle: StyleProp<ViewStyle> = [
    styles.base,
    surfaceStyle,
    { padding: PADDING_MAP[padding] },
    resolvedBorderColor ? { borderColor: resolvedBorderColor } : null,
    selected ? { borderWidth: 1.5 } : null,
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [
          combinedStyle,
          pressed && !disabled ? { transform: [{ scale: 0.965 }] } : null,
        ]}
      >
        {cardContent}
      </Pressable>
    );
  }

  return <View style={combinedStyle}>{cardContent}</View>;
};

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    position: 'relative',
  },
});

