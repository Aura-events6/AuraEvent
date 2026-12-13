import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, getThemeColors } from '../../theme/colors';

interface ScreenBackgroundProps {
  isDark?: boolean;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

/**
 * ScreenBackground provides the 160-degree ambient gradient with subtle champagne
 * radial warmth in both light mode (#FCFBF9 -> #F5F1EA -> #EFECE6) and
 * dark mode (#0F0E0C -> #141210 -> #171512), matching the reference HTML.
 */
export const ScreenBackground: React.FC<ScreenBackgroundProps> = ({
  isDark = false,
  style,
  children,
}) => {
  const t = getThemeColors(isDark);

  return (
    <View style={[styles.container, { backgroundColor: t.background }, style]}>
      <LinearGradient
        colors={isDark ? colors.darkGradient : colors.lightGradient}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Top-Right Champagne Radial Warmth */}
      <View
        pointerEvents="none"
        style={[styles.topRightGlow, { backgroundColor: t.ambientGlowTop }]}
      />

      {/* Bottom-Left Gold Radial Warmth */}
      <View
        pointerEvents="none"
        style={[styles.bottomLeftGlow, { backgroundColor: t.ambientGlowBottom }]}
      />

      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  topRightGlow: {
    position: 'absolute',
    top: -100,
    right: -80,
    width: 320,
    height: 320,
    borderRadius: 160,
  },
  bottomLeftGlow: {
    position: 'absolute',
    bottom: -80,
    left: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
  },
});
