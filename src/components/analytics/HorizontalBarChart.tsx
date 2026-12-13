import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated, Easing } from 'react-native';
import { BarChart3 } from 'lucide-react-native';
import { colors, getThemeColors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';
import { RankingItem } from '../../types/analytics';
import { DashboardCard } from '../common/DashboardCard';

interface HorizontalBarChartProps {
  title: string;
  subtitle?: string;
  data: RankingItem[];
  isDark?: boolean;
  valueFormatter?: (count: number, value?: number) => string;
}

interface BarChartRowProps {
  item: RankingItem;
  index: number;
  maxCount: number;
  isDark: boolean;
  valueFormatter?: (count: number, value?: number) => string;
}

const BarChartRow: React.FC<BarChartRowProps> = ({
  item,
  index,
  maxCount,
  isDark,
  valueFormatter,
}) => {
  const t = getThemeColors(isDark);
  const barWidthPercent = Math.min(
    Math.max(Math.round((item.count / maxCount) * 100), 6),
    100
  );

  const fillAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fillAnim.setValue(0);
    const timer = setTimeout(() => {
      Animated.timing(fillAnim, {
        toValue: 1,
        duration: 450,
        delay: index * 40,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }).start();
    }, 50);

    return () => clearTimeout(timer);
  }, [barWidthPercent, index, fillAnim]);

  const animatedWidth = fillAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', `${barWidthPercent}%`],
  });

  const displayValue = valueFormatter
    ? valueFormatter(item.count, item.value)
    : `${item.count} ${item.count === 1 ? 'booking' : 'bookings'}`;

  const isTop = index === 0;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.itemRow,
        pressed ? { transform: [{ scale: 0.985 }] } : null,
      ]}
    >
      <View style={styles.itemMeta}>
        <View style={styles.itemLabelContainer}>
          <View
            style={[
              styles.rankBadge,
              {
                backgroundColor: isTop ? t.goldPillBg : t.subcard,
                borderColor: isTop ? t.focusBorder : t.cardBorder,
              },
            ]}
          >
            <Text
              style={[
                typography.caption,
                {
                  color: isTop ? t.goldText : t.textMuted,
                  fontWeight: isTop ? '700' : '500',
                },
              ]}
            >
              {index + 1}
            </Text>
          </View>
          <Text numberOfLines={1} style={[typography.body, styles.itemName, { color: t.text }]}>
            {item.name}
          </Text>
        </View>

        <View style={styles.itemValues}>
          <Text style={[typography.body, styles.itemCount, { color: t.text }]}>
            {displayValue}
          </Text>
          <Text style={[typography.subtitle, styles.itemPercent, { color: t.textSubtle }]}>
            {Math.round(item.percentage)}%
          </Text>
        </View>
      </View>

      <View style={[styles.barTrack, { backgroundColor: t.neutralPillBg }]}>
        <Animated.View
          style={[
            styles.barFill,
            {
              width: animatedWidth,
              backgroundColor: isTop
                ? colors.gold[400]
                : isDark
                ? 'rgba(214, 174, 107, 0.60)'
                : 'rgba(198, 151, 73, 0.70)',
            },
          ]}
        />
      </View>
    </Pressable>
  );
};

export const HorizontalBarChart: React.FC<HorizontalBarChartProps> = ({
  title,
  subtitle,
  data,
  isDark = true,
  valueFormatter,
}) => {
  const t = getThemeColors(isDark);
  const maxCount = Math.max(...data.map((item) => item.count), 1);

  return (
    <DashboardCard
      title={title}
      subtitle={subtitle}
      icon={BarChart3}
      variant="gold"
      padding="md"
      isDark={isDark}
      style={styles.container}
    >
      {data.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[typography.body, { color: t.textSubtle, fontStyle: 'italic' }]}>
            No bookings recorded for this period
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {data.map((item, index) => (
            <BarChartRow
              key={`${item.name}-${index}`}
              item={item}
              index={index}
              maxCount={maxCount}
              isDark={isDark}
              valueFormatter={valueFormatter}
            />
          ))}
        </View>
      )}
    </DashboardCard>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  emptyContainer: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    gap: spacing.base,
  },
  itemRow: {
    gap: spacing.sm,
  },
  itemMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: spacing.md,
    gap: spacing.sm,
  },
  rankBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  itemName: {
    fontWeight: '600',
    flexShrink: 1,
  },
  itemValues: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  itemCount: {
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  itemPercent: {
    minWidth: 34,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  barTrack: {
    height: 8,
    borderRadius: radius.full,
    overflow: 'hidden',
    width: '100%',
  },
  barFill: {
    height: '100%',
    borderRadius: radius.full,
  },
});
