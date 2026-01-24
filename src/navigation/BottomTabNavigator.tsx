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
  focused: boolean;
  color: string;
};

const TabIcon: React.FC<TabIconProps> = ({ icon, focused, color }) => {
  return (
    <View style={[styles.tabIconContainer, { opacity: focused ? 1 : 0.7 }]}>
      <Text style={[styles.tabIcon, { color }]}>{icon}</Text>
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
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      }}
    >
      <Tab.Screen
        name="Paldex"
        component={PaldexScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon icon="P" focused={focused} color={color} />
          ),
          tabBarLabel: t('navigation.paldex'),
        }}
      />
      <Tab.Screen
        name="ItemDex"
        component={ItemDexScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon icon="I" focused={focused} color={color} />
          ),
          tabBarLabel: t('navigation.itemdex'),
        }}
      />
      <Tab.Screen
        name="Breeding"
        component={BreedingScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon icon="B" focused={focused} color={color} />
          ),
          tabBarLabel: t('navigation.breeding'),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon icon="S" focused={focused} color={color} />
          ),
          tabBarLabel: t('navigation.settings'),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabIconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
  },
  tabIcon: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default BottomTabNavigator;
