import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { getWorkIconUrl, getWorkEmoji } from '../utils/assetUrls';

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
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
};

const workLabels: Record<WorkType, string> = {
  kindling: 'Kindling',
  watering: 'Watering',
  planting: 'Planting',
  electricity: 'Electricity',
  handiwork: 'Handiwork',
  gathering: 'Gathering',
  lumbering: 'Lumbering',
  mining: 'Mining',
  medicine: 'Medicine',
  cooling: 'Cooling',
  transporting: 'Transporting',
  farming: 'Farming',
};

export const WorkSuitabilityIcon: React.FC<WorkSuitabilityIconProps> = ({
  workType,
  level,
  size = 'medium',
  showLabel = false,
}) => {
  const { theme } = useTheme();
  const [imageError, setImageError] = useState(false);
  const iconUrl = getWorkIconUrl(workType);
  const emoji = getWorkEmoji(workType);

  if (level === 0) return null;

  const sizeStyles = {
    small: { iconSize: 16, fontSize: 10, padding: 4, levelSize: 10 },
    medium: { iconSize: 22, fontSize: 12, padding: 6, levelSize: 12 },
    large: { iconSize: 28, fontSize: 14, padding: 8, levelSize: 14 },
  };

  const currentSize = sizeStyles[size];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.md,
          borderColor: theme.colors.border,
          padding: currentSize.padding,
        },
      ]}
    >
      {!imageError && iconUrl ? (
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
      <Text
        style={[
          styles.level,
          { color: theme.colors.primary, fontSize: currentSize.levelSize },
        ]}
      >
        {level}
      </Text>
      {showLabel && (
        <Text
          style={[
            styles.label,
            { color: theme.colors.textSecondary, fontSize: currentSize.fontSize },
          ]}
        >
          {workLabels[workType]}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
  },
  level: {
    fontWeight: 'bold',
    marginLeft: 4,
  },
  label: {
    marginLeft: 4,
  },
});

export default WorkSuitabilityIcon;
