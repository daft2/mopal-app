import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

type StatBarProps = {
  label: string;
  value: number;
  maxValue?: number;
  color?: string;
};

export const StatBar: React.FC<StatBarProps> = ({
  label,
  value,
  maxValue = 150,
  color,
}) => {
  const { theme } = useTheme();
  const percentage = Math.min((value / maxValue) * 100, 100);
  const barColor = color || theme.colors.primary;

  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <Text style={[styles.label, { color: theme.colors.text }]}>{label}</Text>
        <Text style={[styles.value, { color: theme.colors.textSecondary }]}>
          {value}
        </Text>
      </View>
      <View
        style={[
          styles.barBackground,
          {
            backgroundColor: theme.colors.border,
            borderRadius: theme.borderRadius.sm,
          },
        ]}
      >
        <View
          style={[
            styles.barFill,
            {
              width: `${percentage}%`,
              backgroundColor: barColor,
              borderRadius: theme.borderRadius.sm,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
  value: {
    fontSize: 12,
    fontWeight: '600',
  },
  barBackground: {
    height: 8,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
  },
});

export default StatBar;
