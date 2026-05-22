import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TextInput, FlatList,
  TouchableOpacity, Image, StatusBar, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { COLORS, RADIUS } from '../../data/theme';
import { RESTAURANTS, CATEGORIES } from '../../data/appData';
import { StarRow, TagPill } from '../../components/UI';

const RECENT = ['Biryani', 'Pizza', 'Burger', 'Chinese', 'Sushi'];
const FILTERS = ['All', 'Veg Only', 'Under ₹200', 'Top Rated', 'Fast Delivery', 'Offers'];

export default function SearchScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const scrollBottom = tabBarHeight + 16;
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [focused, setFocused] = useState(false);

  const results = query.trim()
    ? RESTAURANTS.filter(
        r =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.cuisine.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* ── Header ── */}
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
      </View>

      {/* ── Search bar ── */}
      <View style={styles.searchWrap}>
        <View style={[styles.searchBar, focused && styles.searchBarFocused]}>
          <Ionicons name="search-outline" size={18} color={COLORS.text3} />
          <TextInput
            ref={inputRef}
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Restaurants, cuisines, dishes…"
            placeholderTextColor={COLORS.text3}
            returnKeyType="search"
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            autoFocus={false}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={handleClear} activeOpacity={0.7}>
              <Ionicons name="close-circle" size={18} color={COLORS.text3} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* ── Filter chips ── */}
      <FlatList
        data={FILTERS}
        keyExtractor={i => i}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterList}
        renderItem={({ item }) => {
          const active = activeFilter === item;
          return (
            <TouchableOpacity
              style={[styles.filterChip, active && styles.filterChipActive]}
              onPress={() => setActiveFilter(item)}
              activeOpacity={0.8}
            >
              <Text style={[styles.filterText, active && styles.filterTextActive]}>{item}</Text>
            </TouchableOpacity>
          );
        }}
      />

      {/* ── Content ── */}
      {query.trim() === '' ? (
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[styles.scroll, { paddingBottom: scrollBottom }]}
        >
          {/* Recent */}
          <Text style={styles.sectionLabel}>RECENT SEARCHES</Text>
          <View style={styles.pillsRow}>
            {RECENT.map(s => (
              <TouchableOpacity
                key={s}
                style={styles.recentPill}
                onPress={() => setQuery(s)}
                activeOpacity={0.7}
              >
                <Ionicons name="time-outline" size={13} color={COLORS.text3} />
                <Text style={styles.recentText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Categories */}
          <Text style={styles.sectionLabel}>BROWSE BY CUISINE</Text>
          <View style={styles.catGrid}>
            {CATEGORIES.map(c => (
              <TouchableOpacity
                key={c.id}
                style={styles.catCard}
                onPress={() => setQuery(c.label)}
                activeOpacity={0.85}
              >
                <Text style={styles.catEmoji}>{c.icon}</Text>
                <Text style={styles.catLabel}>{c.label}</Text>
                <Ionicons name="chevron-forward" size={14} color={COLORS.text3} />
              </TouchableOpacity>
            ))}
          </View>

          {/* Popular restaurants */}
          <Text style={styles.sectionLabel}>POPULAR NEAR YOU</Text>
          {RESTAURANTS.slice(0, 3).map(r => (
            <TouchableOpacity
              key={r.id}
              style={styles.resultRow}
              onPress={() => navigation.navigate('Home', {
                screen: 'RestaurantDetail',
                params: { restaurant: r },
              })}
              activeOpacity={0.85}
            >
              <Image source={{ uri: r.image }} style={styles.resultImg} />
              <View style={styles.resultBody}>
                <Text style={styles.resultName}>{r.name}</Text>
                <Text style={styles.resultCuisine}>{r.cuisine}</Text>
                <View style={styles.resultMeta}>
                  <Ionicons name="time-outline" size={12} color={COLORS.text3} />
                  <Text style={styles.resultMetaText}>{r.time} min</Text>
                  <StarRow rating={r.rating} size={11} />
                </View>
              </View>
              <Ionicons name="chevron-forward" size={16} color={COLORS.text3} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <FlatList
          style={styles.scrollView}
          data={results}
          keyExtractor={i => i.id}
          contentContainerStyle={[styles.scroll, { paddingBottom: scrollBottom }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            <Text style={styles.resultCount}>
              {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
            </Text>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>🍽️</Text>
              <Text style={styles.emptyTitle}>No results found</Text>
              <Text style={styles.emptySub}>Try searching for something else</Text>
            </View>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.resultRow}
              onPress={() => navigation.navigate('Home', {
                screen: 'RestaurantDetail',
                params: { restaurant: item },
              })}
              activeOpacity={0.85}
            >
              <Image source={{ uri: item.image }} style={styles.resultImg} />
              <View style={styles.resultBody}>
                <Text style={styles.resultName}>{item.name}</Text>
                <Text style={styles.resultCuisine}>{item.cuisine}</Text>
                <View style={styles.resultMeta}>
                  <Ionicons name="time-outline" size={12} color={COLORS.text3} />
                  <Text style={styles.resultMetaText}>{item.time} min</Text>
                  <StarRow rating={item.rating} size={11} />
                </View>
              </View>
              <Ionicons name="chevron-forward" size={16} color={COLORS.text3} />
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 4 },
  title: { color: COLORS.text, fontSize: 26, fontWeight: '800', letterSpacing: -0.5 },
  searchWrap: { paddingHorizontal: 20, paddingVertical: 10 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: COLORS.surface, borderRadius: 14,
    borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, height: 48,
  },
  searchBarFocused: { borderColor: COLORS.accent },
  searchInput: { flex: 1, color: COLORS.text, fontSize: 15 },
  filterList: { paddingHorizontal: 20, paddingBottom: 10, gap: 8 },
  filterChip: {
    paddingHorizontal: 14, paddingVertical: 7,
    backgroundColor: COLORS.surface, borderRadius: 20,
    borderWidth: 1, borderColor: COLORS.border,
  },
  filterChipActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  filterText: { color: COLORS.text2, fontSize: 13, fontWeight: '600' },
  filterTextActive: { color: COLORS.white },
  scrollView: { flex: 1 },
  scroll: { paddingHorizontal: 20, flexGrow: 1 },
  sectionLabel: {
    color: COLORS.text3, fontSize: 11, fontWeight: '700',
    letterSpacing: 1.2, marginBottom: 10, marginTop: 18,
  },
  pillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  recentPill: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: COLORS.surface, borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 8,
    borderWidth: 1, borderColor: COLORS.border,
  },
  recentText: { color: COLORS.text2, fontSize: 13 },
  catGrid: { gap: 8 },
  catCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: COLORS.surface, borderRadius: 14,
    borderWidth: 1, borderColor: COLORS.border,
    padding: 14,
  },
  catEmoji: { fontSize: 22 },
  catLabel: { flex: 1, color: COLORS.text, fontSize: 14, fontWeight: '600' },
  resultCount: { color: COLORS.text2, fontSize: 13, marginBottom: 12, marginTop: 4 },
  resultRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  resultImg: {
    width: 62, height: 62, borderRadius: 12,
    backgroundColor: COLORS.surface2,
  },
  resultBody: { flex: 1 },
  resultName: { color: COLORS.text, fontSize: 14, fontWeight: '700', marginBottom: 2 },
  resultCuisine: { color: COLORS.text2, fontSize: 12, marginBottom: 5 },
  resultMeta: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  resultMetaText: { color: COLORS.text3, fontSize: 11 },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyEmoji: { fontSize: 52, marginBottom: 14 },
  emptyTitle: { color: COLORS.text, fontSize: 18, fontWeight: '800', marginBottom: 6 },
  emptySub: { color: COLORS.text2, fontSize: 14 },
});
