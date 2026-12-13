import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Clock, Sun, Moon, CheckCircle2 } from 'lucide-react-native';
import { CalendarBooking } from '../../types/calendar';
import { getThemeColors, SemanticVariant } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';
import { formatCurrency } from '../../utils/dateUtils';
import { AppCard } from '../common/AppCard';
import { StatusBadge } from '../common/StatusBadge';

interface SlotCardProps {
  booking: CalendarBooking;
  dateStr: string;
  currencySymbol?: string;
  isDark?: boolean;
  isElapsed?: boolean;
  onPress: (bookingId: string) => void;
}

export const SlotCard: React.FC<SlotCardProps> = ({
  booking,
  currencySymbol = '₹',
  isDark = false,
  isElapsed = false,
  onPress,
}) => {
  const t = getThemeColors(isDark);

  const slotConfig: {
    label: string;
    icon: typeof Sun;
    variant: SemanticVariant;
    color: string;
  } = (() => {
    switch (booking.slot) {
      case 'morning':
        return {
          label: 'MORNING',
          icon: Sun,
          variant: 'amber',
          color: t.amberText,
        };
      case 'evening':
        return {
          label: 'EVENING',
          icon: Moon,
          variant: 'info',
          color: t.infoText,
        };
      case 'full_day':
      default:
        return {
          label: 'FULL DAY',
          icon: Clock,
          variant: 'gold',
          color: t.goldText,
        };
    }
  })();

  const SlotIcon = slotConfig.icon;
  const isPaid = booking.payment_status === 'paid' || booking.pending_balance <= 0;
  const amountToShow = isPaid ? booking.total_contract_amount : booking.pending_balance;
  const amountStr = formatCurrency(amountToShow, currencySymbol);

  const packageName = booking.package_name || 'Standard Package';
  const eventName = booking.event_type || 'Event';
  const subtitle = `${packageName} • ${eventName}`;

  return (
    <AppCard
      variant={isElapsed ? 'subcard' : 'glass'}
      padding="md"
      isDark={isDark}
      onPress={() => onPress(booking.booking_id)}
      accessibilityLabel={`${isElapsed ? 'Elapsed booking' : 'Booking'} for ${booking.customer_name}, ${subtitle}, ${isPaid ? 'Fully Paid' : 'Pending'} ${amountStr}. Tap to view details.`}
      style={[
        styles.container,
        isElapsed && { backgroundColor: t.readonlySurface },
      ]}
    >
      {/* 1. Header: Customer Name + Slot & Elapsed Pills */}
      <View style={styles.headerRow}>
        <Text style={[typography.cardTitle, styles.customerName, { color: t.text }]} numberOfLines={1}>
          {booking.customer_name}
        </Text>

        <View style={styles.badgeRow}>
          <StatusBadge
            label={slotConfig.label}
            variant={slotConfig.variant}
            size="sm"
            icon={<SlotIcon size={10} color={slotConfig.color} strokeWidth={2.4} />}
            isDark={isDark}
          />

          {isElapsed && (
            <StatusBadge
              label="ELAPSED"
              variant="gold"
              size="sm"
              icon={<Clock size={9} color={t.goldText} strokeWidth={2.4} />}
              isDark={isDark}
            />
          )}
        </View>
      </View>

      {/* 2. Middle: Package Tier & Event Subtitle */}
      <View style={styles.subtitleRow}>
        <Text style={[typography.caption, { color: t.goldText }]} numberOfLines={1}>
          {subtitle}
        </Text>
        {isElapsed && (
          <Text style={[typography.micro, { color: t.textSubtle, fontWeight: '500' }]}>
            • Past Event
          </Text>
        )}
      </View>

      {/* 3. Divider + Status / Amount Row */}
      <View style={[styles.footerRow, { borderTopColor: t.divider }]}>
        {isPaid ? (
          <StatusBadge
            label={isElapsed ? 'Paid & Settled' : 'Fully Paid'}
            variant="emerald"
            size="sm"
            icon={<CheckCircle2 size={11} color={t.emeraldText} strokeWidth={2.5} />}
            isDark={isDark}
          />
        ) : (
          <StatusBadge
            label={isElapsed ? 'Overdue Due' : 'Pending'}
            variant="rose"
            size="sm"
            icon={<Clock size={11} color={t.roseText} strokeWidth={2.5} />}
            isDark={isDark}
          />
        )}

        <Text
          style={[
            typography.cardTitle,
            {
              color: isPaid ? t.emeraldText : t.roseText,
              fontVariant: ['tabular-nums'],
            },
          ]}
        >
          {amountStr}
        </Text>
      </View>
    </AppCard>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: 100,
    borderRadius: radius.lg,
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flexShrink: 0,
  },
  customerName: {
    flex: 1,
    fontSize: 15,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: 4,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
  },
});
