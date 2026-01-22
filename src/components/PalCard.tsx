import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Pal } from '../types';
import { useTheme } from '../hooks/useTheme';
import { getRarityColor } from '../utils/elementColors';
import ElementBadge from './ElementBadge';
import RarityBadge from './RarityBadge';

type PalCardProps = {
  pal: Pal;
  onPress?: () => void;
  compact?: boolean;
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
            },
          ]}
        >
          <Text style={styles.compactAvatarText}>
            {pal.name.charAt(0).toUpperCase()}
          </Text>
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
            },
          ]}
        >
          <Text style={[styles.avatarText, { color: rarityColor }]}>
            {pal.name.charAt(0).toUpperCase()}
          </Text>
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
      <Text
        style={[styles.description, { color: theme.colors.textSecondary }]}
        numberOfLines={2}
      >
        {pal.description}
      </Text>
      <View style={styles.statsPreview}>
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
            HP
          </Text>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>
            {pal.stats.hp}
          </Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
            ATK
          </Text>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>
            {pal.stats.attack}
          </Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
            DEF
          </Text>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>
            {pal.stats.defense}
          </Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
            SPD
          </Text>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>
            {pal.stats.speed}
          </Text>
        </View>
      </View>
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
    marginBottom: 12,
  },
  avatar: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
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
  description: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  statsPreview: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '500',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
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
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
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
