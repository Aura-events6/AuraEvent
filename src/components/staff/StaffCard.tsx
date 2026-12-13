import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import {
  ShieldCheck,
  KeyRound,
  UserX,
  UserCheck,
  Trash2,
  Clock,
  Sparkles,
} from 'lucide-react-native';
import { TeamMemberItem } from '../../types/staff';
import { RoleBadge } from '../RoleBadge';
import { getThemeColors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';
import { AppCard } from '../common/AppCard';
import { IconContainer } from '../common/IconContainer';
import { StatusBadge } from '../common/StatusBadge';

interface StaffCardProps {
  member: TeamMemberItem;
  onEditPermissions?: (member: TeamMemberItem) => void;
  onResetPassword?: (member: TeamMemberItem) => void;
  onDeactivate?: (member: TeamMemberItem) => void;
  onReactivate?: (member: TeamMemberItem) => void;
  onDelete?: (member: TeamMemberItem) => void;
  isDark?: boolean;
}

const SCREEN_NAME_MAP: Record<string, string> = {
  calendar: 'Calendar',
  search: 'Search',
  khatabook: 'Khatabook',
  analytics: 'Analytics',
  users: 'Users',
  settings: 'Settings',
};

export const StaffCard: React.FC<StaffCardProps> = ({
  member,
  onEditPermissions,
  onResetPassword,
  onDeactivate,
  onReactivate,
  onDelete,
  isDark = true,
}) => {
  const t = getThemeColors(isDark);
  const isOwner = member.role === 'owner';
  const isActive = member.is_active;

  const activeScreens = Object.entries(member.screen_access || {})
    .filter(([_, granted]) => Boolean(granted))
    .map(([key]) => SCREEN_NAME_MAP[key] || key);

  const joinedDate = React.useMemo(() => {
    try {
      if (!member.created_at) return '';
      const d = new Date(member.created_at);
      return d.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return '';
    }
  }, [member.created_at]);

  return (
    <AppCard
      variant="glass"
      padding="md"
      isDark={isDark}
      style={[styles.card, !isActive && styles.inactiveCard]}
    >
      {/* Header Info */}
      <View style={styles.topRow}>
        <View style={styles.userIdentity}>
          <IconContainer
            variant={isOwner ? 'gold' : 'neutral'}
            size="md"
            isDark={isDark}
          >
            {isOwner ? (
              <Sparkles size={18} color={t.goldText} />
            ) : (
              <Text style={[typography.cardTitle, { color: t.goldText, fontSize: 16 }]}>
                {member.username.charAt(0).toUpperCase()}
              </Text>
            )}
          </IconContainer>

          <View style={{ minWidth: 0 }}>
            <View style={styles.nameRow}>
              <Text style={[typography.cardTitle, { color: t.text }]}>
                @{member.username}
              </Text>
              <RoleBadge role={member.role} size="small" />
            </View>

            {joinedDate ? (
              <View style={styles.joinedRow}>
                <Clock size={11} color={t.textSubtle} />
                <Text style={[typography.caption, { color: t.textSubtle }]}>
                  Joined {joinedDate}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        {!isActive && (
          <StatusBadge label="INACTIVE" variant="rose" size="sm" isDark={isDark} />
        )}
      </View>

      {/* Screen Access Tags */}
      <View style={styles.permissionsSection}>
        <Text style={[typography.overline, styles.permissionsLabel, { color: t.textSubtle }]}>
          {isOwner ? 'Full Administrative Access' : 'Screen Permissions'}
        </Text>

        {isOwner ? (
          <View style={styles.chipsWrap}>
            <StatusBadge
              label="All Screens Granted (Owner)"
              variant="gold"
              size="sm"
              isDark={isDark}
            />
          </View>
        ) : (
          <View style={styles.chipsWrap}>
            {activeScreens.length > 0 ? (
              activeScreens.map((screen) => (
                <View
                  key={screen}
                  style={[
                    styles.permissionChip,
                    {
                      backgroundColor: t.subcard,
                      borderColor: t.subcardBorder,
                    },
                  ]}
                >
                  <Text style={[typography.caption, { color: t.text }]}>
                    {screen}
                  </Text>
                </View>
              ))
            ) : (
              <Text style={[typography.subtitle, { color: t.textSubtle, fontStyle: 'italic' }]}>
                No screen permissions granted
              </Text>
            )}
          </View>
        )}
      </View>

      {/* Action Buttons Row */}
      {!isOwner && (
        <View style={[styles.actionsRow, { borderTopColor: t.divider }]}>
          {isActive ? (
            <>
              {onEditPermissions && (
                <Pressable
                  style={({ pressed }) => [
                    styles.actionBtn,
                    pressed ? { transform: [{ scale: 0.94 }] } : null,
                  ]}
                  onPress={() => onEditPermissions(member)}
                  accessibilityRole="button"
                  accessibilityLabel={`Edit permissions for ${member.username}`}
                >
                  <ShieldCheck size={14} color={t.goldText} />
                  <Text style={[typography.buttonCompact, { color: t.goldText }]}>
                    Permissions
                  </Text>
                </Pressable>
              )}

              {onResetPassword && (
                <Pressable
                  style={({ pressed }) => [
                    styles.actionBtn,
                    pressed ? { transform: [{ scale: 0.94 }] } : null,
                  ]}
                  onPress={() => onResetPassword(member)}
                  accessibilityRole="button"
                  accessibilityLabel={`Reset password for ${member.username}`}
                >
                  <KeyRound size={14} color={t.goldText} />
                  <Text style={[typography.buttonCompact, { color: t.goldText }]}>
                    Reset Password
                  </Text>
                </Pressable>
              )}

              {onDeactivate && (
                <Pressable
                  style={({ pressed }) => [
                    styles.actionBtn,
                    {
                      backgroundColor: t.amberPillBg,
                      transform: [{ scale: pressed ? 0.94 : 1 }],
                    },
                  ]}
                  onPress={() => onDeactivate(member)}
                  accessibilityRole="button"
                  accessibilityLabel={`Deactivate staff member ${member.username}`}
                >
                  <UserX size={14} color={t.amberText} />
                  <Text style={[typography.buttonCompact, { color: t.amberText }]}>
                    Deactivate
                  </Text>
                </Pressable>
              )}
            </>
          ) : (
            <>
              {onReactivate && (
                <Pressable
                  style={({ pressed }) => [
                    styles.actionBtn,
                    {
                      backgroundColor: t.emeraldPillBg,
                      transform: [{ scale: pressed ? 0.94 : 1 }],
                    },
                  ]}
                  onPress={() => onReactivate(member)}
                  accessibilityRole="button"
                  accessibilityLabel={`Reactivate staff member ${member.username}`}
                >
                  <UserCheck size={14} color={t.emeraldText} />
                  <Text style={[typography.buttonCompact, { color: t.emeraldText }]}>
                    Reactivate
                  </Text>
                </Pressable>
              )}

              {onDelete && (
                <Pressable
                  style={({ pressed }) => [
                    styles.actionBtn,
                    {
                      backgroundColor: t.rosePillBg,
                      transform: [{ scale: pressed ? 0.94 : 1 }],
                    },
                  ]}
                  onPress={() => onDelete(member)}
                  accessibilityRole="button"
                  accessibilityLabel={`Delete staff member ${member.username} permanently`}
                >
                  <Trash2 size={14} color={t.roseText} />
                  <Text style={[typography.buttonCompact, { color: t.roseText }]}>
                    Delete Permanently
                  </Text>
                </Pressable>
              )}
            </>
          )}
        </View>
      )}
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.base,
  },
  inactiveCard: {
    opacity: 0.7,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  userIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
    minWidth: 0,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  joinedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    marginTop: 2,
  },
  permissionsSection: {
    marginTop: 2,
    marginBottom: spacing.sm,
  },
  permissionsLabel: {
    marginBottom: spacing.xs,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  permissionChip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.xs,
    borderWidth: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    paddingTop: spacing.md,
    marginTop: spacing.sm,
    borderTopWidth: 1,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
    borderRadius: radius.sm,
    minHeight: 38,
  },
});
