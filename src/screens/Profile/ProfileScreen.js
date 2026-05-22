import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Image, StatusBar, Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, RADIUS } from '../../data/theme';
import { useAuth } from '../../context/AuthContext';
import { Divider } from '../../components/UI';

const MENU_ITEMS = [
  { group: 'Account', items: [
    { icon: 'person-outline',    label: 'Edit Profile',       sub: 'Update your info' },
    { icon: 'location-outline',  label: 'Saved Addresses',    sub: '2 saved addresses' },
    { icon: 'card-outline',      label: 'Payment Methods',    sub: 'UPI, Cards' },
    { icon: 'gift-outline',      label: 'Referrals & Offers', sub: '₹240 credits earned' },
  ]},
  { group: 'Preferences', items: [
    { icon: 'notifications-outline', label: 'Notifications',  sub: 'Manage push alerts' },
    { icon: 'language-outline',      label: 'Language',       sub: 'English' },
  ]},
  { group: 'Support', items: [
    { icon: 'help-circle-outline', label: 'Help & Support',   sub: '24/7 available' },
    { icon: 'document-text-outline', label: 'Terms & Privacy', sub: 'Legal info' },
    { icon: 'star-outline',        label: 'Rate the App',     sub: 'Love SnapEats? Tell us!' },
  ]},
];

