import React, { useRef } from 'react';
import {
  View,
  Pressable,
  Animated,
  StyleSheet,
  StyleProp,
  ViewStyle,
  GestureResponderEvent,
} from 'react-native';
import { getThemeColors, getSemanticTone, SemanticVariant } from '../../theme/colors';
import { glassStyles } from '../../theme/glass';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { OPTICAL_THEME } from '../../theme/opticalSurfaceTokens';
import { motionTokens } from '../../theme/motion';
import { SkeletonShimmer } from '../dashboard/SkeletonShimmer';
import { useAuth } from '../../context/AuthContext';
import { OpticalCard } from './OpticalCard';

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
  contentStyle?: StyleProp<ViewStyle>;
  animatedStyle?: Animated.WithAnimatedValue<StyleProp<ViewStyle>>;
}

const PADDING_MAP: Record<AppCardPadding, number> = {
  none: 0,
  sm: spacing.md,
  md: spacing.lg,
  lg: spacing.xl,
};

/**
 * Centralized Card primitive implementing the Zero-Blur Optical Match surface system.
 * Tier 1 cards ('glass') render the 3-layer OpticalCard stack; secondary tiers render
 * 100% opaque pre-blended surfaces.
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
  contentStyle,
  animatedStyle,
}) => {
  const { theme } = useAuth();
  const isDark = isDarkProp ?? theme === 'dark';
  const t = getThemeColors(isDark);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const accentBorder = accent
    ? getSemanticTone(isDark, accent).border
    : undefined;
  const resolvedBorderColor = selected
    ? t.focusBorder
    : accentBorder;

  if (variant === 'glass') {
    const flatStyle = StyleSheet.flatten(style);
    const resolvedRadius =
      typeof flatStyle?.borderRadius === 'number'
        ? flatStyle.borderRadius
        : OPTICAL_THEME.layout.cardRadius;

    return (
      <OpticalCard
        isDark={isDark}
        radius={resolvedRadius}
        padding={PADDING_MAP[padding]}
        borderColor={resolvedBorderColor}
        borderWidth={selected ? 1.5 : 1}
        onPress={onPress}
        disabled={disabled}
        accessibilityLabel={accessibilityLabel}
        style={style}
        contentStyle={contentStyle}
        animatedStyle={animatedStyle}
      >
        {children}
        {loading ? (
          <SkeletonShimmer
            active={loading}
            borderRadius={resolvedRadius}
          />
        ) : null}
      </OpticalCard>
    );
  }

  const surfaceStyle: ViewStyle = (() => {
    switch (variant) {
      case 'subcard':
        return glassStyles.getSubcardStyle(isDark);
      case 'control':
        return glassStyles.getControlStyle(isDark);
      case 'modal':
        return glassStyles.getModalStyle(isDark);
      case 'outlined':
      default:
        return {
          backgroundColor: 'transparent',
          borderColor: t.subcardBorder,
          borderWidth: 1,
          borderRadius: radius.xl,
        };
    }
  })();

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
    const handlePressIn = () => {
      if (disabled) return;
      Animated.timing(scaleAnim, {
        toValue: OPTICAL_THEME.layout.pressScale,
        duration: motionTokens.durPress,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: motionTokens.durPress,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={styles.pressHitMin}
      >
        <Animated.View
          style={[
            combinedStyle,
            { transform: [{ scale: scaleAnim }] },
            animatedStyle,
          ]}
        >
          {cardContent}
        </Animated.View>
      </Pressable>
    );
  }

  if (animatedStyle) {
    return (
      <Animated.View style={[combinedStyle, animatedStyle]}>
        {cardContent}
      </Animated.View>
    );
  }

  return <View style={combinedStyle}>{cardContent}</View>;
};

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    position: 'relative',
  },
  pressHitMin: {
    minHeight: OPTICAL_THEME.layout.touchMin,
  },
});
