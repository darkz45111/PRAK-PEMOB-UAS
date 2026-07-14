import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { useApp } from '../context/AppContext';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import WishlistScreen from '../screens/WishlistScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const C = {
  primary: '#7B1E1E',
  white: '#FFFFFF',
  gray: '#9E9E9E',
  gold: '#C9A84C',
};

const headerOptions = {
  headerStyle: { backgroundColor: C.primary },
  headerTintColor: C.white,
  headerTitleStyle: { fontWeight: '700', fontSize: 17 },
  headerShadowVisible: false,
};

// ── Home Stack (Home + ProductDetail) ──────────────────────────────────────
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'KampusMarket' }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Detail Produk' }}
      />
    </Stack.Navigator>
  );
}

// ── Main Tabs ───────────────────────────────────────────────────────────────
function MainTabs() {
  const { state } = useApp();
  const wishCount = state.wishlist.length;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: C.primary,
        tabBarInactiveTintColor: C.gray,
        tabBarStyle: {
          elevation: 12,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.08,
          shadowRadius: 8,
          borderTopWidth: 0,
          height: 60,
          paddingBottom: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            HomeTab: focused ? 'home' : 'home-outline',
            WishlistTab: focused ? 'heart' : 'heart-outline',
            ProfileTab: focused ? 'person' : 'person-outline',
          };
          return <Ionicons name={icons[route.name]} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{ title: 'Beranda' }}
      />
      <Tab.Screen
        name="WishlistTab"
        component={WishlistScreen}
        options={{
          title: 'Wishlist',
          headerShown: true,
          ...headerOptions,
          headerStyle: { backgroundColor: C.primary },
          tabBarBadge: wishCount > 0 ? wishCount : undefined,
          tabBarBadgeStyle: { backgroundColor: C.gold, color: C.primary, fontSize: 10 },
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profil',
          headerShown: true,
          ...headerOptions,
          headerStyle: { backgroundColor: C.primary },
        }}
      />
    </Tab.Navigator>
  );
}

// ── Auth Stack ──────────────────────────────────────────────────────────────
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

// ── Root Navigator ──────────────────────────────────────────────────────────
export default function AppNavigator() {
  const { state } = useApp();
  return (
    <NavigationContainer>
      {state.isAuthenticated ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
