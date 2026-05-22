import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import OrdersScreen from '../screens/Orders/OrdersScreen';
import { COLORS } from '../data/theme';
import CustomDrawerContent from '../components/CustomDrawerContent';

const Drawer = createDrawerNavigator();

// Simple placeholder screens for drawer items
function SettingsScreen() {
  const React = require('react');
  const { View, Text, StyleSheet } = require('react-native');
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: COLORS.text, fontSize: 20, fontWeight: '700' }}>Settings</Text>
      <Text style={{ color: COLORS.text2, marginTop: 8 }}>Coming soon…</Text>
    </View>
  );
}

function HelpScreen() {
  const React = require('react');
  const { View, Text } = require('react-native');
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: COLORS.text, fontSize: 20, fontWeight: '700' }}>Help & Support</Text>
      <Text style={{ color: COLORS.text2, marginTop: 8 }}>24/7 support available</Text>
    </View>
  );
}

export default function ProfileDrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerPosition: 'right',
        drawerStyle: {
          backgroundColor: COLORS.surface,
          width: 300,
        },
        drawerActiveBackgroundColor: COLORS.accent + '18',
        drawerActiveTintColor: COLORS.accent,
        drawerInactiveTintColor: COLORS.text2,
        overlayColor: 'rgba(0,0,0,0.65)',
        swipeEdgeWidth: 60,
      }}
    >
      <Drawer.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{
          drawerLabel: 'Profile',
          drawerIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="DrawerOrders"
        component={OrdersScreen}
        options={{
          drawerLabel: 'My Orders',
          drawerIcon: ({ color, size }) => <Ionicons name="receipt-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          drawerLabel: 'Settings',
          drawerIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="Help"
        component={HelpScreen}
        options={{
          drawerLabel: 'Help & Support',
          drawerIcon: ({ color, size }) => <Ionicons name="help-circle-outline" size={size} color={color} />,
        }}
      />
    </Drawer.Navigator>
  );
}
