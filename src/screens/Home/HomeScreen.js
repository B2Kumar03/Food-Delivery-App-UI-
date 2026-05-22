import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Image, FlatList, StatusBar, TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, RADIUS } from '../../data/theme';
import { RESTAURANTS, CATEGORIES, PROMOS } from '../../data/appData';
import RestaurantCard from '../../components/RestaurantCard';
import { SectionHeader } from '../../components/UI';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { totalItems } = useCart();
  const [activeCategory, setActiveCategory] = useState(null);

  const filtered = activeCategory
    ? RESTAURANTS.filter(r =>
        r.cuisine.toLowerCase().includes(activeCategory.toLowerCase()) ||
        r.tags?.some(t => t.toLowerCase().includes(activeCategory.toLowerCase()))
      )
    : RESTAURANTS;

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <View>
            <View style={styles.locationRow}>
              <Ionicons name="location" size={14} color={COLORS.accent} />
              <Text style={styles.deliveryLabel}>Delivering to</Text>
              <Ionicons name="chevron-down" size={14} color={COLORS.accent} />
            </View>
            <Text style={styles.address} numberOfLines={1}>Bandra West, Mumbai</Text>
          </View>
          <TouchableOpacity style={styles.avatarWrap} activeOpacity={0.8}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarFallback]}>
                <Text style={styles.avatarInitial}>
                  {user?.name?.[0] || 'U'}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* ── Search bar ── */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate('Search')}
          activeOpacity={0.85}
        >
          <Ionicons name="search-outline" size={18} color={COLORS.text3} />
          <Text style={styles.searchPlaceholder}>Search restaurants, cuisines…</Text>
          <View style={styles.searchDivider} />
          <Ionicons name="options-outline" size={18} color={COLORS.accent} />
        </TouchableOpacity>

        {/* ── Promo banners ── */}
        <FlatList
          data={PROMOS}
          keyExtractor={i => i.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.promoList}
          renderItem={({ item }) => (
            <View style={[styles.promoBanner, { backgroundColor: item.bg, borderColor: item.accent + '28' }]}>
              <View style={[styles.promoBubble1, { backgroundColor: item.accent + '12' }]} />
              <View style={[styles.promoBubble2, { backgroundColor: item.accent + '08' }]} />
              <Text style={styles.promoEmoji}>{item.emoji}</Text>
              <Text style={styles.promoTitle}>{item.title}</Text>
              <Text style={styles.promoSub}>{item.sub}</Text>
              <View style={[styles.promoTag, { backgroundColor: item.accent + '18', borderColor: item.accent + '30' }]}>
                <Text style={[styles.promoTagText, { color: item.accent }]}>CLAIM →</Text>
              </View>
            </View>
          )}
        />

        {/* ── Categories ── */}
        <View style={styles.section}>
          <SectionHeader title="What are you craving?" />
          <FlatList
            data={CATEGORIES}
            keyExtractor={i => i.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 10 }}
            renderItem={({ item }) => {
              const active = activeCategory === item.label;
              return (
                <TouchableOpacity
                  style={[styles.catBtn, active && styles.catBtnActive]}
                  onPress={() => setActiveCategory(active ? null : item.label)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.catEmoji}>{item.icon}</Text>
                  <Text style={[styles.catLabel, active && styles.catLabelActive]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>

        {/* ── Quick picks (horizontal) ── */}
        <View style={styles.section}>
          <SectionHeader title="Quick picks 🚀" action="See all" />
          <FlatList
            data={RESTAURANTS.slice(0, 4)}
            keyExtractor={i => i.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => navigation.navigate('RestaurantDetail', { restaurant: item })}
                activeOpacity={0.88}
              >
                <View style={styles.quickCard}>
                  <Image source={{ uri: item.image }} style={styles.quickImg} />
                  <View style={styles.quickBody}>
                    <Text style={styles.quickName} numberOfLines={1}>{item.name}</Text>
                    <Text style={styles.quickMeta}>{item.time} min · {item.rating}★</Text>
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* ── All restaurants ── */}
        <View style={[styles.section, styles.lastSection]}>
          <SectionHeader
            title={activeCategory ? `${activeCategory} places` : 'All restaurants'}
            action={activeCategory ? 'Clear' : null}
            onAction={() => setActiveCategory(null)}
          />
          {filtered.map(r => (
            <RestaurantCard
              key={r.id}
              restaurant={r}
              onPress={() => navigation.navigate('RestaurantDetail', { restaurant: r })}
            />
          ))}
          {filtered.length === 0 && (
            <View style={styles.noResults}>
              <Text style={styles.noResultsEmoji}>🍽️</Text>
              <Text style={styles.noResultsText}>No restaurants found</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingBottom: 20 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
  },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 2 },
  deliveryLabel: { fontSize: 11, color: COLORS.text3 },
  address: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  avatarWrap: { borderRadius: 12, overflow: 'hidden', borderWidth: 2, borderColor: COLORS.border },
  avatar: { width: 40, height: 40, resizeMode: 'cover' },
  avatarFallback: { backgroundColor: COLORS.surface2, alignItems: 'center', justifyContent: 'center' },
  avatarInitial: { color: COLORS.accent, fontSize: 16, fontWeight: '800' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.surface, borderRadius: 14,
    borderWidth: 1, borderColor: COLORS.border,
    marginHorizontal: 20, marginBottom: 16,
    paddingHorizontal: 14, height: 46, gap: 10,
  },
  searchPlaceholder: { flex: 1, color: COLORS.text3, fontSize: 14 },
  searchDivider: { width: 1, height: 20, backgroundColor: COLORS.border },
  promoList: { paddingHorizontal: 20, gap: 12, paddingBottom: 4 },
  promoBanner: {
    width: 255, height: 105, borderRadius: 16,
    padding: 16, borderWidth: 1, overflow: 'hidden', position: 'relative',
  },
  promoBubble1: {
    position: 'absolute', right: -24, top: -24,
    width: 100, height: 100, borderRadius: 50,
  },
  promoBubble2: {
    position: 'absolute', right: 10, bottom: -20,
    width: 70, height: 70, borderRadius: 35,
  },
  promoEmoji: { fontSize: 20, marginBottom: 4 },
  promoTitle: { color: COLORS.text, fontSize: 14, fontWeight: '800', marginBottom: 2 },
  promoSub: { color: COLORS.text2, fontSize: 11, marginBottom: 8 },
  promoTag: {
    alignSelf: 'flex-start', paddingHorizontal: 9, paddingVertical: 3,
    borderRadius: 6, borderWidth: 1,
  },
  promoTagText: { fontSize: 10, fontWeight: '700' },
  section: { paddingHorizontal: 20, paddingTop: 18 },
  lastSection: { paddingBottom: 10 },
  catBtn: {
    alignItems: 'center', paddingVertical: 10, paddingHorizontal: 13,
    backgroundColor: COLORS.surface, borderRadius: 14,
    borderWidth: 1, borderColor: COLORS.border, gap: 5,
  },
  catBtnActive: { backgroundColor: COLORS.accent + '18', borderColor: COLORS.accent },
  catEmoji: { fontSize: 22 },
  catLabel: { fontSize: 10, fontWeight: '600', color: COLORS.text2 },
  catLabelActive: { color: COLORS.accent },
  quickCard: {
    width: 165, backgroundColor: COLORS.surface, borderRadius: 14,
    overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border, marginRight: 12,
  },
  quickImg: { width: '100%', height: 100, resizeMode: 'cover' },
  quickBody: { padding: 10 },
  quickName: { color: COLORS.text, fontSize: 13, fontWeight: '700', marginBottom: 3 },
  quickMeta: { color: COLORS.text3, fontSize: 11 },
  noResults: { alignItems: 'center', paddingVertical: 40 },
  noResultsEmoji: { fontSize: 44, marginBottom: 12 },
  noResultsText: { color: COLORS.text2, fontSize: 15 },
});
