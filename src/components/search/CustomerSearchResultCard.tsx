import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ChevronRight, Phone } from 'lucide-react-native';
import { CustomerSearchResult } from '../../types/search';
import { colors, getThemeColors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';
import { AppCard } from '../common/AppCard';
import { IconContainer } from '../common/IconContainer';
import { StatusBadge } from '../common/StatusBadge';

interface CustomerSearchResultCardProps {
  customer: CustomerSearchResult;
  onPress: (customer: CustomerSearchResult) => void;
  isDark?: boolean;
}

export const CustomerSearchResultCard: React.FC<CustomerSearchResultCardProps> = ({
  customer,
  onPress,
  isDark = true,
}) => {
  const t = getThemeColors(isDark);

  const initials = (customer.name || 'Customer')
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <AppCard
      variant="glass"
      padding="md"
      isDark={isDark}
      onPress={() => onPress(customer)}
      accessibilityLabel={`View CRM profile for ${customer.name}`}
      style={styles.card}
    >
      <View style={styles.row}>
        <View style={styles.leftRow}>
          <IconContainer variant="goldGradient" size="md" isDark={isDark}>
            <Text style={[typography.cardTitle, { color: colors.onGold }]}>{initials}</Text>
          </IconContainer>

          <View style={styles.infoCol}>
            <Text style={[typography.cardTitle, { color: t.text }]} numberOfLines={1}>
              {customer.name}
            </Text>

            <View style={styles.phoneRow}>
              <Phone size={12} color={t.textSubtle} />
              <Text style={[typography.subtitle, { color: t.textMuted, fontVariant: ['tabular-nums'] }]}>
                {customer.mobile}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.rightRow}>
          <StatusBadge
            label={`${customer.lifetimeBookingsCount} ${customer.lifetimeBookingsCount === 1 ? 'Booking' : 'Bookings'}`}
            variant="gold"
            size="sm"
            isDark={isDark}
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
    minHeight: 68,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
    minWidth: 0,
    marginRight: spacing.sm,
  },
  infoCol: {
    flex: 1,
    minWidth: 0,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 0,
  },
});
