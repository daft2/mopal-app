import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Pal, WorkSuitability } from '../types';
import { useTheme } from '../hooks/useTheme';
import { getRarityColor } from '../utils/elementColors';
import { getWorkIconUrl, getWorkEmoji } from '../utils/assetUrls';
import ElementBadge from './ElementBadge';
import RarityBadge from './RarityBadge';

type PalCardProps = {
  pal: Pal;
  onPress?: () => void;
  compact?: boolean;
};

const WorkIcon: React.FC<{ workType: keyof WorkSuitability; size: number }> = ({
  workType,
  size,
}) => {
  const [imageError, setImageError] = useState(false);
  const iconUrl = getWorkIconUrl(workType);
  const emoji = getWorkEmoji(workType);

  if (imageError || !iconUrl) {
    return <Text style={{ fontSize: size - 2 }}>{emoji}</Text>;
  }

  return (
    <Image
      source={{ uri: iconUrl }}
      style={{ width: size, height: size }}
      resizeMode="contain"
      onError={() => setImageError(true)}
    />
  );
};

export const PalCard: React.FC<PalCardProps> = ({ pal, onPress, compact = false }) => {
  const { theme } = useTheme();
  const rarityColor = getRarityColor(pal.rarity);

  if (compact) {
    return (
      <TouchableOpacity
        style={[
          styles.compactContainer,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.borderRadius.md,
            borderColor: theme.colors.border,
          },
        ]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <View
          style={[
            styles.compactAvatar,
            {
              backgroundColor: `${rarityColor}20`,
              borderRadius: theme.borderRadius.md,
              overflow: 'hidden',
            },
          ]}
        >
          {pal.imageUrl ? (
            <Image
              source={{ uri: pal.imageUrl }}
              style={styles.compactImage}
              resizeMode="contain"
            />
          ) : (
            <Text style={[styles.compactAvatarText, { color: rarityColor }]}>
              {pal.name.charAt(0).toUpperCase()}
            </Text>
          )}
        </View>
        <View style={styles.compactInfo}>
          <Text
            style={[styles.compactName, { color: theme.colors.text }]}
            numberOfLines={1}
          >
            {pal.name}
          </Text>
          <Text style={[styles.compactNumber, { color: theme.colors.textSecondary }]}>
            #{String(pal.paldexNumber).padStart(3, '0')}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  // Get active work suitabilities (level > 0)
  const workTypes: Array<keyof WorkSuitability> = [
    'kindling', 'watering', 'planting', 'electricity', 'handiwork', 'gathering',
    'lumbering', 'mining', 'medicine', 'cooling', 'transporting', 'farming',
  ];
  const activeWorkTypes = workTypes.filter((type) => pal.workSuitability[type] > 0);

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.borderRadius.lg,
          borderColor: theme.colors.border,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.avatar,
            {
              backgroundColor: `${rarityColor}20`,
              borderRadius: theme.borderRadius.lg,
              overflow: 'hidden',
            },
          ]}
        >
          {pal.imageUrl ? (
            <Image
              source={{ uri: pal.imageUrl }}
              style={styles.palImage}
              resizeMode="contain"
            />
          ) : (
            <Text style={[styles.avatarText, { color: rarityColor }]}>
              {pal.name.charAt(0).toUpperCase()}
            </Text>
          )}
        </View>
        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.number, { color: theme.colors.textSecondary }]}>
              #{String(pal.paldexNumber).padStart(3, '0')}
            </Text>
            <RarityBadge rarity={pal.rarity} size="small" />
          </View>
          <Text style={[styles.name, { color: theme.colors.text }]}>{pal.name}</Text>
          <View style={styles.elementsRow}>
            {pal.elements.map((element) => (
              <View key={element} style={{ marginRight: 4 }}>
                <ElementBadge element={element} size="small" />
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Work Suitability Section */}
      {activeWorkTypes.length > 0 && (
        <View style={[styles.workSuitabilityPreview, { borderTopColor: theme.colors.border }]}>
          <Text style={[styles.workLabel, { color: theme.colors.textSecondary }]}>
            Work Skills
          </Text>
          <View style={styles.workIconsRow}>
            {activeWorkTypes.slice(0, 6).map((type) => (
              <View
                key={type}
                style={[
                  styles.workBadge,
                  {
                    backgroundColor: theme.colors.background,
                    borderRadius: theme.borderRadius.sm,
                  },
                ]}
              >
                <WorkIcon workType={type} size={18} />
                <Text style={[styles.workLevel, { color: theme.colors.primary }]}>
                  {pal.workSuitability[type]}
                </Text>
              </View>
            ))}
            {activeWorkTypes.length > 6 && (
              <Text style={[styles.moreWork, { color: theme.colors.textSecondary }]}>
                +{activeWorkTypes.length - 6}
              </Text>
            )}
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
  },
  avatar: {
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  palImage: {
    width: '100%',
    height: '100%',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  number: {
    fontSize: 12,
    fontWeight: '500',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 2,
  },
  elementsRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  // Work Suitability styles
  workSuitabilityPreview: {
    paddingTop: 12,
    marginTop: 12,
    borderTopWidth: 1,
  },
  workLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  workIconsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  workBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
    marginBottom: 4,
  },
  workIcon: {
    fontSize: 14,
  },
  workLevel: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  moreWork: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  // Compact styles
  compactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  compactAvatar: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactImage: {
    width: '100%',
    height: '100%',
  },
  compactAvatarText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  compactInfo: {
    flex: 1,
    marginLeft: 12,
  },
  compactName: {
    fontSize: 16,
    fontWeight: '600',
  },
  compactNumber: {
    fontSize: 12,
  },
});

export default PalCard;
