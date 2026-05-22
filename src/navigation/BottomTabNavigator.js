import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeStackNavigator from './HomeStackNavigator';
import SearchScreen from '../screens/Search/SearchScreen';
import OrdersScreen from '../screens/Orders/OrdersScreen';
import ProfileDrawerNavigator from './ProfileDrawerNavigator';
import { COLORS } from '../data/theme';
import { useCart } from '../context/CartContext';
import { SAMPLE_ORDERS } from '../data/appData';

const Tab = createBottomTabNavigator();

function CustomTabBar({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();
  const { totalItems, orders } = useCart();
  const liveOrderCount = orders.filter(o => !['Delivered', 'Cancelled'].includes(o.status)).length;

  const tabs = [
    { name: 'Home',    icon: 'home',            iconOutline: 'home-outline'    },
    { name: 'Search',  icon: 'search',          iconOutline: 'search-outline'  },
    { name: 'Orders',  icon: 'receipt',         iconOutline: 'receipt-outline' },
    { name: 'Profile', icon: 'person',          iconOutline: 'person-outline'  },
  ];

  return (
    <View style={[styles.tabBar, { paddingBottom: insets.bottom + 6 }]}>
      {state.routes.map((route, index) => {
        const tab = tabs[index];
        const focused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
        };

        const showBadge = route.name === 'Orders' && (totalItems > 0 || liveOrderCount > 0);
        const badgeCount = totalItems > 0 ? totalItems : liveOrderCount;

        return (
          <TouchableOpacity
            key={route.key}
            style={styles.tabItem}
            onPress={onPress}
            activeOpacity={0.7}
          >
            {focused && <View style={styles.activeIndicator} />}
            <View style={styles.tabIconWrap}>
              <Ionicons
                name={focused ? tab.icon : tab.iconOutline}
                size={24}
                color={focused ? COLORS.accent : COLORS.text3}
              />
              {showBadge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{badgeCount > 9 ? '9+' : badgeCount}</Text>
                </View>
              )}
            </View>
            <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
              {tab.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
      <Tab.Screen name="Profile" component={ProfileDrawerNavigator} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
    paddingHorizontal: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingTop: 4,
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    top: -10,
    width: 24,
    height: 3,
    borderRadius: 2,
    backgroundColor: COLORS.accent,
  },
  tabIconWrap: { position: 'relative' },
  badge: {
    position: 'absolute',
    top: -5,
    right: -7,
    minWidth: 17,
    height: 17,
    backgroundColor: COLORS.accent,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  badgeText: { color: COLORS.white, fontSize: 9, fontWeight: '800' },
  tabLabel: { fontSize: 10, fontWeight: '500', color: COLORS.text3 },
  tabLabelActive: { color: COLORS.accent, fontWeight: '700' },
});
