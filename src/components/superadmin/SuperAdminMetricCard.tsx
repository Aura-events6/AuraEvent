import React from 'react';
import { View } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { SemanticVariant } from '../../theme/colors';
import { KPICard } from '../common/KPICard';
import { spacing } from '../../theme/spacing';

export interface SuperAdminMetricCardProps {
  label: string;
  value: string;
  numericValue?: number;
  isCurrency?: boolean;
  subtitle?: string;
  icon: LucideIcon;
  variant?: 'gold' | 'success' | 'info' | 'danger' | 'warning';
  onPress?: () => void;
  width?: string | number;
}

const VARIANT_MAP: Record<NonNullable<SuperAdminMetricCardProps['variant']>, SemanticVariant> = {
  gold: 'gold',
  success: 'emerald',
  info: 'info',
  danger: 'rose',
  warning: 'amber',
};

export const SuperAdminMetricCard: React.FC<SuperAdminMetricCardProps> = ({
  label,
  value,
  numericValue,
  isCurrency = false,
  subtitle,
  icon,
  variant = 'gold',
  onPress,
  width = '48.2%',
}) => {
  return (
    <View style={{ width: width as any, marginBottom: spacing.md }}>
      <KPICard
        label={label}
        value={value}
        numericValue={numericValue}
        isCurrency={isCurrency}
        subtitle={subtitle}
        icon={icon}
        variant={VARIANT_MAP[variant]}
        size="md"
        accentBorder={variant === 'danger' || variant === 'warning'}
        onPress={onPress}
      />
    </View>
  );
};
