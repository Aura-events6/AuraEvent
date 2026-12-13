import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Calendar,
  FileText,
  CreditCard,
  Phone,
  Clock,
  ChevronRight,
  AlertCircle,
} from 'lucide-react-native';
import { KhatabookDueItem } from '../../types/khatabook';
import { colors, getThemeColors } from '../../theme/colors';
import { spacing, layout } from '../../theme/spacing';
import { radius } from '../../theme/radius';
import { typography } from '../../theme/typography';
import { getGoldGlowShadow } from '../../theme/shadows';
import { formatCurrency } from '../../utils/dateUtils';
import { AppCard } from '../common/AppCard';
import { StatusBadge } from '../common/StatusBadge';
import { RollingNumberTicker } from '../dashboard/RollingNumberTicker';

interface KhatabookCardProps {
  item: KhatabookDueItem;
  currencySymbol?: string;
  isDark?: boolean;
  onPressCard: () => void;
  onPressWhatsApp: () => void;
  onPressRecordPayment: () => void;
}

export const KhatabookCard: React.FC<KhatabookCardProps> = ({
  item,
  currencySymbol = '₹',
  isDark = false,
  onPressCard,
  onPressWhatsApp,
  onPressRecordPayment,
}) => {
  const t = getThemeColors(isDark);

  const isOverdue = item.payment_status === 'overdue';
  const hasPromisedDate = Boolean(item.latest_promised_pay_by_date);

  const slotLabel =
    item.slot === 'full_day'
      ? 'Full Day'
      : item.slot === 'morning'
      ? 'Morning Slot'
      : 'Evening Slot';

  const formattedDate = new Date(item.start_date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const dueColor = isOverdue ? t.roseText : t.amberText;

  return (
    <AppCard
      variant="glass"
      padding="md"
      accent={isOverdue ? 'rose' : undefined}
      isDark={isDark}
      style={styles.card}
    >
      <Pressable
        onPress={onPressCard}
        accessibilityRole="button"
        accessibilityLabel={`Booking ${item.bill_number} for ${item.customer_name}. Due amount: ${formatCurrency(item.pending_balance, currencySymbol)}`}
        style={({ pressed }) => [
          styles.cardClickableBody,
          pressed ? { transform: [{ scale: 0.985 }] } : null,
        ]}
      >
        {/* Top Header Row: Status Badge & Bill Number */}
        <View style={styles.headerRow}>
          <View style={styles.badgeRow}>
            {isOverdue ? (
              <StatusBadge
                label="OVERDUE"
                variant="rose"
                size="sm"
                dot
                icon={<AlertCircle size={11} color={t.roseText} />}
                isDark={isDark}
              />
            ) : (
              <StatusBadge
                label="UPCOMING"
                variant="amber"
                size="sm"
                icon={<Clock size={11} color={t.amberText} />}
                isDark={isDark}
              />
            )}

            {hasPromisedDate && (
              <StatusBadge label="CREDIT" variant="info" size="sm" isDark={isDark} />
            )}
          </View>

          <View style={styles.billBox}>
            <Text style={[typography.caption, { color: t.textMuted }]}>
              {item.bill_number}
            </Text>
            <ChevronRight size={14} color={t.textMuted} />
          </View>
        </View>

        {/* Customer Info */}
        <View style={styles.customerRow}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text numberOfLines={1} style={[typography.cardTitle, styles.customerName, { color: t.text }]}>
              {item.customer_name}
            </Text>
            <View style={styles.phoneRow}>
              <Phone size={12} color={t.textMuted} />
              <Text style={[typography.subtitle, { color: t.textMuted, fontVariant: ['tabular-nums'] }]}>
                +91 {item.customer_mobile}
              </Text>
            </View>
          </View>

          <View style={styles.eventInfoCol}>
            <View style={styles.eventDateRow}>
              <Calendar size={13} color={t.goldText} />
              <Text style={[typography.caption, { color: t.goldText, fontWeight: '700' }]}>
                {formattedDate}
              </Text>
            </View>
            <Text style={[typography.micro, { color: t.textMuted }]}>
              {item.event_type} • {slotLabel}
            </Text>
          </View>
        </View>

        {/* Financial Bar */}
        <View
          style={[
            styles.financialBox,
            {
              backgroundColor: t.subcard,
              borderColor: t.subcardBorder,
            },
          ]}
        >
          <View style={styles.finCol}>
            <Text style={[typography.micro, { color: t.textMuted }]}>Contract</Text>
            <Text style={[typography.body, styles.finValue, { color: t.text }]}>
              {formatCurrency(item.total_contract_amount, currencySymbol)}
            </Text>
          </View>

          <View style={styles.finCol}>
            <Text style={[typography.micro, { color: t.textMuted }]}>Paid</Text>
            <Text style={[typography.body, styles.finValue, { color: t.emeraldText }]}>
              {formatCurrency(item.total_paid, currencySymbol)}
            </Text>
          </View>

          <View style={styles.finColRight}>
            <Text style={[typography.micro, { color: dueColor }]}>DUE BALANCE</Text>
            <RollingNumberTicker
              targetValue={item.pending_balance}
              isCurrency
              prefix={currencySymbol}
              duration={480}
              style={[typography.kpiValueCompact, { color: dueColor }]}
            />
          </View>
        </View>

        {hasPromisedDate && (
          <View style={styles.promisedNoticeRow}>
            <Clock size={12} color={t.infoText} />
            <Text style={[typography.caption, { color: t.infoText }]}>
              Promised Pay-by: {item.latest_promised_pay_by_date}
            </Text>
          </View>
        )}
      </Pressable>

      {/* Action Buttons Row */}
      <View style={styles.actionsRow}>
        <Pressable
          onPress={onPressWhatsApp}
          style={({ pressed }) => [
            styles.whatsAppBtn,
            {
              backgroundColor: t.goldPillBg,
              borderColor: t.controlBorder,
              transform: [{ scale: pressed ? 0.965 : 1 }],
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Share PDF bill"
        >
          <FileText size={15} color={t.goldText} />
          <Text style={[typography.buttonCompact, { color: t.goldText }]}>
            Share PDF Bill
          </Text>
        </Pressable>

        <Pressable
          onPress={onPressRecordPayment}
          style={({ pressed }) => [
            styles.recordPaymentBtnWrap,
            getGoldGlowShadow(),
            pressed ? { transform: [{ scale: 0.965 }] } : null,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Record payment installment"
        >
          <LinearGradient
            colors={isDark ? colors.goldGradientDark : colors.goldGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.recordPaymentBtn}
          >
            <CreditCard size={15} color={colors.onGold} />
            <Text style={[typography.buttonCompact, { color: colors.onGold }]}>
              Record Payment
            </Text>
          </LinearGradient>
        </Pressable>
      </View>
    </AppCard>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  cardClickableBody: {
    gap: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  billBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  customerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm + 2,
  },
  customerName: {
    fontSize: 15,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    marginTop: 2,
  },
  eventInfoCol: {
    alignItems: 'flex-end',
    gap: 2,
  },
  eventDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  financialBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  finCol: {
    gap: 2,
  },
  finColRight: {
    alignItems: 'flex-end',
    gap: 2,
  },
  finValue: {
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  promisedNoticeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.xxs,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.sm + 2,
    marginTop: 2,
  },
  whatsAppBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    borderRadius: radius.sm,
    borderWidth: 1,
    minHeight: layout.touchTargetMin,
  },
  recordPaymentBtnWrap: {
    flex: 1.2,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  recordPaymentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    minHeight: layout.touchTargetMin,
  },
});
