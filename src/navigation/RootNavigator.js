import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import BottomTabNavigator from './BottomTabNavigator';
import OrderTrackingScreen from '../screens/OrderTracking/OrderTrackingScreen';
import { COLORS } from '../data/theme';

const Stack = createStackNavigator();

export default function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.loading}>
        <View style={styles.logoBox}>
          <View style={styles.logoBg}>
            <ActivityIndicator color={COLORS.white} size="large" />
          </View>
        </View>
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animationEnabled: true }}>
      {!user ? (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      ) : (
        <>
          <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
          <Stack.Screen
            name="OrderTracking"
            component={OrderTrackingScreen}
            options={{
              presentation: 'card',
              cardStyleInterpolator: ({ current, layouts }) => ({
                cardStyle: {
                  transform: [{
                    translateY: current.progress.interpolate({
                      inputRange: [0, 1],
                      outputRange: [layouts.screen.height, 0],
                    }),
                  }],
                },
              }),
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBox: { alignItems: 'center', gap: 16 },
  logoBg: {
    width: 72, height: 72, backgroundColor: COLORS.accent,
    borderRadius: 20, alignItems: 'center', justifyContent: 'center',
  },
});
