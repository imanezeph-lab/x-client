import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FeatureProvider } from './src/context/FeatureContext';
import HomeScreen from './src/screens/HomeScreen';
import SearchScreen from './src/screens/SearchScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import MessagesScreen from './src/screens/MessagesScreen';
import FeaturesScreen from './src/screens/FeaturesScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import { Text, View, StyleSheet } from 'react-native';

const Tab = createBottomTabNavigator();

const TAB_ICONS: Record<string, { active: string; inactive: string }> = {
  Home: { active: '●', inactive: '○' },
  Search: { active: '◉', inactive: '◎' },
  Notifications: { active: '🔔', inactive: '🔕' },
  Messages: { active: '✉️', inactive: '✉' },
  Features: { active: '⚙️', inactive: '⚙' },
  Profile: { active: '👤', inactive: '○' },
};

function TabIcon({ routeName, focused }: { routeName: string; focused: boolean }) {
  const icon = TAB_ICONS[routeName] || { active: '●', inactive: '○' };
  return (
    <View style={tabStyles.iconContainer}>
      <Text style={[tabStyles.icon, focused && tabStyles.iconFocused]}>
        {focused ? icon.active : icon.inactive}
      </Text>
    </View>
  );
}

const tabStyles = StyleSheet.create({
  iconContainer: { alignItems: 'center', justifyContent: 'center', width: 28, height: 28 },
  icon: { fontSize: 20, opacity: 0.5 },
  iconFocused: { opacity: 1 },
});

export default function App() {
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [ct0, setCt0] = useState<string | null>(null);

  useEffect(() => {
    AsyncStorage.getItem('twitter_auth_token').then(setAuthToken);
    AsyncStorage.getItem('twitter_ct0').then(setCt0);
  }, []);

  const handleCredentialsSaved = async (token: string, csrf: string) => {
    await AsyncStorage.setItem('twitter_auth_token', token);
    await AsyncStorage.setItem('twitter_ct0', csrf);
    setAuthToken(token);
    setCt0(csrf);
  };

  return (
    <FeatureProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ focused }) => <TabIcon routeName={route.name} focused={focused} />,
            tabBarActiveTintColor: '#1d9bf0',
            tabBarInactiveTintColor: '#666',
            tabBarStyle: {
              backgroundColor: '#000',
              borderTopColor: '#222',
              borderTopWidth: 0.5,
              paddingBottom: 4,
              paddingTop: 4,
            },
            tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
          })}
        >
          <Tab.Screen name="Home">
            {() => <HomeScreen authToken={authToken} ct0={ct0} />}
          </Tab.Screen>
          <Tab.Screen name="Search" component={SearchScreen} />
          <Tab.Screen name="Notifications" component={NotificationsScreen} />
          <Tab.Screen name="Messages" component={MessagesScreen} />
          <Tab.Screen name="Features" component={FeaturesScreen} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
          <Tab.Screen name="Settings">
            {() => <SettingsScreen onCredentialsSaved={handleCredentialsSaved} />}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </FeatureProvider>
  );
}
