import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { CreditCard, AlertCircle, Clock } from 'lucide-react-native';
import { KhatabookSummaryMetrics, KhatabookFilter } from '../../types/khatabook';
import { spacing } from '../../theme/spacing';
import { KPICard } from '../common/KPICard';

interface KhatabookSummaryHeaderProps {
  metrics: KhatabookSummaryMetrics;
  currencySymbol?: string;
  isDark?: boolean;
  selectedFilter?: KhatabookFilter;
  onSelectFilter?: (filter: KhatabookFilter) => void;
}

export const KhatabookSummaryHeader: React.FC<KhatabookSummaryHeaderProps> = ({
  metrics,
  currencySymbol = '₹',
  isDark = false,
  selectedFilter,
  onSelectFilter,
}) => {
  const { width } = useWindowDimensions();
  const isMobile = width < 600;

  return (
    <View style={[styles.container, !isMobile && styles.desktopContainer]}>
      <KPICard
        label="Total Outstanding"
        numericValue={metrics.totalOutstanding}
        isCurrency
        prefix={currencySymbol}
        subtitle={`${metrics.counts.all} Customer${metrics.counts.all === 1 ? '' : 's'}`}
        icon={CreditCard}
        variant="gold"
        size={isMobile ? 'md' : 'sm'}
        selected={selectedFilter === 'all'}
        isDark={isDark}
        onPress={() => onSelectFilter?.('all')}
        accessibilityLabel={`Total Outstanding Dues: ${metrics.totalOutstanding} for ${metrics.counts.all} customers`}
        style={!isMobile ? styles.desktopCard : undefined}
      />

      <View style={isMobile ? styles.splitRowMobile : styles.desktopRowWrap}>
        <KPICard
          label="Overdue"
          numericValue={metrics.totalOverdue}
          isCurrency
          prefix={currencySymbol}
          subtitle={`${metrics.counts.overdue} Past Event${metrics.counts.overdue === 1 ? '' : 's'}`}
          icon={AlertCircle}
          variant="rose"
          size="sm"
          pulseIcon={metrics.totalOverdue > 0}
          selected={selectedFilter === 'overdue'}
          accentBorder={metrics.totalOverdue > 0}
          isDark={isDark}
          onPress={() => onSelectFilter?.('overdue')}
          accessibilityLabel={`Overdue Dues: ${metrics.totalOverdue} for ${metrics.counts.overdue} past events`}
          style={styles.halfCard}
        />

        <KPICard
          label="Upcoming"
          numericValue={metrics.totalUpcoming}
          isCurrency
          prefix={currencySymbol}
          subtitle={`${metrics.counts.upcoming} Future Event${metrics.counts.upcoming === 1 ? '' : 's'}`}
          icon={Clock}
          variant="amber"
          size="sm"
          selected={selectedFilter === 'upcoming'}
          accentBorder={metrics.totalUpcoming > 0}
          isDark={isDark}
          onPress={() => onSelectFilter?.('upcoming')}
          accessibilityLabel={`Upcoming Dues: ${metrics.totalUpcoming} for ${metrics.counts.upcoming} future events`}
          style={styles.halfCard}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xxs,
    gap: spacing.md,
  },
  desktopContainer: {
    flexDirection: 'row',
  },
  splitRowMobile: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  halfCard: {
    flex: 1,
  },
  desktopCard: {
    flex: 1,
  },
  desktopRowWrap: {
    flexDirection: 'row',
    flex: 2,
    gap: spacing.md,
  },
});
