import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

type WorkType =
  | 'kindling'
  | 'watering'
  | 'planting'
  | 'electricity'
  | 'handiwork'
  | 'gathering'
  | 'lumbering'
  | 'mining'
  | 'medicine'
  | 'cooling'
  | 'transporting'
  | 'farming';

type WorkSuitabilityIconProps = {
  workType: WorkType;
  level: number;
};

const workIcons: Record<WorkType, string> = {
  kindling: '🔥',
  watering: '💧',
  planting: '🌱',
  electricity: '⚡',
  handiwork: '🔧',
  gathering: '🧺',
  lumbering: '🪓',
  mining: '⛏️',
  medicine: '💊',
  cooling: '❄️',
  transporting: '📦',
  farming: '🌾',
};

export const WorkSuitabilityIcon: React.FC<WorkSuitabilityIconProps> = ({
  workType,
  level,
}) => {
  const { theme } = useTheme();

  if (level === 0) return null;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.md,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <Text style={styles.icon}>{workIcons[workType]}</Text>
      <Text style={[styles.level, { color: theme.colors.primary }]}>
        {level}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 6,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
  },
  icon: {
    fontSize: 16,
  },
  level: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
});

export default WorkSuitabilityIcon;