export default function ProfileScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity
          style={styles.menuBtn}
          onPress={() => navigation.openDrawer()}
          activeOpacity={0.8}
        >
          <Ionicons name="menu-outline" size={22} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── User card ── */}
        <View style={styles.userCard}>
          <View style={styles.avatarWrap}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarFallback]}>
                <Text style={styles.avatarInitial}>{user?.name?.[0] || 'U'}</Text>
              </View>
            )}
            <View style={styles.avatarBadge}>
              <Ionicons name="pencil" size={10} color={COLORS.white} />
            </View>
          </View>
          <Text style={styles.userName}>{user?.name || 'Guest User'}</Text>
          <Text style={styles.userEmail}>{user?.email || ''}</Text>
          {user?.phone && <Text style={styles.userPhone}>{user.phone}</Text>}
          <TouchableOpacity style={styles.editBtn} activeOpacity={0.8}>
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* ── Stats row ── */}
        <View style={styles.statsRow}>
          {[
            ['23', 'Orders', 'receipt-outline'],
            [`₹${user?.credits ?? 0}`, 'Credits', 'wallet-outline'],
            ['4.8', 'Rating', 'star-outline'],
          ].map(([v, l, icon]) => (
            <View key={l} style={styles.stat}>
              <Ionicons name={icon} size={16} color={COLORS.accent} style={{ marginBottom: 6 }} />
              <Text style={styles.statVal}>{v}</Text>
              <Text style={styles.statLabel}>{l}</Text>
            </View>
          ))}
        </View>

        {/* ── Credits banner ── */}
        <TouchableOpacity style={styles.creditBanner} activeOpacity={0.85}>
          <View style={styles.creditLeft}>
            <Ionicons name="wallet" size={20} color={COLORS.accent} />
            <View>
              <Text style={styles.creditTitle}>SnapEats Credits</Text>
              <Text style={styles.creditSub}>Use on your next order</Text>
            </View>
          </View>
          <View style={styles.creditRight}>
            <Text style={styles.creditVal}>₹{user?.credits ?? 0}</Text>
            <Ionicons name="chevron-forward" size={16} color={COLORS.accent} />
          </View>
        </TouchableOpacity>

        {/* ── Menu groups ── */}
        {MENU_ITEMS.map((group) => (
          <View key={group.group} style={styles.menuGroup}>
            <Text style={styles.groupLabel}>{group.group.toUpperCase()}</Text>
            <View style={styles.menuCard}>
              {group.items.map((item, idx) => (
                <View key={item.label}>
                  <TouchableOpacity style={styles.menuRow} activeOpacity={0.7}>
                    <View style={styles.menuIcon}>
                      <Ionicons name={item.icon} size={18} color={COLORS.accent} />
                    </View>
                    <View style={styles.menuText}>
                      <Text style={styles.menuLabel}>{item.label}</Text>
                      <Text style={styles.menuSub}>{item.sub}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={COLORS.text3} />
                  </TouchableOpacity>
                  {idx < group.items.length - 1 && <Divider style={{ marginLeft: 60 }} />}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* ── Logout ── */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
          <Ionicons name="log-out-outline" size={18} color={COLORS.error} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>SnapEats v1.0.0</Text>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 14, paddingBottom: 14,
  },
  title: { color: COLORS.text, fontSize: 26, fontWeight: '800', letterSpacing: -0.5 },
  menuBtn: {
    width: 38, height: 38, backgroundColor: COLORS.surface,
    borderRadius: 11, borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', justifyContent: 'center',
  },
  scroll: { paddingHorizontal: 20 },
  userCard: {
    backgroundColor: COLORS.surface, borderRadius: 20,
    borderWidth: 1, borderColor: COLORS.border,
    padding: 20, alignItems: 'center', marginBottom: 14,
  },
  avatarWrap: { position: 'relative', marginBottom: 12 },
  avatar: { width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor: COLORS.accent },
  avatarFallback: { backgroundColor: COLORS.surface2, alignItems: 'center', justifyContent: 'center' },
  avatarInitial: { color: COLORS.accent, fontSize: 28, fontWeight: '800' },
  avatarBadge: {
    position: 'absolute', bottom: 0, right: 0,
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: COLORS.accent, alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: COLORS.surface,
  },
  userName: { color: COLORS.text, fontSize: 20, fontWeight: '800', marginBottom: 3 },
  userEmail: { color: COLORS.text2, fontSize: 13, marginBottom: 2 },
  userPhone: { color: COLORS.text3, fontSize: 12, marginBottom: 14 },
  editBtn: {
    backgroundColor: COLORS.accent + '18', borderRadius: RADIUS.md,
    borderWidth: 1, borderColor: COLORS.accent + '35',
    paddingHorizontal: 22, paddingVertical: 8,
  },
  editBtnText: { color: COLORS.accent, fontSize: 13, fontWeight: '700' },
  statsRow: {
    flexDirection: 'row', gap: 10, marginBottom: 14,
  },
  stat: {
    flex: 1, backgroundColor: COLORS.surface, borderRadius: 14,
    borderWidth: 1, borderColor: COLORS.border,
    padding: 14, alignItems: 'center',
  },
  statVal: { color: COLORS.text, fontSize: 18, fontWeight: '800', marginBottom: 2 },
  statLabel: { color: COLORS.text3, fontSize: 10 },
  creditBanner: {
    backgroundColor: COLORS.accent + '12', borderRadius: 14,
    borderWidth: 1, borderColor: COLORS.accent + '28',
    padding: 14, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 20,
  },
  creditLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  creditTitle: { color: COLORS.text, fontSize: 14, fontWeight: '700', marginBottom: 2 },
  creditSub: { color: COLORS.text3, fontSize: 11 },
  creditRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  creditVal: { color: COLORS.accent, fontSize: 20, fontWeight: '800' },
  menuGroup: { marginBottom: 20 },
  groupLabel: { color: COLORS.text3, fontSize: 10, fontWeight: '700', letterSpacing: 1.2, marginBottom: 8 },
  menuCard: {
    backgroundColor: COLORS.surface, borderRadius: 16,
    borderWidth: 1, borderColor: COLORS.border, overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    padding: 14,
  },
  menuIcon: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: COLORS.accent + '16', alignItems: 'center', justifyContent: 'center',
  },
  menuText: { flex: 1 },
  menuLabel: { color: COLORS.text, fontSize: 14, fontWeight: '600', marginBottom: 2 },
  menuSub: { color: COLORS.text3, fontSize: 11 },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
    backgroundColor: COLORS.error + '12', borderRadius: 14,
    borderWidth: 1, borderColor: COLORS.error + '28',
    height: 50, marginBottom: 12,
  },
  logoutText: { color: COLORS.error, fontSize: 15, fontWeight: '700' },
  version: { color: COLORS.text3, fontSize: 11, textAlign: 'center', marginBottom: 4 },
});
