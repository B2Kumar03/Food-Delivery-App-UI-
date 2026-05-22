import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Image, ScrollView,
} from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, RADIUS } from '../data/theme';
import { useAuth } from '../context/AuthContext';
import { Divider } from './UI';

const DRAWER_ITEMS = [
  { icon: 'receipt-outline',    label: 'My Orders',       screen: 'Orders' },
  { icon: 'settings-outline',   label: 'Settings',        screen: null },
  { icon: 'help-circle-outline',label: 'Help & Support',  screen: null },
  { icon: 'star-outline',       label: 'Rate the App',    screen: null },
  { icon: 'gift-outline',       label: 'Refer & Earn',    screen: null },
  { icon: 'notifications-outline', label: 'Notifications', screen: null },
];

export default function CustomDrawerContent(props) {
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();
  const { navigation } = props;

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* User section */}
      <View style={styles.userSection}>
        <View style={styles.userRow}>
          {user?.avatar ? (
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarFallback]}>
              <Text style={styles.avatarInitial}>{user?.name?.[0] || 'U'}</Text>
            </View>
          )}
          <View style={styles.userInfo}>
            <Text style={styles.userName} numberOfLines={1}>{user?.name || 'Guest'}</Text>
            <Text style={styles.userEmail} numberOfLines={1}>{user?.email || ''}</Text>
          </View>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => navigation.closeDrawer()}
            activeOpacity={0.7}
          >
            <Ionicons name="close" size={20} color={COLORS.text2} />
          </TouchableOpacity>
        </View>

        {/* Credits pill */}
        <View style={styles.creditsPill}>
          <Ionicons name="wallet-outline" size={14} color={COLORS.accent} />
          <Text style={styles.creditsLabel}>SnapEats Credits</Text>
          <Text style={styles.creditsVal}>₹{user?.credits ?? 0}</Text>
          <TouchableOpacity style={styles.addCreditsBtn} activeOpacity={0.8}>
            <Text style={styles.addCreditsText}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Divider />

      {/* Nav items */}
      <ScrollView contentContainerStyle={styles.navList} showsVerticalScrollIndicator={false}>
        {DRAWER_ITEMS.map(item => (
          <TouchableOpacity
            key={item.label}
            style={styles.navItem}
            activeOpacity={0.7}
            onPress={() => {
              navigation.closeDrawer();
              if (item.screen) {
                navigation.navigate(item.screen);
              }
            }}
          >
            <View style={styles.navIcon}>
              <Ionicons name={item.icon} size={18} color={COLORS.accent} />
            </View>
            <Text style={styles.navLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={14} color={COLORS.text3} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Divider />

      {/* Logout */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={async () => {
            navigation.closeDrawer();
            await logout();
          }}
          activeOpacity={0.85}
        >
          <Ionicons name="log-out-outline" size={18} color={COLORS.error} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
        <Text style={styles.version}>SnapEats v1.0.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.surface },
  userSection: { padding: 20, paddingTop: 16 },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  avatar: { width: 56, height: 56, borderRadius: 28, borderWidth: 2.5, borderColor: COLORS.accent },
  avatarFallback: { backgroundColor: COLORS.surface2, alignItems: 'center', justifyContent: 'center' },
  avatarInitial: { color: COLORS.accent, fontSize: 22, fontWeight: '800' },
  userInfo: { flex: 1 },
  userName: { color: COLORS.text, fontSize: 16, fontWeight: '800', marginBottom: 2 },
  userEmail: { color: COLORS.text2, fontSize: 12 },
  closeBtn: {
    width: 32, height: 32, borderRadius: 9,
    backgroundColor: COLORS.surface2, alignItems: 'center', justifyContent: 'center',
  },
  creditsPill: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: COLORS.accent + '12', borderRadius: 12,
    borderWidth: 1, borderColor: COLORS.accent + '25',
    paddingHorizontal: 12, paddingVertical: 10,
  },
  creditsLabel: { color: COLORS.text2, fontSize: 12, flex: 1 },
  creditsVal: { color: COLORS.accent, fontSize: 18, fontWeight: '800' },
  addCreditsBtn: {
    backgroundColor: COLORS.accent, borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  addCreditsText: { color: COLORS.white, fontSize: 11, fontWeight: '700' },
  navList: { paddingVertical: 8 },
  navItem: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingHorizontal: 20, paddingVertical: 14,
  },
  navIcon: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: COLORS.accent + '14', alignItems: 'center', justifyContent: 'center',
  },
  navLabel: { flex: 1, color: COLORS.text, fontSize: 14, fontWeight: '600' },
  footer: { padding: 20, paddingTop: 16 },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: COLORS.error + '12', borderRadius: 12,
    borderWidth: 1, borderColor: COLORS.error + '25',
    height: 48, marginBottom: 14,
  },
  logoutText: { color: COLORS.error, fontSize: 14, fontWeight: '700' },
  version: { color: COLORS.text3, fontSize: 11, textAlign: 'center' },
});
