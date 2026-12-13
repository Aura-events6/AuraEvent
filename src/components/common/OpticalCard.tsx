import React, { useRef } from 'react';
import {
  View,
  Pressable,
  Animated,
  StyleSheet,
  ViewStyle,
  StyleProp,
  GestureResponderEvent,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { OPTICAL_THEME } from '../../theme/opticalSurfaceTokens';
import { motionTokens } from '../../theme/motion';
import { useAuth } from '../../context/AuthContext';

export interface OpticalCardProps {
  isDark?: boolean;
  radius?: number;
  padding?: number;
  borderColor?: string;
  borderWidth?: number;
  onPress?: (e: GestureResponderEvent) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  animatedStyle?: Animated.WithAnimatedValue<StyleProp<ViewStyle>>;
  children: React.ReactNode;
}

const INNER_STYLE_KEYS = new Set<keyof ViewStyle>([
  'flexDirection',
  'flexWrap',
  'alignItems',
  'alignContent',
  'justifyContent',
  'gap',
  'rowGap',
  'columnGap',
  'padding',
  'paddingHorizontal',
  'paddingVertical',
  'paddingTop',
  'paddingBottom',
  'paddingLeft',
  'paddingRight',
  'minHeight',
]);

function splitCardStyle(style?: StyleProp<ViewStyle>): {
  outer: ViewStyle;
  inner: ViewStyle;
} {
  const flat = StyleSheet.flatten(style) as Record<string, unknown> | undefined;
  const outer: Record<string, unknown> = {};
  const inner: Record<string, unknown> = {};

  if (!flat) {
    return { outer, inner };
  }

  for (const [key, val] of Object.entries(flat)) {
    if (val === undefined) continue;
    if (INNER_STYLE_KEYS.has(key as keyof ViewStyle)) {
      inner[key] = val;
    } else {
      outer[key] = val;
    }
  }

  return {
    outer: outer as ViewStyle,
    inner: inner as ViewStyle,
  };
}

/**
 * 3-Layer Zero-Blur Optical Match Card:
 * 1) Opaque shadow & warm border carrier (prevents Android elevation shadow bleed)
 * 2) Clipped warm ivory / warm espresso gradient surface
 * 3) 1px top specular bevel rim highlight
 */
export const OpticalCard: React.FC<OpticalCardProps> = ({
  isDark: isDarkProp,
  radius = OPTICAL_THEME.layout.cardRadius,
  padding = OPTICAL_THEME.layout.cardPadding,
  borderColor,
  borderWidth = 1,
  onPress,
  disabled = false,
  accessibilityLabel,
  style,
  contentStyle,
  animatedStyle,
  children,
}) => {
  const { theme } = useAuth();
  const isDark = isDarkProp ?? theme === 'dark';
  const s = isDark ? OPTICAL_THEME.surface.dark : OPTICAL_THEME.surface.light;

  const scaleAnim = useRef(new Animated.Value(1)).current;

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

  const { outer, inner } = splitCardStyle(style);
  const resolvedRadius =
    typeof outer.borderRadius === 'number' ? outer.borderRadius : radius;
  const resolvedBorderWidth =
    typeof outer.borderWidth === 'number' ? outer.borderWidth : borderWidth;
  const resolvedBorderColor =
    borderColor ??
    (typeof outer.borderColor === 'string' ? outer.borderColor : s.cardBorder);

  const innerRadius = Math.max(0, resolvedRadius - resolvedBorderWidth);
  const needsStretchHeight =
    outer.height !== undefined || outer.flex !== undefined;

  const carrierBox = (
    <Animated.View
      style={[
        s.shadow,
        {
          backgroundColor: s.cardSolid,
          borderColor: resolvedBorderColor,
          borderWidth: resolvedBorderWidth,
          borderRadius: resolvedRadius,
        },
        onPress ? styles.fullWidth : outer,
        onPress ? { transform: [{ scale: scaleAnim }] } : null,
        animatedStyle,
      ]}
    >
      {/* Layer 2: Clipped Warm Ivory / Espresso Optical Gradient */}
      <LinearGradient
        colors={s.cardGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={[
          styles.gradientBase,
          {
            borderRadius: innerRadius,
            padding,
          },
          needsStretchHeight ? styles.stretchHeight : null,
          inner,
          contentStyle,
        ]}
      >
        {/* Layer 3: 1px Specular Top Rim Highlight */}
        <View
          pointerEvents="none"
          style={[styles.specularRim, { backgroundColor: s.cardSpecularTop }]}
        />
        {children}
      </LinearGradient>
    </Animated.View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={[styles.pressWrapper, outer]}
      >
        {carrierBox}
      </Pressable>
    );
  }

  return carrierBox;
};

const styles = StyleSheet.create({
  pressWrapper: {
    minHeight: OPTICAL_THEME.layout.touchMin,
  },
  fullWidth: {
    width: '100%',
  },
  gradientBase: {
    overflow: 'hidden',
    position: 'relative',
  },
  stretchHeight: {
    flexGrow: 1,
  },
  specularRim: {
    position: 'absolute',
    top: 0,
    left: 14,
    right: 14,
    height: 1,
  },
});

