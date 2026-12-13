import React from 'react';
import { Crown, Shield, ShieldCheck } from 'lucide-react-native';
import { UserRole } from '../types';
import { getThemeColors } from '../theme/colors';
import { StatusBadge } from './common/StatusBadge';
import { useAuth } from '../context/AuthContext';

interface RoleBadgeProps {
  role: UserRole;
  size?: 'small' | 'medium';
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ role, size = 'small' }) => {
  const { theme } = useAuth();
  const isDark = theme === 'dark';
  const t = getThemeColors(isDark);

  const isSuperAdmin = role === 'superadmin';
  const isOwner = role === 'owner';

  const variant = isSuperAdmin || isOwner ? 'gold' : 'info';
  const label = isSuperAdmin ? 'SUPERADMIN' : isOwner ? 'OWNER' : 'STAFF';
  const iconSize = size === 'medium' ? 14 : 12;
  const iconColor = variant === 'gold' ? t.goldText : t.infoText;

  const icon = isSuperAdmin ? (
    <ShieldCheck size={iconSize} color={iconColor} />
  ) : isOwner ? (
    <Crown size={iconSize} color={iconColor} />
  ) : (
    <Shield size={iconSize} color={iconColor} />
  );

  return (
    <StatusBadge
      label={label}
      variant={variant}
      size={size === 'medium' ? 'md' : 'sm'}
      icon={icon}
      isDark={isDark}
    />
  );
};
