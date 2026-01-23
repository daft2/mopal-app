import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme, useDatabase } from '../hooks';
import { SearchBar, PalCard, FilterChip } from '../components';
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
  const { isReady, isLoading: dbLoading, getAllPals, getPalCount } = useDatabase();

  const [pals, setPals] = useState<Pal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedElement, setSelectedElement] = useState<string>('all');
  const [selectedRarity, setSelectedRarity] = useState<string>('all');
  const [totalCount, setTotalCount] = useState(0);

  // Fetch pals from database
  const fetchPals = useCallback(async () => {
    if (!isReady) return;

    setIsLoading(true);

    try {
      // Convert rarity string to number
      const rarityMap: Record<string, number> = {
        common: 1,
        uncommon: 2,
        rare: 3,
        epic: 4,
        legendary: 5,
      };

      const rarityNumber = selectedRarity !== 'all' ? rarityMap[selectedRarity] : undefined;

      const fetchedPals = await getAllPals({
        element: selectedElement !== 'all' ? selectedElement : undefined,
        rarity: rarityNumber,
        search: searchQuery || undefined,
      });

      setPals(fetchedPals);

      const count = await getPalCount();
      setTotalCount(count);
    } catch (error) {
      console.error('Failed to fetch pals:', error);
    } finally {
      setIsLoading(false);
    }
  }, [isReady, getAllPals, getPalCount, selectedElement, selectedRarity, searchQuery]);

  // Fetch pals when filters change
  useEffect(() => {
    fetchPals();
  }, [fetchPals]);

  // Handle refresh
  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await fetchPals();
    setIsRefreshing(false);
  }, [fetchPals]);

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

  // Show loading state while database initializes
  if (dbLoading) {
    return (
      <SafeAreaView
        style={[styles.container, styles.centerContent, { backgroundColor: theme.colors.background }]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.loadingText, { color: theme.colors.textSecondary }]}>
          {t('common.loading')}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          {t('paldex.title')}
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          {pals.length} {pals.length === 1 ? 'Pal' : 'Pals'}
          {totalCount > 0 && pals.length !== totalCount && ` of ${totalCount}`}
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
        data={pals}
        renderItem={renderPal}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
          />
        }
        ListEmptyComponent={
          isLoading ? (
            <View style={styles.emptyContainer}>
              <ActivityIndicator size="small" color={theme.colors.primary} />
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                {t('common.noResults')}
              </Text>
            </View>
          )
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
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
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
});

export default PaldexScreen;
