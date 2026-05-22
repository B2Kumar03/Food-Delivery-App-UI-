import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/Home/HomeScreen';
import RestaurantDetailScreen from '../screens/Restaurant/RestaurantDetailScreen';
import CartScreen from '../screens/Cart/CartScreen';
import { COLORS } from '../data/theme';
import { useCart } from '../context/CartContext';

const Stack = createStackNavigator();

function CartIcon({ navigation }) {
  const { totalItems } = useCart();
  if (!totalItems) return null;
  return (
    <TouchableOpacity
      style={styles.cartIcon}
      onPress={() => navigation.navigate('Cart')}
      activeOpacity={0.85}
    >
      <Ionicons name="cart-outline" size={20} color={COLORS.white} />
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{totalItems}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.bg, elevation: 0, shadowOpacity: 0 },
        headerTintColor: COLORS.text,
        headerTitleStyle: { fontWeight: '700', fontSize: 17 },
        headerBackTitleVisible: false,
        cardStyle: { backgroundColor: COLORS.bg },
      }}
    >
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="RestaurantDetail"
        component={RestaurantDetailScreen}
        options={({ navigation, route }) => ({
          headerShown: false,
          tabBarStyle: { display: 'none' },
        })}
      />
      <Stack.Screen
        name="Cart"
        component={CartScreen}
        options={({ navigation }) => ({
          headerShown: false,
          tabBarStyle: { display: 'none' },
          presentation: 'modal',
        })}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  cartIcon: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: COLORS.accent, borderRadius: 10,
    paddingHorizontal: 10, paddingVertical: 6, marginRight: 12,
  },
  badge: {
    backgroundColor: COLORS.white, borderRadius: 9,
    minWidth: 18, height: 18, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3,
  },
  badgeText: { color: COLORS.accent, fontSize: 10, fontWeight: '800' },
});
