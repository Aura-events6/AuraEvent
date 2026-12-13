import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getThemeColors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { formatCurrency } from '../../utils/dateUtils';
import { DynamicExpenseItem } from './DynamicExpensesList';
import { RollingNumberTicker } from '../dashboard';
import { AppCard } from '../common/AppCard';

interface FinancialLedgerCardProps {
  baseCost: number;
  expenses: DynamicExpenseItem[];
  totalCost: number;
  advanceAmount: number;
  advanceMode: string;
  balanceDue: number;
  currencySymbol?: string;
  isDark?: boolean;
}

export const FinancialLedgerCard: React.FC<FinancialLedgerCardProps> = ({
  baseCost,
  expenses,
  totalCost,
  advanceAmount,
  balanceDue,
  currencySymbol = '₹',
  isDark = false,
}) => {
  const t = getThemeColors(isDark);
  const isFullyPaid = balanceDue === 0 && totalCost > 0;

  return (
    <AppCard
      variant="subcard"
      padding="md"
      accent="gold"
      isDark={isDark}
      style={[styles.ledgerCard, { backgroundColor: t.goldPillBg }]}
    >
      {/* Package Base Cost */}
      <View style={styles.lineItem}>
        <Text style={[typography.subtitle, styles.itemLabelMuted, { color: t.textSecondary }]}>
          Package Base Cost
        </Text>
        <Text style={[typography.caption, { color: t.text, fontWeight: '700' }]}>
          {formatCurrency(baseCost, currencySymbol)}
        </Text>
      </View>

      {/* Dynamic Expenses items */}
      {expenses.map(exp => {
        const amt = parseFloat(exp.amount) || 0;
        if (amt <= 0 && !exp.reason.trim()) return null;

        return (
          <View key={exp.id} style={styles.lineItem}>
            <Text style={[typography.subtitle, styles.itemLabelMuted, { color: t.textSecondary }]} numberOfLines={1}>
              {exp.reason.trim() || 'Extra Expense'}
            </Text>
            <Text style={[typography.caption, { color: t.text, fontWeight: '700' }]}>
              +{formatCurrency(amt, currencySymbol)}
            </Text>
          </View>
        );
      })}

      <View style={[styles.divider, { backgroundColor: t.divider }]} />

      {/* Total Amount */}
      <View style={styles.lineItem}>
        <Text style={[typography.cardTitle, { color: t.text }]}>
          Total Amount
        </Text>
        <Text style={[typography.cardTitle, { color: t.goldText, fontVariant: ['tabular-nums'] }]}>
          {formatCurrency(totalCost, currencySymbol)}
        </Text>
      </View>

      {/* Advance Paid Now */}
      <View style={[styles.lineItem, { marginTop: spacing.xxs }]}>
        <Text style={[typography.subtitle, { color: t.emeraldText, fontWeight: '600' }]}>
          Advance Paid Now
        </Text>
        <Text style={[typography.subtitle, { color: t.emeraldText, fontWeight: '700', fontVariant: ['tabular-nums'] }]}>
          -{formatCurrency(advanceAmount, currencySymbol)}
        </Text>
      </View>

      {/* Dashed divider & Remaining Balance Hero */}
      <View style={[styles.dashedHeroDivider, { borderTopColor: t.controlBorder }]}>
        <View style={styles.heroRow}>
          <View>
            <Text
              style={[
                typography.overline,
                { color: isFullyPaid ? t.emeraldText : t.goldText },
              ]}
            >
              {isFullyPaid ? 'FULLY PAID' : 'REMAINING BALANCE'}
            </Text>
            <Text
              style={[
                typography.micro,
                { color: isFullyPaid ? t.emeraldText : t.textMuted, marginTop: 2, fontWeight: '500' },
              ]}
            >
              {isFullyPaid ? 'No balance due' : 'Added to Khatabook'}
            </Text>
          </View>

          <RollingNumberTicker
            targetValue={balanceDue}
            isCurrency
            prefix={currencySymbol}
            style={[
              typography.heroValue,
              {
                fontSize: 22,
                color: isFullyPaid ? t.emeraldText : t.goldText,
              },
            ]}
          />
        </View>
      </View>
    </AppCard>
  );
};

const styles = StyleSheet.create({
  ledgerCard: {
    gap: spacing.xxs,
    marginTop: spacing.sm,
  },
  lineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  itemLabelMuted: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  divider: {
    height: 1,
    marginVertical: spacing.xxs,
  },
  dashedHeroDivider: {
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    paddingTop: spacing.md,
    marginTop: spacing.sm,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
});
