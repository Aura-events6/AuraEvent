import React from 'react';
import { View, Text, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { SemanticVariant, getSemanticTone } from '../../theme/colors';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';
import { useAuth } from '../../context/AuthContext';

export interface StatusBadgeProps {
  label: string;
  variant?: SemanticVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
  icon?: React.ReactNode;
  isDark?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

/**
 * Standardized pill badge matching the reference HTML `.pill-*` tokens.
 */
export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  variant = 'gold',
  size = 'md',
  dot = false,
  icon,
  isDark: isDarkProp,
  style,
  textStyle,
}) => {
  const { theme } = useAuth();
  const isDark = isDarkProp ?? theme === 'dark';
  const tone = getSemanticTone(isDark, variant);

  return (
    <View
      style={[
        styles.pill,
        size === 'sm' ? styles.pillSm : styles.pillMd,
        { backgroundColor: tone.bg },
        style,
      ]}
    >
      {dot ? <View style={[styles.dot, { backgroundColor: tone.text }]} /> : null}
      {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
      <Text
        numberOfLines={1}
        style={[
          size === 'sm' ? typography.micro : typography.caption,
          styles.label,
          { color: tone.text },
          textStyle,
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radius.full,
    gap: 5,
  },
  pillSm: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  pillMd: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  iconWrap: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontWeight: '700',
  },
});

