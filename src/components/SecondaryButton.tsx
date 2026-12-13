import React from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StyleProp,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useAuth } from '../context/AuthContext';
import { getThemeColors } from '../theme/colors';
import { glassStyles } from '../theme/glass';
import { radius } from '../theme/radius';
import { spacing, layout } from '../theme/spacing';
import { typography } from '../theme/typography';
import { getSubcardShadow } from '../theme/shadows';

interface SecondaryButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  icon,
  style,
  textStyle,
}) => {
  const { theme } = useAuth();
  const isDark = theme === 'dark';
  const t = getThemeColors(isDark);

  const handlePress = () => {
    if (disabled || loading) return;
    if (Platform.OS !== 'web') {
      try {
        Haptics.selectionAsync();
      } catch {
        // Safe fallback
      }
    }
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      style={({ pressed }) => [
        styles.button,
        glassStyles.getControlStyle(isDark),
        getSubcardShadow(isDark),
        disabled && styles.disabled,
        pressed && !disabled && !loading ? { transform: [{ scale: 0.965 }] } : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={t.textSecondary} />
      ) : (
        <>
          {Boolean(icon) && icon}
          <Text
            style={[
              typography.buttonPrimary,
              { color: t.text },
              textStyle,
              Boolean(icon) && styles.textWithIcon,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    minHeight: layout.touchTargetMin + 4,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.base,
    width: '100%',
  },
  textWithIcon: {
    marginLeft: spacing.sm,
  },
  disabled: {
    opacity: 0.45,
  },
});
