import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useResponsive } from '@/hooks/use-responsive';
import type { BookingStatus } from '@/types';

interface StatusBadgeProps {
  status: BookingStatus;
}

const STATUS_CONFIG: Record<BookingStatus, { label: string; colorKey: 'success' | 'warning' | 'error' | 'info' | 'muted' }> = {
  pending: { label: 'Awaiting Approval', colorKey: 'warning' },
  approved: { label: 'Approved', colorKey: 'success' },
  rejected: { label: 'Not Approved', colorKey: 'error' },
  cancelled_by_user: { label: 'Cancelled', colorKey: 'muted' },
  cancelled_by_admin: { label: 'Cancelled', colorKey: 'muted' },
  completed: { label: 'Completed', colorKey: 'info' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const colors = useColors();
  const { fs } = useResponsive();
  const config = STATUS_CONFIG[status];
  const color = colors[config.colorKey];

  return (
    <View style={[styles.badge, { backgroundColor: `${color}18` }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.label, { color, fontSize: fs(12) }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 6,
    alignSelf: 'flex-start',
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  label: { fontWeight: '600', letterSpacing: 0.2 },
});
