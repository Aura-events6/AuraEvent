import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { Coins, CheckCircle2, AlertCircle } from 'lucide-react-native';
import { CalendarSummary } from '../../types/calendar';
import { spacing } from '../../theme/spacing';
import { KPICard } from '../common/KPICard';

interface SummaryRevenueHeaderProps {
  summary?: CalendarSummary | null;
  currencySymbol?: string;
  isDark?: boolean;
  loading?: boolean;
  onPressPendingDue?: () => void;
}

export const SummaryRevenueHeader: React.FC<SummaryRevenueHeaderProps> = ({
  summary,
  currencySymbol = '₹',
  isDark = false,
  loading = false,
  onPressPendingDue,
}) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 600;

  const expectedRevenue = summary?.expected_revenue || 0;
  const collectedRevenue = summary?.collected_revenue || 0;
  const pendingBalance = summary?.pending_balance || 0;
  const totalBookings = summary?.total_bookings || 0;

  const collectionPercent =
    expectedRevenue > 0
      ? Math.round((collectedRevenue / expectedRevenue) * 100)
      : 100;

  return (
    <View style={styles.container}>
      <View style={styles.cardsRow}>
        <KPICard
          label="Expected"
          numericValue={expectedRevenue}
          isCurrency
          prefix={currencySymbol}
          subtitle={`${totalBookings} ${totalBookings === 1 ? 'Booking' : 'Bookings'}`}
          icon={Coins}
          variant="gold"
          size="sm"
          loading={loading}
          isDark={isDark}
          style={styles.halfCard}
        />

        <KPICard
          label="Collected"
          numericValue={collectedRevenue}
          isCurrency
          prefix={currencySymbol}
          subtitle={`${collectionPercent}% Paid`}
          icon={CheckCircle2}
          variant="emerald"
          size="sm"
          loading={loading}
          isDark={isDark}
          style={styles.halfCard}
        />

        {!isMobile && (
          <KPICard
            label="Pending Due"
            numericValue={pendingBalance}
            isCurrency
            prefix={currencySymbol}
            subtitle={pendingBalance > 0 ? 'Dues Ledger →' : 'All Settled ✓'}
            icon={AlertCircle}
            variant={pendingBalance > 0 ? 'amber' : 'emerald'}
            size="sm"
            pulseIcon={pendingBalance > 0}
            accentBorder={pendingBalance > 0}
            loading={loading}
            isDark={isDark}
            onPress={onPressPendingDue}
            accessibilityLabel={`Pending balance: ${currencySymbol}${pendingBalance}. Tap to open dues.`}
            style={styles.halfCard}
          />
        )}
      </View>

      {isMobile && (
        <KPICard
          label="Pending Dues"
          numericValue={pendingBalance}
          isCurrency
          prefix={currencySymbol}
          subtitle={pendingBalance > 0 ? 'Open Dues Ledger →' : 'All Settled ✓'}
          icon={AlertCircle}
          variant={pendingBalance > 0 ? 'amber' : 'emerald'}
          size="sm"
          pulseIcon={pendingBalance > 0}
          accentBorder={pendingBalance > 0}
          loading={loading}
          isDark={isDark}
          onPress={onPressPendingDue}
          accessibilityLabel={`Pending balance: ${currencySymbol}${pendingBalance}. Tap to open dues.`}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  halfCard: {
    flex: 1,
  },
});
