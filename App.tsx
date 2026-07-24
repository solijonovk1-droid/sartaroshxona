import React, { useEffect } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import { Home, Calendar, History, Settings } from 'lucide-react-native';

import { AuthProvider, useAuth } from './src/context/AuthContext';
import { colors } from './src/theme';

import AuthScreen from './src/screens/Auth';
import ClientFlow from './src/screens/ClientFlow';
import MyBookings from './src/screens/MyBookings';
import AdminDashboard from './src/screens/AdminDashboard';
import HomeScreen from './src/screens/Home';

// Notifications setup
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.bgDark,
  },
};

// Client Tabs
function ClientTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.bgCard,
          borderTopColor: colors.border,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      <Tab.Screen 
        name="Book" 
        component={ClientFlow} 
        options={{
          tabBarLabel: 'Navbat Olish',
          tabBarIcon: ({ color, size }) => <Calendar color={color} size={size} />
        }} 
      />
      <Tab.Screen 
        name="MyBookings" 
        component={MyBookings} 
        options={{
          tabBarLabel: 'Tarix',
          tabBarIcon: ({ color, size }) => <History color={color} size={size} />
        }} 
      />
    </Tab.Navigator>
  );
}

// Router component reading from AuthContext
function Router() {
  const { role } = useAuth();

  useEffect(() => {
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        // Normally we'd handle error here
      }
    })();
  }, []);

  return (
    <NavigationContainer theme={MyTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bgDark } }}>
        {role === 'guest' && (
          <Stack.Screen name="Auth" component={AuthScreen} />
        )}
        
        {role === 'client' && (
          <Stack.Screen name="ClientRoot" component={ClientTabs} />
        )}

        {role === 'admin' && (
          <Stack.Screen name="AdminRoot" component={AdminDashboard} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <Router />
    </AuthProvider>
  );
}
