import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { getRarityColor } from '../utils/elementColors';

type RarityBadgeProps = {
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  size?: 'small' | 'medium' | 'large';
};

export const RarityBadge: React.FC<RarityBadgeProps> = ({ rarity, size = 'medium' }) => {
  const { theme } = useTheme();
  const rarityColor = getRarityColor(rarity);

  const sizeStyles = {
    small: {
      paddingHorizontal: theme.spacing.xs,
      paddingVertical: 2,
      fontSize: theme.fontSize.xs,
    },
    medium: {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      fontSize: theme.fontSize.sm,
    },
    large: {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      fontSize: theme.fontSize.md,
    },
  };

  const currentSize = sizeStyles[size];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: `${rarityColor}20`,
          borderColor: rarityColor,
          paddingHorizontal: currentSize.paddingHorizontal,
          paddingVertical: currentSize.paddingVertical,
          borderRadius: theme.borderRadius.full,
        },
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color: rarityColor,
            fontSize: currentSize.fontSize,
          },
        ]}
      >
        {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1,
  },
  label: {
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});

export default RarityBadge;
