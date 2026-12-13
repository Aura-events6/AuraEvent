import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, SemanticVariant, getSemanticTone } from '../../theme/colors';
import { radius } from '../../theme/radius';
import { getGoldGlowShadow } from '../../theme/shadows';
import { useAuth } from '../../context/AuthContext';

export type IconContainerVariant = SemanticVariant | 'goldGradient';
export type IconContainerSize = 'xs' | 'sm' | 'md' | 'lg';

export interface IconContainerProps {
  children: React.ReactNode;
  variant?: IconContainerVariant;
  size?: IconContainerSize;
  isDark?: boolean;
  style?: StyleProp<ViewStyle>;
}

const SIZE_MAP: Record<IconContainerSize, { box: number; r: number }> = {
  xs: { box: 28, r: radius.xs + 2 },
  sm: { box: 36, r: radius.sm },
  md: { box: 44, r: radius.md },
  lg: { box: 48, r: radius.md },
};

/**
 * Standardized rounded-square icon container matching the HTML KPI & card icon boxes.
 */
export const IconContainer: React.FC<IconContainerProps> = ({
  children,
  variant = 'gold',
  size = 'md',
  isDark: isDarkProp,
  style,
}) => {
  const { theme } = useAuth();
  const isDark = isDarkProp ?? theme === 'dark';
  const dims = SIZE_MAP[size];

  if (variant === 'goldGradient') {
    return (
      <LinearGradient
        colors={isDark ? colors.goldGradientDark : colors.goldGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.base,
          getGoldGlowShadow(),
          { width: dims.box, height: dims.box, borderRadius: dims.r },
          style,
        ]}
      >
        {children}
      </LinearGradient>
    );
  }

  const tone = getSemanticTone(isDark, variant);

  return (
    <View
      style={[
        styles.base,
        {
          width: dims.box,
          height: dims.box,
          borderRadius: dims.r,
          backgroundColor: tone.bg,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
});

