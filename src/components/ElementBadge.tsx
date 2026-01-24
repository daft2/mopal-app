import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { PalElement } from '../types';
import { useTheme } from '../hooks/useTheme';
import { getElementColor } from '../utils/elementColors';
import { getElementIconUrl, getElementEmoji } from '../utils/assetUrls';

type ElementBadgeProps = {
  element: PalElement;
  showLabel?: boolean;
  size?: 'small' | 'medium' | 'large';
};

export const ElementBadge: React.FC<ElementBadgeProps> = ({
  element,
  showLabel = true,
  size = 'medium',
}) => {
  const { theme } = useTheme();
  const [imageError, setImageError] = useState(false);
  const elementColor = getElementColor(element, theme.colors);
  const iconUrl = getElementIconUrl(element);
  const emoji = getElementEmoji(element);

  const sizeStyles = {
    small: {
      paddingHorizontal: theme.spacing.xs,
      paddingVertical: 2,
      fontSize: theme.fontSize.xs,
      iconSize: 14,
    },
    medium: {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      fontSize: theme.fontSize.sm,
      iconSize: 18,
    },
    large: {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      fontSize: theme.fontSize.md,
      iconSize: 24,
    },
  };

  const currentSize = sizeStyles[size];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: `${elementColor}20`,
          borderColor: elementColor,
          paddingHorizontal: currentSize.paddingHorizontal,
          paddingVertical: currentSize.paddingVertical,
          borderRadius: theme.borderRadius.full,
        },
      ]}
    >
      {!imageError ? (
        <Image
          source={{ uri: iconUrl }}
          style={{
            width: currentSize.iconSize,
            height: currentSize.iconSize,
          }}
          resizeMode="contain"
          onError={() => setImageError(true)}
        />
      ) : (
        <Text style={{ fontSize: currentSize.iconSize - 4 }}>{emoji}</Text>
      )}
      {showLabel && (
        <Text
          style={[
            styles.label,
            {
              color: elementColor,
              fontSize: currentSize.fontSize,
              marginLeft: theme.spacing.xs,
            },
          ]}
        >
          {element.charAt(0).toUpperCase() + element.slice(1)}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  label: {
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});

export default ElementBadge;
