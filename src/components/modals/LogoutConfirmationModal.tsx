import React, { useState, useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { LogOut, Lock, ShieldCheck, X, Building2, User } from 'lucide-react-native';
import { colors, getThemeColors } from '../../theme/colors';
import { glassStyles } from '../../theme/glass';
import { motionTokens } from '../../theme/motion';
import { spacing, layout } from '../../theme/spacing';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';
import { getDangerGlowShadow } from '../../theme/shadows';
import { StatusBadge } from '../common/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useBackOverlay } from '../../hooks/useBackOverlay';

export interface LogoutConfirmationModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirmLogout?: () => Promise<void> | void;
  onLockApp?: () => void;
  allowPinLock?: boolean;
  isDark?: boolean;
  userName?: string;
  userRole?: string;
  hallName?: string;
}

export const LogoutConfirmationModal: React.FC<LogoutConfirmationModalProps> = ({
  visible,
  onClose,
  onConfirmLogout,
  onLockApp,
  allowPinLock = true,
  isDark: propIsDark,
  userName: propUserName,
  userRole: propUserRole,
  hallName: propHallName,
}) => {
  const { user, hall, theme, logout, lockApp, isPinSet } = useAuth();
  const isDark = propIsDark !== undefined ? propIsDark : theme === 'dark';
  const t = getThemeColors(isDark);

  const resolvedUserName =
    propUserName ||
    (user && ('name' in user ? user.name : (user as any).fullName)) ||
    'Active User';
  const resolvedRole = propUserRole || user?.role || 'Staff';
  const resolvedHallName =
    propHallName ||
    hall?.name ||
    (user && 'hallName' in user ? (user as any).hallName : undefined) ||
    'Aura Convention';
  const canLockWithPin = allowPinLock && isPinSet;

  useBackOverlay(visible, onClose);

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const backdropAnim = useRef(new Animated.Value(0)).current;
  const sheetAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setIsLoggingOut(false);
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
    if (isLoggingOut) return;
    Animated.timing(backdropAnim, {
      toValue: 0,
      duration: 160,
      useNativeDriver: true,
    }).start(() => onClose());
  };

  const handleConfirmLogout = async () => {
    setIsLoggingOut(true);
    try {
      if (onConfirmLogout) {
        await onConfirmLogout();
      } else {
        await logout();
      }
    } catch (err) {
      console.warn('Logout error:', err);
      setIsLoggingOut(false);
    }
  };

  const handleLockInstead = () => {
    handleDismiss();
    setTimeout(() => {
      if (onLockApp) {
        onLockApp();
      } else {
        lockApp();
      }
    }, 180);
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
            disabled={isLoggingOut}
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
                backgroundColor: t.rosePillBg,
                borderColor: t.dangerBorder,
              },
            ]}
          >
            <LogOut size={26} color={t.roseText} strokeWidth={2.2} />
          </View>

          <View style={styles.titleBlock}>
            <Text style={[typography.screenTitle, styles.mainTitle, { color: t.text }]}>
              Log Out of Account?
            </Text>
            <Text style={[typography.body, styles.subtitle, { color: t.textMuted }]}>
              Are you sure you want to log out? You will need your credentials or PIN to access this hall again.
            </Text>
          </View>

          <View
            style={[
              styles.userContextCard,
              {
                backgroundColor: t.subcard,
                borderColor: t.subcardBorder,
              },
            ]}
          >
            <View style={[styles.userAvatarCircle, { backgroundColor: t.goldPillBg }]}>
              <User size={16} color={t.goldText} />
            </View>

            <View style={styles.userInfoCol}>
              <View style={styles.userNameRow}>
                <Text
                  style={[typography.cardTitle, { color: t.text, flex: 1 }]}
                  numberOfLines={1}
                >
                  {resolvedUserName}
                </Text>
                <StatusBadge
                  label={resolvedRole.toUpperCase()}
                  variant="gold"
                  size="sm"
                  isDark={isDark}
                />
              </View>

              <View style={styles.hallRow}>
                <Building2 size={12} color={t.textMuted} />
                <Text
                  style={[typography.subtitle, { color: t.textMuted }]}
                  numberOfLines={1}
                >
                  {resolvedHallName}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.syncNoticeRow}>
            <ShieldCheck size={14} color={t.emeraldText} />
            <Text style={[typography.caption, { color: t.emeraldText, flex: 1 }]}>
              All offline bookings and ledger entries are synchronized.
            </Text>
          </View>

          <View style={styles.actionsContainer}>
            <Pressable
              onPress={handleConfirmLogout}
              disabled={isLoggingOut}
              style={({ pressed }) => [
                styles.primaryLogoutBtn,
                getDangerGlowShadow(),
                {
                  backgroundColor: colors.status.danger.solid,
                  transform: [{ scale: pressed && !isLoggingOut ? 0.965 : 1 }],
                  opacity: isLoggingOut ? 0.8 : 1,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Confirm Log Out"
            >
              {isLoggingOut ? (
                <View style={styles.btnRow}>
                  <ActivityIndicator size="small" color={colors.white} />
                  <Text style={[typography.buttonPrimary, { color: colors.white }]}>
                    Signing out...
                  </Text>
                </View>
              ) : (
                <View style={styles.btnRow}>
                  <LogOut size={16} color={colors.white} strokeWidth={2.2} />
                  <Text style={[typography.buttonPrimary, { color: colors.white }]}>
                    Log Out
                  </Text>
                </View>
              )}
            </Pressable>

            {canLockWithPin && (
              <Pressable
                onPress={handleLockInstead}
                disabled={isLoggingOut}
                style={({ pressed }) => [
                  styles.lockInsteadBtn,
                  {
                    backgroundColor: t.goldPillBg,
                    borderColor: t.controlBorder,
                    transform: [{ scale: pressed ? 0.965 : 1 }],
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Lock App with PIN Instead"
              >
                <Lock size={15} color={t.goldText} />
                <Text style={[typography.buttonCompact, { color: t.goldText }]}>
                  Lock App with PIN Instead
                </Text>
              </Pressable>
            )}

            <Pressable
              onPress={handleDismiss}
              disabled={isLoggingOut}
              style={({ pressed }) => [
                styles.cancelBtn,
                pressed ? { transform: [{ scale: 0.97 }] } : null,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Cancel and stay logged in"
            >
              <Text style={[typography.body, { color: t.textMuted, fontWeight: '600' }]}>
                Stay Logged In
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
  userContextCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    marginBottom: spacing.md,
  },
  userAvatarCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfoCol: {
    flex: 1,
    gap: 3,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  hallRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  syncNoticeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.xxs,
  },
  actionsContainer: {
    width: '100%',
    gap: spacing.sm + 2,
  },
  primaryLogoutBtn: {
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
  lockInsteadBtn: {
    width: '100%',
    height: layout.touchTargetMin,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  cancelBtn: {
    width: '100%',
    height: layout.touchTargetMin,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
