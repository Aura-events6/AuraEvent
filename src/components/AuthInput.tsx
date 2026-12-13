import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  TextInputProps,
} from 'react-native';
import { Eye, EyeOff, X } from 'lucide-react-native';
import { colors, getThemeColors } from '../theme/colors';
import { radius } from '../theme/radius';
import { spacing, layout } from '../theme/spacing';
import { typography } from '../theme/typography';
import { useAuth } from '../context/AuthContext';

interface AuthInputProps extends TextInputProps {
  label: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: string;
  isPassword?: boolean;
  onClear?: () => void;
  showClearButton?: boolean;
}

export const AuthInput: React.FC<AuthInputProps> = ({
  label,
  leftIcon,
  rightIcon,
  error,
  isPassword = false,
  value,
  onClear,
  showClearButton = false,
  style,
  placeholderTextColor,
  ...rest
}) => {
  const { theme } = useAuth();
  const isDark = theme === 'dark';
  const t = getThemeColors(isDark);

  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(!isPassword);

  const computedPlaceholderColor = placeholderTextColor ?? t.textSubtle;
  const iconColor = t.textMuted;

  return (
    <View style={styles.container}>
      {Boolean(label) && (
        <Text style={[typography.subtitle, styles.label, { color: t.textSecondary }]}>
          {label}
        </Text>
      )}
      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: t.controlSurface,
            borderColor: t.controlBorder,
          },
          isFocused && {
            borderColor: t.focusBorder,
            backgroundColor: isDark ? colors.dark.accentBg : t.controlSurface,
          },
          Boolean(error) && { borderColor: t.roseText },
        ]}
      >
        {Boolean(leftIcon) && <View style={styles.leftIconSlot}>{leftIcon}</View>}

        <TextInput
          style={[styles.input, { color: t.text }, style]}
          value={value}
          placeholderTextColor={computedPlaceholderColor}
          secureTextEntry={isPassword && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          selectionColor={t.focusBorder}
          {...rest}
        />

        {rightIcon && <View style={styles.rightIconButton}>{rightIcon}</View>}

        {showClearButton && Boolean(value) && Boolean(onClear) && (
          <TouchableOpacity
            style={styles.rightIconButton}
            onPress={onClear}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Clear input"
          >
            <X size={16} color={iconColor} />
          </TouchableOpacity>
        )}

        {isPassword && (
          <TouchableOpacity
            style={styles.rightIconButton}
            onPress={() => setShowPassword(prev => !prev)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <EyeOff size={18} color={iconColor} />
            ) : (
              <Eye size={18} color={iconColor} />
            )}
          </TouchableOpacity>
        )}
      </View>
      {Boolean(error) && (
        <Text style={[typography.caption, styles.errorText, { color: t.roseText }]}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
    width: '100%',
  },
  label: {
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: radius.md,
    paddingHorizontal: spacing.base,
    minHeight: layout.touchTargetMin + 6,
  },
  leftIconSlot: {
    marginRight: spacing.sm + 2,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    paddingVertical: spacing.md,
  },
  rightIconButton: {
    padding: spacing.xs,
    marginLeft: spacing.xs,
  },
  errorText: {
    marginTop: spacing.xxs,
  },
});
