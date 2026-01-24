import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Modal,
  FlatList,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks/useTheme';
import { SearchBar, PalCard, ElementBadge, RarityBadge } from '../components';
import { useDatabase } from '../hooks/useDatabase';
import { calculateBreedingResult } from '../utils/breedingCalculator';
import { Pal } from '../types';
import { getRarityColor } from '../utils/elementColors';

export const BreedingScreen: React.FC = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const { isReady, isLoading: dbLoading, getAllPals, searchPals } = useDatabase();

  const [parent1, setParent1] = useState<Pal | null>(null);
  const [parent2, setParent2] = useState<Pal | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectingParent, setSelectingParent] = useState<1 | 2>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [allPals, setAllPals] = useState<Pal[]>([]);
  const [filteredPals, setFilteredPals] = useState<Pal[]>([]);
  const [isLoadingPals, setIsLoadingPals] = useState(false);

  // Load all pals when database is ready
  useEffect(() => {
    const loadPals = async () => {
      if (isReady) {
        setIsLoadingPals(true);
        try {
          const pals = await getAllPals();
          setAllPals(pals);
          setFilteredPals(pals);
        } catch (error) {
          console.error('Failed to load pals:', error);
        } finally {
          setIsLoadingPals(false);
        }
      }
    };
    loadPals();
  }, [isReady, getAllPals]);

  // Filter pals when search query changes
  useEffect(() => {
    const filterPals = async () => {
      if (!isReady) return;

      if (searchQuery.trim()) {
        try {
          const results = await searchPals(searchQuery);
          setFilteredPals(results);
        } catch (error) {
          console.error('Search failed:', error);
          setFilteredPals(allPals);
        }
      } else {
        setFilteredPals(allPals);
      }
    };
    filterPals();
  }, [searchQuery, isReady, searchPals, allPals]);

  // Calculate breeding result
  const breedingResult = parent1 && parent2
    ? calculateBreedingResult(parent1, parent2)
    : null;

  const openPalSelector = useCallback((parentNumber: 1 | 2) => {
    setSelectingParent(parentNumber);
    setSearchQuery('');
    setModalVisible(true);
  }, []);

  const selectPal = useCallback(
    (pal: Pal) => {
      if (selectingParent === 1) {
        setParent1(pal);
      } else {
        setParent2(pal);
      }
      setModalVisible(false);
    },
    [selectingParent]
  );

  const clearSelection = useCallback(() => {
    setParent1(null);
    setParent2(null);
  }, []);

  const renderParentSelector = (
    parent: Pal | null,
    parentNumber: 1 | 2,
    label: string
  ) => {
    const rarityColor = parent ? getRarityColor(parent.rarity) : theme.colors.border;

    return (
      <TouchableOpacity
        style={[
          styles.parentSelector,
          {
            backgroundColor: theme.colors.surface,
            borderColor: parent ? rarityColor : theme.colors.border,
            borderRadius: theme.borderRadius.lg,
          },
        ]}
        onPress={() => openPalSelector(parentNumber)}
      >
        {parent ? (
          <>
            <View
              style={[
                styles.parentAvatar,
                {
                  backgroundColor: `${rarityColor}20`,
                  borderRadius: theme.borderRadius.md,
                  overflow: 'hidden',
                },
              ]}
            >
              {parent.imageUrl ? (
                <Image
                  source={{ uri: parent.imageUrl }}
                  style={styles.parentAvatarImage}
                  resizeMode="contain"
                />
              ) : (
                <Text style={[styles.parentAvatarText, { color: rarityColor }]}>
                  {parent.name.charAt(0)}
                </Text>
              )}
            </View>
            <Text style={[styles.parentName, { color: theme.colors.text }]}>
              {parent.name}
            </Text>
            <View style={styles.parentElements}>
              {parent.elements.map((element) => (
                <View key={element} style={{ marginRight: 4 }}>
                  <ElementBadge element={element} size="small" showLabel={false} />
                </View>
              ))}
            </View>
          </>
        ) : (
          <>
            <View
              style={[
                styles.parentAvatar,
                {
                  backgroundColor: theme.colors.background,
                  borderRadius: theme.borderRadius.md,
                },
              ]}
            >
              <Text style={[styles.plusIcon, { color: theme.colors.textSecondary }]}>
                +
              </Text>
            </View>
            <Text style={[styles.selectLabel, { color: theme.colors.textSecondary }]}>
              {label}
            </Text>
          </>
        )}
      </TouchableOpacity>
    );
  };

  const renderPalItem = useCallback(
    ({ item }: { item: Pal }) => (
      <PalCard pal={item} compact onPress={() => selectPal(item)} />
    ),
    [selectPal]
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {t('breeding.title')}
          </Text>
        </View>

        {/* Parent Selection */}
        <View style={styles.parentsContainer}>
          {renderParentSelector(parent1, 1, t('breeding.selectParent1'))}

          <View style={styles.breedingIcon}>
            <Text style={styles.heartIcon}>❤️</Text>
          </View>

          {renderParentSelector(parent2, 2, t('breeding.selectParent2'))}
        </View>

        {/* Clear Button */}
        {(parent1 || parent2) && (
          <TouchableOpacity
            style={[
              styles.clearButton,
              {
                backgroundColor: theme.colors.error,
                borderRadius: theme.borderRadius.md,
              },
            ]}
            onPress={clearSelection}
          >
            <Text style={styles.clearButtonText}>
              {t('breeding.clearSelection')}
            </Text>
          </TouchableOpacity>
        )}

        {/* Result Section */}
        {breedingResult ? (
          <View
            style={[
              styles.resultSection,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.borderRadius.lg,
              },
            ]}
          >
            <Text style={[styles.resultTitle, { color: theme.colors.text }]}>
              {t('breeding.result')}
            </Text>

            <View style={styles.resultContent}>
              <View
                style={[
                  styles.offspringAvatar,
                  {
                    backgroundColor: `${getRarityColor(breedingResult.offspring.rarity)}20`,
                    borderRadius: theme.borderRadius.lg,
                    overflow: 'hidden',
                  },
                ]}
              >
                {breedingResult.offspring.imageUrl ? (
                  <Image
                    source={{ uri: breedingResult.offspring.imageUrl }}
                    style={styles.offspringAvatarImage}
                    resizeMode="contain"
                  />
                ) : (
                  <Text
                    style={[
                      styles.offspringAvatarText,
                      { color: getRarityColor(breedingResult.offspring.rarity) },
                    ]}
                  >
                    {breedingResult.offspring.name.charAt(0)}
                  </Text>
                )}
              </View>

              <Text style={[styles.offspringName, { color: theme.colors.text }]}>
                {breedingResult.offspring.name}
              </Text>

              <View style={styles.offspringBadges}>
                {breedingResult.offspring.elements.map((element) => (
                  <View key={element} style={{ marginRight: 6 }}>
                    <ElementBadge element={element} size="medium" />
                  </View>
                ))}
                <RarityBadge
                  rarity={breedingResult.offspring.rarity}
                  size="medium"
                />
              </View>

              <View
                style={[
                  styles.probabilityBox,
                  {
                    backgroundColor: `${theme.colors.success}20`,
                    borderRadius: theme.borderRadius.md,
                  },
                ]}
              >
                <Text
                  style={[styles.probabilityLabel, { color: theme.colors.success }]}
                >
                  Probability
                </Text>
                <Text
                  style={[styles.probabilityValue, { color: theme.colors.success }]}
                >
                  {breedingResult.probability}%
                </Text>
              </View>

              <Text
                style={[
                  styles.offspringDescription,
                  { color: theme.colors.textSecondary },
                ]}
              >
                {breedingResult.offspring.description}
              </Text>

              {/* Stats Preview */}
              <View style={styles.statsPreview}>
                <View style={styles.statItem}>
                  <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                    HP
                  </Text>
                  <Text style={[styles.statValue, { color: theme.colors.text }]}>
                    {breedingResult.offspring.stats.hp}
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                    ATK
                  </Text>
                  <Text style={[styles.statValue, { color: theme.colors.text }]}>
                    {breedingResult.offspring.stats.attack}
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                    DEF
                  </Text>
                  <Text style={[styles.statValue, { color: theme.colors.text }]}>
                    {breedingResult.offspring.stats.defense}
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                    SPD
                  </Text>
                  <Text style={[styles.statValue, { color: theme.colors.text }]}>
                    {breedingResult.offspring.stats.speed}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        ) : (
          <View
            style={[
              styles.noResultBox,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.borderRadius.lg,
              },
            ]}
          >
            <Text style={[styles.noResultText, { color: theme.colors.textSecondary }]}>
              {t('breeding.noParentsSelected')}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Pal Selection Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView
          style={[
            styles.modalContainer,
            { backgroundColor: theme.colors.background },
          ]}
        >
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
              {t('breeding.selectPal')}
            </Text>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={[
                styles.closeButton,
                { backgroundColor: theme.colors.surface },
              ]}
            >
              <Text style={{ color: theme.colors.text }}>✕</Text>
            </TouchableOpacity>
          </View>

          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={t('breeding.searchParent')}
          />

          {dbLoading || isLoadingPals ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
              <Text style={[styles.loadingText, { color: theme.colors.textSecondary }]}>
                Loading Pals...
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredPals}
              renderItem={renderPalItem}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.modalList}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
                    {searchQuery ? 'No Pals found' : 'No Pals available'}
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
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  parentsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 16,
  },
  parentSelector: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
  },
  parentAvatar: {
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  parentAvatarImage: {
    width: '100%',
    height: '100%',
  },
  parentAvatarText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  plusIcon: {
    fontSize: 32,
  },
  parentName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  parentElements: {
    flexDirection: 'row',
  },
  selectLabel: {
    fontSize: 14,
    textAlign: 'center',
  },
  breedingIcon: {
    paddingHorizontal: 12,
  },
  heartIcon: {
    fontSize: 24,
  },
  clearButton: {
    marginHorizontal: 16,
    marginTop: 16,
    padding: 12,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  resultSection: {
    margin: 16,
    padding: 20,
    borderWidth: 1,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  resultContent: {
    alignItems: 'center',
  },
  offspringAvatar: {
    width: 90,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  offspringAvatarImage: {
    width: '100%',
    height: '100%',
  },
  offspringAvatarText: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  offspringName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  offspringBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 12,
  },
  probabilityBox: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 12,
    alignItems: 'center',
  },
  probabilityLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  probabilityValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  offspringDescription: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  statsPreview: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingTop: 16,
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
  noResultBox: {
    margin: 16,
    padding: 40,
    alignItems: 'center',
    borderWidth: 1,
  },
  noResultText: {
    fontSize: 14,
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalList: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
  },
});

export default BreedingScreen;
