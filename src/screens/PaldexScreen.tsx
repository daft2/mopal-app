import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks/useTheme';
import { SearchBar, PalCard, FilterChip } from '../components';
import { pals, searchPals } from '../data/pals';
import { Pal, PalElement } from '../types';
import { getElementColor } from '../utils/elementColors';

type PaldexScreenProps = {
  navigation: any;
};

const elements: Array<'all' | PalElement> = [
  'all',
  'neutral',
  'fire',
  'water',
  'grass',
  'electric',
  'ice',
  'ground',
  'dark',
  'dragon',
];

const rarities = ['all', 'common', 'uncommon', 'rare', 'epic', 'legendary'];

export const PaldexScreen: React.FC<PaldexScreenProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedElement, setSelectedElement] = useState<string>('all');
  const [selectedRarity, setSelectedRarity] = useState<string>('all');

  const filteredPals = useMemo(() => {
    let result = searchQuery ? searchPals(searchQuery) : [...pals];

    if (selectedElement !== 'all') {
      result = result.filter((pal) =>
        pal.elements.includes(selectedElement as PalElement)
      );
    }

    if (selectedRarity !== 'all') {
      result = result.filter((pal) => pal.rarity === selectedRarity);
    }

    return result.sort((a, b) => a.paldexNumber - b.paldexNumber);
  }, [searchQuery, selectedElement, selectedRarity]);

  const handlePalPress = useCallback(
    (pal: Pal) => {
      navigation.navigate('PalDetail', { pal });
    },
    [navigation]
  );

  const renderPal = useCallback(
    ({ item }: { item: Pal }) => (
      <PalCard pal={item} onPress={() => handlePalPress(item)} />
    ),
    [handlePalPress]
  );

  const keyExtractor = useCallback((item: Pal) => item.id, []);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          {t('paldex.title')}
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          {filteredPals.length} {filteredPals.length === 1 ? 'Pal' : 'Pals'}
        </Text>
      </View>

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder={t('paldex.searchPlaceholder')}
      />

      <View style={styles.filtersContainer}>
        <Text style={[styles.filterLabel, { color: theme.colors.textSecondary }]}>
          {t('paldex.filterByElement')}
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {elements.map((element) => (
            <FilterChip
              key={element}
              label={
                element === 'all'
                  ? t('paldex.allElements')
                  : t(`elements.${element}`)
              }
              selected={selectedElement === element}
              onPress={() => setSelectedElement(element)}
              color={
                element === 'all'
                  ? theme.colors.primary
                  : getElementColor(element as PalElement, theme.colors)
              }
            />
          ))}
        </ScrollView>

        <Text
          style={[
            styles.filterLabel,
            { color: theme.colors.textSecondary, marginTop: 8 },
          ]}
        >
          {t('paldex.filterByRarity')}
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {rarities.map((rarity) => (
            <FilterChip
              key={rarity}
              label={
                rarity === 'all' ? t('paldex.allRarities') : t(`rarity.${rarity}`)
              }
              selected={selectedRarity === rarity}
              onPress={() => setSelectedRarity(rarity)}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredPals}
        renderItem={renderPal}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
              {t('common.noResults')}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  filtersContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 8,
  },
  filterScroll: {
    paddingRight: 16,
  },
  listContent: {
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
  },
});

export default PaldexScreen;
