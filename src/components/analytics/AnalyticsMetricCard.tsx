import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  Coins,
  AlertTriangle,
  RotateCcw,
  Receipt,
  Wallet,
  LucideIcon,
} from 'lucide-react-native';
import { SemanticVariant } from '../../theme/colors';
import { KPICard } from '../common/KPICard';

export type MetricVariant = 'expected' | 'collected' | 'pending' | 'cancelled' | 'expense' | 'profit';

interface AnalyticsMetricCardProps {
  variant: MetricVariant;
  title: string;
  amount: number;
  subtitle: string;
  isDark?: boolean;
  onPress?: () => void;
}

export const AnalyticsMetricCard: React.FC<AnalyticsMetricCardProps> = ({
  variant,
  title,
  amount,
  subtitle,
  isDark,
  onPress,
}) => {
  const isProfitNegative = variant === 'profit' && amount < 0;

  const configMap: Record<MetricVariant, { icon: LucideIcon; semantic: SemanticVariant }> = {
    expected: { icon: Coins, semantic: 'gold' },
    collected: { icon: TrendingUp, semantic: 'emerald' },
    pending: { icon: AlertTriangle, semantic: 'amber' },
    cancelled: { icon: RotateCcw, semantic: 'rose' },
    expense: { icon: Receipt, semantic: 'rose' },
    profit: {
      icon: isProfitNegative ? TrendingDown : Wallet,
      semantic: isProfitNegative ? 'rose' : 'gold',
    },
  };

  const config = configMap[variant];
  const isWarningVariant = (variant === 'pending' || variant === 'cancelled') && amount > 0;

  return (
    <KPICard
      label={title}
      numericValue={amount}
      isCurrency
      subtitle={subtitle}
      icon={config.icon}
      variant={config.semantic}
      size="sm"
      pulseIcon={isWarningVariant}
      accentBorder={isWarningVariant || isProfitNegative}
      isDark={isDark}
      onPress={onPress}
      style={{ flex: 1, minWidth: 140 }}
    />
  );
};
