import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks/useTheme';
import {
  ElementBadge,
  RarityBadge,
  StatBar,
  WorkSuitabilityIcon,
} from '../components';
import { Pal, WorkSuitability } from '../types';
import { getRarityColor } from '../utils/elementColors';

type PalDetailScreenProps = {
  route: {
    params: {
      pal: Pal;
    };
  };
  navigation: any;
};

export const PalDetailScreen: React.FC<PalDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { pal } = route.params;
  const { t } = useTranslation();
  const { theme } = useTheme();
  const rarityColor = getRarityColor(pal.rarity);

  const workTypes: Array<keyof WorkSuitability> = [
    'kindling',
    'watering',
    'planting',
    'electricity',
    'handiwork',
    'gathering',
    'lumbering',
    'mining',
    'medicine',
    'cooling',
    'transporting',
    'farming',
  ];

  const activeWorkTypes = workTypes.filter(
    (type) => pal.workSuitability[type] > 0
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View
          style={[
            styles.header,
            {
              backgroundColor: `${rarityColor}20`,
            },
          ]}
        >
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: theme.colors.surface }]}
            onPress={() => navigation.goBack()}
          >
            <Text style={{ color: theme.colors.text }}>← Back</Text>
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <View
              style={[
                styles.avatar,
                {
                  backgroundColor: `${rarityColor}40`,
                  borderRadius: theme.borderRadius.full,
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
                  {pal.name.charAt(0)}
                </Text>
              )}
            </View>

            <View style={styles.headerInfo}>
              <Text style={[styles.number, { color: theme.colors.textSecondary }]}>
                #{String(pal.paldexNumber).padStart(3, '0')}
              </Text>
              <Text style={[styles.name, { color: theme.colors.text }]}>
                {pal.name}
              </Text>
              <View style={styles.badges}>
                {pal.elements.map((element) => (
                  <View key={element} style={{ marginRight: 6 }}>
                    <ElementBadge element={element} size="medium" />
                  </View>
                ))}
                <RarityBadge rarity={pal.rarity} size="medium" />
              </View>
            </View>
          </View>

          <Text
            style={[styles.description, { color: theme.colors.textSecondary }]}
          >
            {pal.description}
          </Text>
        </View>

        {/* Stats Section */}
        <View
          style={[
            styles.section,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            {t('palDetail.stats')}
          </Text>
          <StatBar
            label={t('palDetail.hp')}
            value={pal.stats.hp}
            color="#EF4444"
          />
          <StatBar
            label={t('palDetail.attack')}
            value={pal.stats.attack}
            color="#F97316"
          />
          <StatBar
            label={t('palDetail.defense')}
            value={pal.stats.defense}
            color="#3B82F6"
          />
          <StatBar
            label={t('palDetail.stamina')}
            value={pal.stats.stamina}
            color="#10B981"
          />
          <StatBar
            label={t('palDetail.support')}
            value={pal.stats.support}
            color="#8B5CF6"
          />
          <StatBar
            label={t('palDetail.speed')}
            value={pal.stats.speed}
            color="#06B6D4"
          />
        </View>

        {/* Partner Skill */}
        <View
          style={[
            styles.section,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            {t('palDetail.partnerSkill')}
          </Text>
          <View
            style={[
              styles.partnerSkillBox,
              {
                backgroundColor: `${theme.colors.primary}10`,
                borderRadius: theme.borderRadius.md,
              },
            ]}
          >
            <Text
              style={[styles.partnerSkillName, { color: theme.colors.primary }]}
            >
              {pal.partnerSkill.name}
            </Text>
            <Text
              style={[
                styles.partnerSkillDesc,
                { color: theme.colors.textSecondary },
              ]}
            >
              {pal.partnerSkill.description}
            </Text>
          </View>
        </View>

        {/* Work Suitability */}
        {activeWorkTypes.length > 0 && (
          <View
            style={[
              styles.section,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              {t('palDetail.workSuitability')}
            </Text>
            <View style={styles.workGrid}>
              {activeWorkTypes.map((type) => (
                <WorkSuitabilityIcon
                  key={type}
                  workType={type}
                  level={pal.workSuitability[type]}
                />
              ))}
            </View>
          </View>
        )}

        {/* Skills */}
        <View
          style={[
            styles.section,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            {t('palDetail.skills')}
          </Text>
          {pal.skills.map((skill) => (
            <View
              key={skill.id}
              style={[
                styles.skillItem,
                {
                  backgroundColor: theme.colors.background,
                  borderRadius: theme.borderRadius.md,
                },
              ]}
            >
              <View style={styles.skillHeader}>
                <Text style={[styles.skillName, { color: theme.colors.text }]}>
                  {skill.name}
                </Text>
                <ElementBadge element={skill.element} size="small" />
              </View>
              <Text
                style={[styles.skillDesc, { color: theme.colors.textSecondary }]}
              >
                {skill.description}
              </Text>
              <View style={styles.skillStats}>
                <Text
                  style={[styles.skillStat, { color: theme.colors.textSecondary }]}
                >
                  Power: {skill.power}
                </Text>
                <Text
                  style={[styles.skillStat, { color: theme.colors.textSecondary }]}
                >
                  Cooldown: {skill.cooldown}s
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Item Drops */}
        <View
          style={[
            styles.section,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            {t('palDetail.itemDrops')}
          </Text>
          {pal.itemDrops.map((drop) => (
            <View
              key={drop.itemId}
              style={[
                styles.dropItem,
                {
                  backgroundColor: theme.colors.background,
                  borderRadius: theme.borderRadius.md,
                },
              ]}
            >
              <Text style={[styles.dropName, { color: theme.colors.text }]}>
                {drop.itemName}
              </Text>
              <View style={styles.dropInfo}>
                <Text
                  style={[styles.dropStat, { color: theme.colors.textSecondary }]}
                >
                  {t('palDetail.dropRate')}: {drop.dropRate}%
                </Text>
                <Text
                  style={[styles.dropStat, { color: theme.colors.textSecondary }]}
                >
                  {t('palDetail.quantity')}: {drop.quantity.min}-{drop.quantity.max}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Locations */}
        <View
          style={[
            styles.section,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              marginBottom: 100,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            {t('palDetail.locations')}
          </Text>
          {pal.mapLocations.map((location, index) => (
            <View
              key={index}
              style={[
                styles.locationItem,
                {
                  backgroundColor: theme.colors.background,
                  borderRadius: theme.borderRadius.md,
                },
              ]}
            >
              <Text style={[styles.locationRegion, { color: theme.colors.text }]}>
                {location.region}
              </Text>
              <View style={styles.locationInfo}>
                <Text
                  style={[
                    styles.locationStat,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {t('palDetail.coordinates')}: ({location.coordinates.x},{' '}
                  {location.coordinates.y})
                </Text>
                <Text
                  style={[
                    styles.locationStat,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {t('palDetail.spawnRate')}:{' '}
                  {t(`palDetail.spawnRates.${location.spawnRate}`)}
                </Text>
                {location.timeOfDay && (
                  <Text
                    style={[
                      styles.locationStat,
                      { color: theme.colors.textSecondary },
                    ]}
                  >
                    {t('palDetail.timeOfDay')}:{' '}
                    {t(`palDetail.times.${location.timeOfDay}`)}
                  </Text>
                )}
              </View>
            </View>
          ))}
        </View>

        {/* Breeding Power */}
        <View
          style={[
            styles.breedingPowerBox,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
            },
          ]}
        >
          <Text
            style={[styles.breedingPowerLabel, { color: theme.colors.textSecondary }]}
          >
            {t('palDetail.breedingPower')}
          </Text>
          <Text
            style={[styles.breedingPowerValue, { color: theme.colors.primary }]}
          >
            {pal.breedingPower}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 16,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 90,
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
  },
  palImage: {
    width: '100%',
    height: '100%',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 16,
  },
  number: {
    fontSize: 14,
    fontWeight: '500',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 4,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  section: {
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  partnerSkillBox: {
    padding: 12,
  },
  partnerSkillName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  partnerSkillDesc: {
    fontSize: 14,
    lineHeight: 20,
  },
  workGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillItem: {
    padding: 12,
    marginBottom: 8,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  skillName: {
    fontSize: 16,
    fontWeight: '600',
  },
  skillDesc: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  skillStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  skillStat: {
    fontSize: 12,
  },
  dropItem: {
    padding: 12,
    marginBottom: 8,
  },
  dropName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  dropInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dropStat: {
    fontSize: 12,
  },
  locationItem: {
    padding: 12,
    marginBottom: 8,
  },
  locationRegion: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  locationInfo: {
    gap: 2,
  },
  locationStat: {
    fontSize: 12,
  },
  breedingPowerBox: {
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 100,
  },
  breedingPowerLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  breedingPowerValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default PalDetailScreen;
