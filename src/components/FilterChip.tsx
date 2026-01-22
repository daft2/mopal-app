import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

type FilterChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  color?: string;
};

export const FilterChip: React.FC<FilterChipProps> = ({
  label,
  selected,
  onPress,
  color,
}) => {
  const { theme } = useTheme();
  const chipColor = color || theme.colors.primary;

  return (
    <TouchableOpacity
      style={[
        styles.chip,
        {
          backgroundColor: selected ? chipColor : 'transparent',
          borderColor: chipColor,
          borderRadius: theme.borderRadius.full,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.label,
          {
            color: selected ? '#FFFFFF' : chipColor,
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
});

export default FilterChip;
