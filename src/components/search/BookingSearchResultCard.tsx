import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar, ChevronRight, FileText } from 'lucide-react-native';
import { BookingSearchResult } from '../../types/search';
import { getThemeColors, SemanticVariant } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { AppCard } from '../common/AppCard';
import { StatusBadge } from '../common/StatusBadge';
import { RollingNumberTicker } from '../dashboard/RollingNumberTicker';

interface BookingSearchResultCardProps {
  booking: BookingSearchResult;
  onPress: (booking: BookingSearchResult) => void;
  isDark?: boolean;
}

export const BookingSearchResultCard: React.FC<BookingSearchResultCardProps> = ({
  booking,
  onPress,
  isDark = true,
}) => {
  const t = getThemeColors(isDark);

  const status = booking.payment_status || 'upcoming';
  const isPaid = status === 'paid';
  const isOverdue = status === 'overdue';
  const isCancelled = booking.status === 'cancelled';

  const badgeVariant: SemanticVariant =
    isCancelled || isOverdue ? 'rose' : isPaid ? 'emerald' : 'amber';

  const statusLabel = isCancelled
    ? 'Cancelled'
    : isOverdue
    ? 'Overdue'
    : isPaid
    ? 'Paid in Full'
    : 'Pending Due';

  return (
    <AppCard
      variant="glass"
      padding="md"
      isDark={isDark}
      onPress={() => onPress(booking)}
      accessibilityLabel={`View details for bill ${booking.bill_number}`}
      style={styles.card}
    >
      <View style={styles.row}>
        <View style={styles.contentCol}>
          <View style={styles.topRow}>
            <View style={styles.billBadge}>
              <FileText size={11} color={t.goldText} />
              <Text style={[typography.caption, { color: t.goldText, fontWeight: '700' }]}>
                {booking.bill_number}
              </Text>
            </View>

            <StatusBadge
              label={statusLabel}
              variant={badgeVariant}
              size="sm"
              isDark={isDark}
            />
          </View>

          <Text style={[typography.cardTitle, { color: t.text, marginBottom: 3 }]} numberOfLines={1}>
            {booking.customer_name}
          </Text>

          <View style={styles.metaRow}>
            <Calendar size={12} color={t.textSubtle} />
            <Text style={[typography.caption, { color: t.textMuted }]} numberOfLines={1}>
              {booking.event_type} • {booking.start_date} ({booking.slot})
            </Text>
          </View>
        </View>

        <View style={styles.rightCol}>
          <RollingNumberTicker
            targetValue={Number(booking.total_contract_amount || 0)}
            isCurrency
            prefix="₹"
            style={[typography.cardTitle, { color: t.goldText, fontVariant: ['tabular-nums'] }]}
          />
          <ChevronRight size={18} color={t.textSubtle} />
        </View>
      </View>
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.sm + 2,
    minHeight: 74,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contentCol: {
    flex: 1,
    minWidth: 0,
    marginRight: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xxs,
  },
  billBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 0,
  },
});
