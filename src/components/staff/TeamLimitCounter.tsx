import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Users, AlertTriangle, CheckCircle2 } from 'lucide-react-native';
import { colors, getThemeColors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';
import { DashboardCard } from '../common/DashboardCard';
import { StatusBadge } from '../common/StatusBadge';
import { RollingNumberTicker } from '../dashboard/RollingNumberTicker';

interface TeamLimitCounterProps {
  activeCount: number;
  maxLimit?: number;
  isDark?: boolean;
}

export const TeamLimitCounter: React.FC<TeamLimitCounterProps> = ({
  activeCount,
  maxLimit = 5,
  isDark = true,
}) => {
  const t = getThemeColors(isDark);
  const isFull = activeCount >= maxLimit;
  const percentage = Math.min(100, Math.round((activeCount / maxLimit) * 100));

  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: percentage,
      duration: 650,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [percentage, progressAnim]);

  const variant = isFull ? 'amber' : 'gold';
  const statusColor = isFull ? t.amberText : t.goldText;
  const statusBg = isFull ? t.amberPillBg : t.goldPillBg;

  const widthStyle = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <DashboardCard
      title="Active Team Seats"
      subtitle="Database enforced limit"
      icon={Users}
      variant={variant}
      padding="md"
      isDark={isDark}
      style={styles.card}
      headerRight={
        <View style={[styles.counterBadge, { backgroundColor: statusBg }]}>
          <View style={styles.counterRow}>
            <RollingNumberTicker
              targetValue={activeCount}
              duration={480}
              style={[typography.caption, styles.counterText, { color: statusColor }]}
            />
            <Text style={[typography.caption, styles.counterText, { color: statusColor }]}>
              {' '}/ {maxLimit}
            </Text>
          </View>
        </View>
      }
    >
      {/* Progress Track */}
      <View style={[styles.track, { backgroundColor: t.neutralPillBg }]}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: widthStyle,
              backgroundColor: isFull ? t.amberText : colors.gold[500],
            },
          ]}
        />
      </View>

      {/* Status Notice */}
      <View style={styles.noticeRow}>
        {isFull ? (
          <>
            <AlertTriangle size={14} color={statusColor} />
            <Text style={[typography.caption, styles.noticeText, { color: statusColor }]}>
              Team limit reached. Deactivate an existing member to add new staff.
            </Text>
          </>
        ) : (
          <>
            <CheckCircle2 size={14} color={t.emeraldText} />
            <Text style={[typography.caption, styles.noticeText, { color: t.emeraldText }]}>
              {maxLimit - activeCount} seat{maxLimit - activeCount === 1 ? '' : 's'} available
              for new staff accounts.
            </Text>
          </>
        )}
      </View>
    </DashboardCard>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.lg,
  },
  counterBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xxs + 1,
    borderRadius: radius.full,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  counterText: {
    fontWeight: '800',
  },
  track: {
    height: 8,
    borderRadius: radius.full,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  fill: {
    height: '100%',
    borderRadius: radius.full,
  },
  noticeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  noticeText: {
    flex: 1,
  },
});
