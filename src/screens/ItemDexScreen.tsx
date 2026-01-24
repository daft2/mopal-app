import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  RefreshControl,
  Image,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme, useDatabase } from '../hooks';
import { SearchBar, PalCard } from '../components';
import { Pal } from '../types';
import { getRarityColor } from '../utils/elementColors';

type ItemDexScreenProps = {
  navigation: any;
};

type Item = {
  name: string;
  palCount: number;
};

type PalDrop = {
  pal: Pal;
  dropRate: number;
  minQty: number;
  maxQty: number;
};

export const ItemDexScreen: React.FC<ItemDexScreenProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { isReady, isLoading: dbLoading, getAllItems, getPalsByItemDrop, getItemCount } = useDatabase();

  const [items, setItems] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [totalCount, setTotalCount] = useState(0);

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [palDrops, setPalDrops] = useState<PalDrop[]>([]);
  const [isLoadingDrops, setIsLoadingDrops] = useState(false);

  // Fetch items from database
  const fetchItems = useCallback(async () => {
    if (!isReady) return;

    setIsLoading(true);
    try {
      const fetchedItems = await getAllItems({
        search: searchQuery || undefined,
      });
      setItems(fetchedItems);

      const count = await getItemCount();
      setTotalCount(count);
    } catch (error) {
      console.error('Failed to fetch items:', error);
    } finally {
      setIsLoading(false);
    }
  }, [isReady, getAllItems, getItemCount, searchQuery]);

  // Fetch items when search changes
  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // Handle refresh
  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await fetchItems();
    setIsRefreshing(false);
  }, [fetchItems]);

  // Handle item press - show Pals that drop it
  const handleItemPress = useCallback(async (itemName: string) => {
    setSelectedItem(itemName);
    setModalVisible(true);
    setIsLoadingDrops(true);

    try {
      const drops = await getPalsByItemDrop(itemName);
      setPalDrops(drops);
    } catch (error) {
      console.error('Failed to fetch pal drops:', error);
      setPalDrops([]);
    } finally {
      setIsLoadingDrops(false);
    }
  }, [getPalsByItemDrop]);

  const handlePalPress = useCallback((pal: Pal) => {
    setModalVisible(false);
    navigation.navigate('PalDetail', { pal });
  }, [navigation]);

  const renderItem = useCallback(
    ({ item }: { item: Item }) => (
      <TouchableOpacity
        style={[
          styles.itemCard,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.borderRadius.md,
          },
        ]}
        onPress={() => handleItemPress(item.name)}
      >
        <View style={styles.itemIconContainer}>
          <View
            style={[
              styles.itemIcon,
              { backgroundColor: `${theme.colors.primary}20`, borderRadius: theme.borderRadius.md },
            ]}
          >
            <Text style={styles.itemIconText}>
              {item.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        </View>
        <View style={styles.itemInfo}>
          <Text style={[styles.itemName, { color: theme.colors.text }]}>
            {item.name}
          </Text>
          <Text style={[styles.itemPalCount, { color: theme.colors.textSecondary }]}>
            {item.palCount} {item.palCount === 1 ? 'Pal' : 'Pals'} drop this
          </Text>
        </View>
        <Text style={[styles.arrowIcon, { color: theme.colors.textSecondary }]}>
          {'>'}
        </Text>
      </TouchableOpacity>
    ),
    [theme, handleItemPress]
  );

  const renderPalDrop = useCallback(
    ({ item }: { item: PalDrop }) => (
      <TouchableOpacity
        style={[
          styles.palDropCard,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.borderRadius.md,
          },
        ]}
        onPress={() => handlePalPress(item.pal)}
      >
        <View style={styles.palDropInfo}>
          <View
            style={[
              styles.palAvatar,
              {
                backgroundColor: `${getRarityColor(item.pal.rarity)}20`,
                borderRadius: theme.borderRadius.md,
                overflow: 'hidden',
              },
            ]}
          >
            {item.pal.imageUrl ? (
              <Image
                source={{ uri: item.pal.imageUrl }}
                style={styles.palAvatarImage}
                resizeMode="contain"
              />
            ) : (
              <Text style={[styles.palAvatarText, { color: getRarityColor(item.pal.rarity) }]}>
                {item.pal.name.charAt(0)}
              </Text>
            )}
          </View>
          <View style={styles.palNameContainer}>
            <Text style={[styles.palName, { color: theme.colors.text }]}>
              {item.pal.name}
            </Text>
            <Text style={[styles.palPaldex, { color: theme.colors.textSecondary }]}>
              #{String(item.pal.paldexNumber).padStart(3, '0')}
            </Text>
          </View>
        </View>
        <View style={styles.dropStats}>
          <View style={[styles.dropStat, { backgroundColor: `${theme.colors.success}20`, borderRadius: theme.borderRadius.sm }]}>
            <Text style={[styles.dropStatLabel, { color: theme.colors.success }]}>
              {t('itemdex.dropRate')}
            </Text>
            <Text style={[styles.dropStatValue, { color: theme.colors.success }]}>
              {item.dropRate}%
            </Text>
          </View>
          <View style={[styles.dropStat, { backgroundColor: `${theme.colors.primary}20`, borderRadius: theme.borderRadius.sm }]}>
            <Text style={[styles.dropStatLabel, { color: theme.colors.primary }]}>
              {t('itemdex.quantity')}
            </Text>
            <Text style={[styles.dropStatValue, { color: theme.colors.primary }]}>
              {item.minQty === item.maxQty ? item.minQty : `${item.minQty}-${item.maxQty}`}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    ),
    [theme, handlePalPress, t]
  );

  const keyExtractor = useCallback((item: Item) => item.name, []);
  const palDropKeyExtractor = useCallback((item: PalDrop) => item.pal.id, []);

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
          {t('itemdex.title')}
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          {items.length} {t('itemdex.itemCount')}
          {totalCount > 0 && items.length !== totalCount && ` of ${totalCount}`}
        </Text>
      </View>

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder={t('itemdex.searchPlaceholder')}
      />

      <FlatList
        data={items}
        renderItem={renderItem}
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
                {t('itemdex.noItems')}
              </Text>
            </View>
          )
        }
      />

      {/* Pal Drops Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView
          style={[styles.modalContainer, { backgroundColor: theme.colors.background }]}
        >
          <View style={styles.modalHeader}>
            <View>
              <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
                {selectedItem}
              </Text>
              <Text style={[styles.modalSubtitle, { color: theme.colors.textSecondary }]}>
                {t('itemdex.palsThatDrop')}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={[styles.closeButton, { backgroundColor: theme.colors.surface }]}
            >
              <Text style={{ color: theme.colors.text, fontSize: 16 }}>X</Text>
            </TouchableOpacity>
          </View>

          {isLoadingDrops ? (
            <View style={styles.modalLoadingContainer}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
          ) : (
            <FlatList
              data={palDrops}
              renderItem={renderPalDrop}
              keyExtractor={palDropKeyExtractor}
              contentContainerStyle={styles.modalListContent}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                    {t('itemdex.noPals')}
                  </Text>
                </View>
              }
            />
          )}
        </SafeAreaView>
      </Modal>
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
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
  itemIconContainer: {
    marginRight: 12,
  },
  itemIcon: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemIconText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6366F1',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  itemPalCount: {
    fontSize: 12,
  },
  arrowIcon: {
    fontSize: 18,
    fontWeight: '300',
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
  // Modal styles
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  modalSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalLoadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalListContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  palDropCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
  palDropInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  palAvatar: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  palAvatarImage: {
    width: '100%',
    height: '100%',
  },
  palAvatarText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  palNameContainer: {
    flex: 1,
  },
  palName: {
    fontSize: 16,
    fontWeight: '600',
  },
  palPaldex: {
    fontSize: 12,
    marginTop: 2,
  },
  dropStats: {
    flexDirection: 'row',
    gap: 8,
  },
  dropStat: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'center',
  },
  dropStatLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  dropStatValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default ItemDexScreen;
