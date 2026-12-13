import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, ArrowRight } from 'lucide-react-native';
import { BookingSlot } from '../../types/calendar';
import { colors, getThemeColors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';
import { getGoldGlowShadow } from '../../theme/shadows';

interface FreeSlotPlusCardProps {
  slot: BookingSlot;
  dateStr: string;
  isDark?: boolean;
  timeRange?: string;
  isElapsed?: boolean;
  onPress: (dateStr: string, slot: BookingSlot) => void;
}

export const FreeSlotPlusCard: React.FC<FreeSlotPlusCardProps> = ({
  slot,
  dateStr,
  isDark = false,
  isElapsed = false,
  onPress,
}) => {
  const t = getThemeColors(isDark);
  const slotLabels = {
    full_day: 'Full Day',
    morning: 'Morning Slot',
    evening: 'Evening Slot',
  }[slot];

  return (
    <Pressable
      onPress={() => onPress(dateStr, slot)}
      style={({ pressed }) => [
        styles.container,
        isElapsed
          ? {
              backgroundColor: t.readonlySurface,
              borderColor: t.subtleBorder,
            }
          : {
              backgroundColor: t.subcard,
              borderColor: t.freeSlotBorder,
            },
        { transform: [{ scale: pressed ? (isElapsed ? 0.985 : 0.965) : 1 }] },
      ]}
      accessibilityRole="button"
      accessibilityLabel={
        isElapsed
          ? `${slotLabels} on ${dateStr} has elapsed. Tap to place booking for tomorrow.`
          : `Available ${slotLabels} on ${dateStr}. Tap to place a booking.`
      }
    >
      <View style={styles.textContainer}>
        <Text
          style={[
            typography.cardTitle,
            { color: isElapsed ? t.textMuted : t.goldText },
          ]}
          numberOfLines={1}
        >
          {isElapsed ? `Elapsed • ${slotLabels}` : `Available • ${slotLabels}`}
        </Text>
        <Text
          style={[
            typography.caption,
            { color: isElapsed ? t.textSubtle : t.textSecondary, marginTop: 2, fontWeight: '500' },
          ]}
          numberOfLines={1}
        >
          {isElapsed ? 'Slot has passed • Tap to book upcoming' : 'Tap + to place a booking'}
        </Text>
      </View>

      {isElapsed ? (
        <View style={[styles.circleBtn, { backgroundColor: t.neutralPillBg }]}>
          <ArrowRight size={14} color={t.textMuted} strokeWidth={2.2} />
        </View>
      ) : (
        <LinearGradient
          colors={isDark ? colors.goldGradientDark : colors.goldGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.circleBtn, getGoldGlowShadow()]}
        >
          <Plus size={15} color={colors.onGold} strokeWidth={2.8} />
        </LinearGradient>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: 84,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  textContainer: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },
  circleBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
});
