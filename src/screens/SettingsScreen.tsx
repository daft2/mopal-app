import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Switch,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks/useTheme';
import { useDatabase } from '../hooks/useDatabase';

export const SettingsScreen: React.FC = () => {
  const { t } = useTranslation();
  const { theme, themeMode, toggleTheme } = useTheme();
  const { isReady, getPalCount, syncFromApi, getLastSyncDate, needsSync } = useDatabase();

  const [palCount, setPalCount] = useState<number>(0);
  const [lastSync, setLastSync] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncNeeded, setSyncNeeded] = useState(false);

  // Load sync info when database is ready
  useEffect(() => {
    const loadSyncInfo = async () => {
      if (isReady) {
        try {
          const count = await getPalCount();
          setPalCount(count);

          const syncDate = await getLastSyncDate();
          setLastSync(syncDate);

          const needs = await needsSync();
          setSyncNeeded(needs);
        } catch (error) {
          console.error('Failed to load sync info:', error);
        }
      }
    };
    loadSyncInfo();
  }, [isReady, getPalCount, getLastSyncDate, needsSync]);

  const handleSync = useCallback(async () => {
    if (isSyncing) return;

    setIsSyncing(true);
    try {
      const result = await syncFromApi();
      if (result.success) {
        Alert.alert(
          'Sync Complete',
          `Successfully synced ${result.palsUpdated} Pals from the online database.`,
          [{ text: 'OK' }]
        );
        // Refresh counts
        const count = await getPalCount();
        setPalCount(count);
        const syncDate = await getLastSyncDate();
        setLastSync(syncDate);
        setSyncNeeded(false);
      } else {
        Alert.alert(
          'Sync Failed',
          result.error || 'Failed to sync with online database. Please try again later.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      Alert.alert(
        'Sync Error',
        'An unexpected error occurred while syncing.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsSyncing(false);
    }
  }, [isSyncing, syncFromApi, getPalCount, getLastSyncDate]);

  const formatLastSync = (dateString: string | null): string => {
    if (!dateString) return 'Never';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    } catch {
      return 'Unknown';
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {t('settings.title')}
          </Text>
        </View>

        {/* Theme Section */}
      <View
        style={[
          styles.section,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.borderRadius.lg,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          {t('settings.theme')}
        </Text>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={[styles.settingLabel, { color: theme.colors.text }]}>
              {t('settings.darkMode')}
            </Text>
            <Text
              style={[styles.settingDescription, { color: theme.colors.textSecondary }]}
            >
              {themeMode === 'dark'
                ? 'Dark theme is active'
                : 'Light theme is active'}
            </Text>
          </View>
          <Switch
            value={themeMode === 'dark'}
            onValueChange={toggleTheme}
            trackColor={{
              false: theme.colors.border,
              true: theme.colors.primary,
            }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      {/* Language Section */}
      <View
        style={[
          styles.section,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.borderRadius.lg,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          {t('settings.language')}
        </Text>

        <TouchableOpacity style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={[styles.settingLabel, { color: theme.colors.text }]}>
              English
            </Text>
            <Text
              style={[styles.settingDescription, { color: theme.colors.textSecondary }]}
            >
              Currently selected
            </Text>
          </View>
          <Text style={[styles.checkmark, { color: theme.colors.primary }]}>
            ✓
          </Text>
        </TouchableOpacity>
      </View>

      {/* Data Section */}
      <View
        style={[
          styles.section,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.borderRadius.lg,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Data
        </Text>

        <View style={styles.dataRow}>
          <Text style={[styles.settingLabel, { color: theme.colors.text }]}>
            Pals in Database
          </Text>
          <Text style={[styles.dataValue, { color: theme.colors.primary }]}>
            {palCount}
          </Text>
        </View>

        <View style={[styles.dataRow, { marginTop: 12 }]}>
          <Text style={[styles.settingLabel, { color: theme.colors.text }]}>
            Last Synced
          </Text>
          <Text style={[styles.dataValue, { color: theme.colors.textSecondary }]}>
            {formatLastSync(lastSync)}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.syncButton,
            {
              backgroundColor: isSyncing ? theme.colors.border : theme.colors.primary,
              borderRadius: theme.borderRadius.md,
            },
          ]}
          onPress={handleSync}
          disabled={isSyncing}
        >
          {isSyncing ? (
            <View style={styles.syncButtonContent}>
              <ActivityIndicator size="small" color="#FFFFFF" />
              <Text style={styles.syncButtonText}>Syncing...</Text>
            </View>
          ) : (
            <Text style={styles.syncButtonText}>
              {syncNeeded ? 'Sync Now (Update Available)' : 'Sync from Online'}
            </Text>
          )}
        </TouchableOpacity>

        <Text style={[styles.syncHint, { color: theme.colors.textSecondary }]}>
          Sync to get the latest Pal data from the Palworld database
        </Text>
      </View>

        {/* About Section */}
      <View
        style={[
          styles.section,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.borderRadius.lg,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          {t('settings.about')}
        </Text>

        <View style={styles.aboutContent}>
          <Text style={[styles.appName, { color: theme.colors.text }]}>
            {t('settings.appName')}
          </Text>
          <Text
            style={[styles.appDescription, { color: theme.colors.textSecondary }]}
          >
            {t('settings.appDescription')}
          </Text>

          <View
            style={[
              styles.versionBox,
              {
                backgroundColor: theme.colors.background,
                borderRadius: theme.borderRadius.md,
              },
            ]}
          >
            <Text
              style={[styles.versionLabel, { color: theme.colors.textSecondary }]}
            >
              {t('settings.version')}
            </Text>
            <Text style={[styles.versionValue, { color: theme.colors.text }]}>
              1.0.0
            </Text>
          </View>
        </View>
      </View>

        {/* Credits */}
        <View style={styles.credits}>
          <Text style={[styles.creditsText, { color: theme.colors.textSecondary }]}>
            Made with ❤️ for Palworld fans
          </Text>
          <Text style={[styles.creditsText, { color: theme.colors.textSecondary }]}>
            Palworld is a trademark of Pocketpair, Inc.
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
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  section: {
    margin: 16,
    marginTop: 8,
    padding: 16,
    borderWidth: 1,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  settingDescription: {
    fontSize: 13,
    marginTop: 2,
  },
  checkmark: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  aboutContent: {
    alignItems: 'center',
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  appDescription: {
    fontSize: 14,
    marginBottom: 16,
  },
  versionBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  versionLabel: {
    fontSize: 14,
  },
  versionValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  credits: {
    marginTop: 16,
    marginBottom: 40,
    alignItems: 'center',
  },
  creditsText: {
    fontSize: 12,
    marginBottom: 4,
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dataValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  syncButton: {
    marginTop: 16,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  syncButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  syncHint: {
    marginTop: 8,
    fontSize: 12,
    textAlign: 'center',
  },
});

export default SettingsScreen;
