import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Image, FlatList, Animated, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, RADIUS, SHADOW } from '../../data/theme';
import { MENU_SECTIONS } from '../../data/appData';
import { VegDot, StarRow, ItemStepper, TagPill, Divider } from '../../components/UI';
import { useCart } from '../../context/CartContext';

export default function RestaurantDetailScreen({ route, navigation }) {
  const { restaurant } = route.params;
  const insets = useSafeAreaInsets();
  const { items, addItem, removeItem, totalItems, totalPrice } = useCart();
  const [activeSection, setActiveSection] = useState('popular');
  const scrollRef = useRef(null);

  const getQty = (itemId) => items[itemId]?.qty ?? 0;

  const sectionRefs = {};

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: totalItems > 0 ? 100 : 40 }}
        stickyHeaderIndices={[1]}
      >
        {/* ── Hero ── */}
        <View style={styles.hero}>
          <Image source={{ uri: restaurant.coverImage || restaurant.image }} style={styles.heroImg} resizeMode="cover" />
          <LinearGradient
            colors={['rgba(0,0,0,0.55)', 'transparent', 'rgba(10,10,10,0.96)']}
            style={StyleSheet.absoluteFill}
          />

          {/* Back */}
          <View style={[styles.heroTop, { paddingTop: insets.top + 8 }]}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
              <Ionicons name="chevron-back" size={20} color={COLORS.text} />
            </TouchableOpacity>
            {totalItems > 0 && (
              <TouchableOpacity
                style={styles.cartFab}
                onPress={() => navigation.navigate('Cart')}
                activeOpacity={0.85}
              >
                <Ionicons name="cart-outline" size={16} color={COLORS.white} />
                <Text style={styles.cartFabText}>{totalItems}</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Info */}
          <View style={styles.heroBottom}>
            {restaurant.offer && (
              <View style={styles.offerBadge}>
                <Ionicons name="pricetag-outline" size={11} color={COLORS.accent} />
                <Text style={styles.offerText}>{restaurant.offer}</Text>
              </View>
            )}
            <Text style={styles.restName}>{restaurant.name}</Text>
            <Text style={styles.restCuisine}>{restaurant.cuisine}</Text>
          </View>
        </View>

        {/* ── Sticky info strip ── */}
        <View style={styles.infoStrip}>
          {[
            [restaurant.rating + '★', 'Rating', 'star'],
            [restaurant.time + ' min', 'Delivery', 'time-outline'],
            [restaurant.distance, 'Distance', 'location-outline'],
            [restaurant.deliveryFee === 0 ? 'Free' : '₹' + restaurant.deliveryFee, 'Delivery fee', 'bicycle-outline'],
          ].map(([v, l, icon]) => (
            <View key={l} style={styles.infoItem}>
              <Ionicons name={icon} size={14} color={COLORS.accent} style={{ marginBottom: 2 }} />
              <Text style={styles.infoVal}>{v}</Text>
              <Text style={styles.infoLabel}>{l}</Text>
            </View>
          ))}
        </View>

        {/* ── Section tabs ── */}
        <View>
          <FlatList
            data={MENU_SECTIONS}
            keyExtractor={s => s.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabs}
            renderItem={({ item }) => {
              const active = activeSection === item.id;
              return (
                <TouchableOpacity
                  style={[styles.tab, active && styles.tabActive]}
                  onPress={() => setActiveSection(item.id)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.tabText, active && styles.tabTextActive]}>
                    {item.title.split(' ').slice(1).join(' ')}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>

        {/* ── Menu sections ── */}
        {MENU_SECTIONS.map((section) => (
          <View key={section.id} style={styles.menuSection}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map((item, idx) => {
              const qty = getQty(item.id);
              return (
                <View key={item.id}>
                  <View style={styles.menuItem}>
                    <View style={styles.menuLeft}>
                      <View style={styles.menuTop}>
                        <VegDot veg={item.veg} />
                        {item.popular && (
                          <TagPill label="BESTSELLER" color={COLORS.accent} />
                        )}
                      </View>
                      <Text style={styles.menuName}>{item.name}</Text>
                      <Text style={styles.menuDesc} numberOfLines={2}>{item.desc}</Text>
                      <View style={styles.menuPriceRow}>
                        <Text style={styles.menuPrice}>₹{item.price}</Text>
                        <View style={styles.menuRating}>
                          <Ionicons name="star" size={10} color={COLORS.accent} />
                          <Text style={styles.menuRatingText}>{item.rating}</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.menuRight}>
                      <View style={styles.menuImgWrap}>
                        <Image source={{ uri: item.image }} style={styles.menuImg} resizeMode="cover" />
                      </View>
                      <ItemStepper
                        qty={qty}
                        onAdd={() => addItem(item, restaurant)}
                        onRemove={() => removeItem(item.id)}
                      />
                    </View>
                  </View>
                  {idx < section.items.length - 1 && <Divider style={{ marginHorizontal: 16 }} />}
                </View>
              );
            })}
          </View>
        ))}
      </ScrollView>

      {/* ── Cart sticky footer ── */}
      {totalItems > 0 && (
        <View style={[styles.cartBar, { paddingBottom: insets.bottom + 8 }]}>
          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() => navigation.navigate('Cart')}
            activeOpacity={0.88}
          >
            <View style={styles.cartBtnLeft}>
              <View style={styles.cartCount}>
                <Text style={styles.cartCountText}>{totalItems}</Text>
              </View>
              <Text style={styles.cartBtnLabel}>View Cart</Text>
            </View>
            <Text style={styles.cartBtnPrice}>₹{totalPrice}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  hero: { height: 260, position: 'relative', backgroundColor: COLORS.surface2 },
  heroImg: { width: '100%', height: '100%', position: 'absolute' },
  heroTop: {
    position: 'absolute', top: 0, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'space-between',
    paddingHorizontal: 14, zIndex: 10,
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 11,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center', justifyContent: 'center',
  },
  cartFab: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: COLORS.accent, borderRadius: 11,
    paddingHorizontal: 13, height: 38,
  },
  cartFabText: { color: COLORS.white, fontSize: 13, fontWeight: '700' },
  heroBottom: { position: 'absolute', bottom: 16, left: 16, right: 16 },
  offerBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accent + '22',
    borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3,
    marginBottom: 6, borderWidth: 1, borderColor: COLORS.accent + '40',
  },
  offerText: { color: COLORS.accent, fontSize: 11, fontWeight: '600' },
  restName: { color: '#fff', fontSize: 24, fontWeight: '800', letterSpacing: -0.4, marginBottom: 3 },
  restCuisine: { color: 'rgba(255,255,255,0.65)', fontSize: 13 },
  infoStrip: {
    flexDirection: 'row', justifyContent: 'space-around',
    backgroundColor: COLORS.surface, borderBottomWidth: 1,
    borderBottomColor: COLORS.border, paddingVertical: 12,
  },
  infoItem: { alignItems: 'center' },
  infoVal: { color: COLORS.accent, fontSize: 13, fontWeight: '800', marginBottom: 1 },
  infoLabel: { color: COLORS.text3, fontSize: 9, letterSpacing: 0.2 },
  tabs: {
    paddingHorizontal: 16, paddingVertical: 10, gap: 8,
    backgroundColor: COLORS.bg,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  tab: {
    paddingHorizontal: 14, paddingVertical: 7,
    borderRadius: 20, borderWidth: 1, borderColor: COLORS.border,
  },
  tabActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  tabText: { color: COLORS.text2, fontSize: 12, fontWeight: '600' },
  tabTextActive: { color: COLORS.white },
  menuSection: {
    backgroundColor: COLORS.surface,
    marginHorizontal: 16, marginTop: 14,
    borderRadius: 16, overflow: 'hidden',
    borderWidth: 1, borderColor: COLORS.border,
  },
  sectionTitle: {
    color: COLORS.text, fontSize: 15, fontWeight: '800',
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  menuItem: {
    flexDirection: 'row', padding: 14, gap: 12,
    alignItems: 'flex-start',
  },
  menuLeft: { flex: 1, minWidth: 0 },
  menuTop: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 5 },
  menuName: { color: COLORS.text, fontSize: 14, fontWeight: '700', marginBottom: 3 },
  menuDesc: { color: COLORS.text2, fontSize: 12, lineHeight: 18, marginBottom: 8 },
  menuPriceRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  menuPrice: { color: COLORS.text, fontSize: 15, fontWeight: '800' },
  menuRating: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  menuRatingText: { color: COLORS.text3, fontSize: 11 },
  menuRight: { alignItems: 'center', gap: 7, flexShrink: 0 },
  menuImgWrap: {
    width: 84, height: 84, borderRadius: 12,
    overflow: 'hidden', backgroundColor: COLORS.surface2,
  },
  menuImg: { width: '100%', height: '100%' },
  cartBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: COLORS.surface, borderTopWidth: 1,
    borderTopColor: COLORS.border, paddingHorizontal: 16, paddingTop: 10,
  },
  cartBtn: {
    backgroundColor: COLORS.accent, borderRadius: 14, height: 52,
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingHorizontal: 16,
  },
  cartBtnLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cartCount: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 7, paddingHorizontal: 8, paddingVertical: 3,
  },
  cartCountText: { color: COLORS.white, fontSize: 13, fontWeight: '700' },
  cartBtnLabel: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  cartBtnPrice: { color: COLORS.white, fontSize: 15, fontWeight: '800' },
});
