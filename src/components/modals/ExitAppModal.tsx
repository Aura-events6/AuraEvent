import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  BackHandler,
  Platform,
} from 'react-native';
import { Power, CheckCircle2, X, Building2 } from 'lucide-react-native';
import { colors, getThemeColors } from '../../theme/colors';
import { glassStyles } from '../../theme/glass';
import { motionTokens } from '../../theme/motion';
import { spacing, layout } from '../../theme/spacing';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';
import { getSubcardShadow } from '../../theme/shadows';
import { useAuth } from '../../context/AuthContext';
import { useBackOverlay } from '../../hooks/useBackOverlay';

export interface ExitAppModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirmExit?: () => void;
  isDark?: boolean;
  hallName?: string;
}

export const ExitAppModal: React.FC<ExitAppModalProps> = ({
  visible,
  onClose,
  onConfirmExit,
  isDark: propIsDark,
  hallName: propHallName,
}) => {
  const { hall, user, theme } = useAuth();
  const isDark = propIsDark !== undefined ? propIsDark : theme === 'dark';
  const t = getThemeColors(isDark);

  const resolvedHallName =
    propHallName ||
    hall?.name ||
    (user && 'hallName' in user ? (user as any).hallName : undefined) ||
    'Aura Convention';

  useBackOverlay(visible, onClose);

  const backdropAnim = useRef(new Animated.Value(0)).current;
  const sheetAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      backdropAnim.setValue(0);
      sheetAnim.setValue(0);
      Animated.parallel([
        Animated.timing(backdropAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(sheetAnim, {
          toValue: 1,
          ...motionTokens.springSheet,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const handleDismiss = () => {
    Animated.timing(backdropAnim, {
      toValue: 0,
      duration: 160,
      useNativeDriver: true,
    }).start(() => onClose());
  };

  const handleConfirmExit = () => {
    if (onConfirmExit) {
      onConfirmExit();
      return;
    }

    if (Platform.OS === 'android') {
      BackHandler.exitApp();
    } else {
      handleDismiss();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleDismiss}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.backdrop,
            { opacity: backdropAnim, backgroundColor: t.backdrop },
          ]}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={handleDismiss} />
        </Animated.View>

        <Animated.View
          style={[
            styles.sheetCard,
            glassStyles.getModalStyle(isDark),
            {
              transform: [
                {
                  scale: sheetAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.92, 1],
                  }),
                },
                {
                  translateY: sheetAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [24, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Pressable
            onPress={handleDismiss}
            hitSlop={8}
            style={({ pressed }) => [
              styles.closeBtn,
              glassStyles.getControlStyle(isDark),
              pressed ? { transform: [{ scale: 0.92 }] } : null,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <X size={16} color={t.textMuted} />
          </Pressable>

          <View
            style={[
              styles.iconEmblemBox,
              {
                backgroundColor: t.goldPillBg,
                borderColor: t.controlBorder,
              },
            ]}
          >
            <Power size={26} color={t.goldText} strokeWidth={2.4} />
          </View>

          <View style={styles.titleBlock}>
            <Text style={[typography.screenTitle, styles.mainTitle, { color: t.text }]}>
              Exit Application?
            </Text>
            <Text style={[typography.body, styles.subtitle, { color: t.textMuted }]}>
              Are you sure you want to close Aura? Your active workspace and entries will be safely preserved.
            </Text>
          </View>

          <View
            style={[
              styles.hallStatusCard,
              {
                backgroundColor: t.subcard,
                borderColor: t.subcardBorder,
              },
            ]}
          >
            <View style={styles.hallRow}>
              <Building2 size={16} color={t.goldText} />
              <Text
                style={[typography.cardTitle, { color: t.text, flex: 1 }]}
                numberOfLines={1}
              >
                {resolvedHallName}
              </Text>
            </View>

            <View style={styles.statusRow}>
              <CheckCircle2 size={14} color={t.emeraldText} />
              <Text style={[typography.caption, { color: t.emeraldText }]}>
                All changes saved • Ready to resume
              </Text>
            </View>
          </View>

          <View style={styles.actionsContainer}>
            <Pressable
              onPress={handleConfirmExit}
              style={({ pressed }) => [
                styles.primaryExitBtn,
                getSubcardShadow(isDark),
                {
                  backgroundColor: isDark ? colors.gold[500] : colors.light.text,
                  transform: [{ scale: pressed ? 0.965 : 1 }],
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Confirm Exit Application"
            >
              <View style={styles.btnRow}>
                <Power
                  size={16}
                  color={isDark ? colors.dark.background : colors.white}
                  strokeWidth={2.2}
                />
                <Text
                  style={[
                    typography.buttonPrimary,
                    { color: isDark ? colors.dark.background : colors.white },
                  ]}
                >
                  Exit App
                </Text>
              </View>
            </Pressable>

            <Pressable
              onPress={handleDismiss}
              style={({ pressed }) => [
                styles.cancelBtn,
                pressed ? { transform: [{ scale: 0.97 }] } : null,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Cancel and keep using app"
            >
              <Text style={[typography.body, { color: t.textMuted, fontWeight: '600' }]}>
                Keep Using App
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheetCard: {
    width: '100%',
    maxWidth: 400,
    borderRadius: radius.xxl,
    padding: spacing.xxl,
    position: 'relative',
    alignItems: 'center',
  },
  closeBtn: {
    position: 'absolute',
    top: spacing.lg,
    right: spacing.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  iconEmblemBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xxs,
    marginBottom: spacing.lg,
  },
  titleBlock: {
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.lg + 2,
    paddingHorizontal: spacing.sm,
  },
  mainTitle: {
    fontSize: 20,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  hallStatusCard: {
    width: '100%',
    padding: spacing.base,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: spacing.xs,
    marginBottom: spacing.xl,
  },
  hallRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  actionsContainer: {
    width: '100%',
    gap: spacing.sm + 2,
  },
  primaryExitBtn: {
    width: '100%',
    height: layout.touchTargetMin + 4,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  cancelBtn: {
    width: '100%',
    height: layout.touchTargetMin,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
