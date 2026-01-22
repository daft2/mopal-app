import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks/useTheme';

export const SettingsScreen: React.FC = () => {
  const { t } = useTranslation();
  const { theme, themeMode, toggleTheme } = useTheme();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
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
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  creditsText: {
    fontSize: 12,
    marginBottom: 4,
  },
});

export default SettingsScreen;
