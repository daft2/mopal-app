import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks/useTheme';
import { PaldexScreen, ItemDexScreen, BreedingScreen, SettingsScreen } from '../screens';
import { BottomTabParamList } from './types';

const Tab = createBottomTabNavigator<BottomTabParamList>();

type TabIconProps = {
  icon: string;
  label: string;
  focused: boolean;
  color: string;
};

const TabIcon: React.FC<TabIconProps> = ({ icon, label, focused, color }) => {
  return (
    <View style={styles.tabIconContainer}>
      <Text style={[styles.tabIcon, { opacity: focused ? 1 : 0.7 }]}>{icon}</Text>
      <Text style={[styles.tabLabel, { color }]}>{label}</Text>
    </View>
  );
};

export const BottomTabNavigator: React.FC = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: 80,
          paddingBottom: 20,
          paddingTop: 10,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
      }}
    >
      <Tab.Screen
        name="Paldex"
        component={PaldexScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              icon="📖"
              label={t('navigation.paldex')}
              focused={focused}
              color={color}
            />
          ),
          tabBarLabel: () => null,
        }}
      />
      <Tab.Screen
        name="ItemDex"
        component={ItemDexScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              icon="🎒"
              label={t('navigation.itemdex')}
              focused={focused}
              color={color}
            />
          ),
          tabBarLabel: () => null,
        }}
      />
      <Tab.Screen
        name="Breeding"
        component={BreedingScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              icon="❤️"
              label={t('navigation.breeding')}
              focused={focused}
              color={color}
            />
          ),
          tabBarLabel: () => null,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              icon="⚙️"
              label={t('navigation.settings')}
              focused={focused}
              color={color}
            />
          ),
          tabBarLabel: () => null,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
});

export default BottomTabNavigator;
