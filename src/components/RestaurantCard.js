import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../data/theme';
import { TagPill, StarRow } from './UI';

export default function RestaurantCard({ restaurant, onPress, horizontal = false }) {
  if (horizontal) {
    return (
      <TouchableOpacity
        style={styles.hCard}
        onPress={onPress}
        activeOpacity={0.88}
      >
        <Image source={{ uri: restaurant.image }} style={styles.hImage} />
        <View style={styles.hBody}>
          <Text style={styles.hName} numberOfLines={1}>{restaurant.name}</Text>
          <Text style={styles.hCuisine} numberOfLines={1}>{restaurant.cuisine}</Text>
          <View style={styles.hRow}>
            <Ionicons name="time-outline" size={12} color={COLORS.text3} />
            <Text style={styles.hMeta}>{restaurant.time} min</Text>
            <Text style={styles.hDot}>·</Text>
            <StarRow rating={restaurant.rating} size={11} />
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: restaurant.image }} style={styles.image} />
        <View style={styles.imageOverlay} />

        {/* Tag badge */}
        <View style={styles.tagBadge}>
          <Text style={styles.tagBadgeText}>{restaurant.tag}</Text>
        </View>

        {/* Rating badge */}
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={11} color={COLORS.accent} />
          <Text style={styles.ratingText}>{restaurant.rating}</Text>
        </View>

        {/* Offer badge */}
        {restaurant.offer && (
          <View style={styles.offerBadge}>
            <Text style={styles.offerText}>{restaurant.offer}</Text>
          </View>
        )}
      </View>

      {/* Body */}
      <View style={styles.body}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>{restaurant.name}</Text>
          <Text style={styles.items}>{restaurant.items} items</Text>
        </View>
        <Text style={styles.cuisine} numberOfLines={1}>{restaurant.cuisine}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={13} color={COLORS.text3} />
            <Text style={styles.metaText}>{restaurant.time} min</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={13} color={COLORS.text3} />
            <Text style={styles.metaText}>{restaurant.distance}</Text>
          </View>
          {restaurant.deliveryFee === 0 ? (
            <View style={[styles.freeDelivery]}>
              <Ionicons name="bicycle-outline" size={12} color={COLORS.success} />
              <Text style={styles.freeText}>Free</Text>
            </View>
          ) : (
            <Text style={styles.metaPrice}>{restaurant.priceLabel}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
  },
  imageContainer: {
    height: 160,
    backgroundColor: COLORS.surface2,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    backgroundImage: undefined,
  },
  tagBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagBadgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  ratingBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  ratingText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  offerBadge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: 'rgba(241,112,22,0.9)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  offerText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '600',
  },
  body: {
    padding: 13,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  name: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },
  items: {
    color: COLORS.text3,
    fontSize: 11,
  },
  cuisine: {
    color: COLORS.text2,
    fontSize: 12,
    marginBottom: 9,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  metaText: {
    color: COLORS.text3,
    fontSize: 11,
  },
  metaPrice: {
    color: COLORS.text2,
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 'auto',
  },
  freeDelivery: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginLeft: 'auto',
  },
  freeText: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: '700',
  },
  // Horizontal card
  hCard: {
    width: 190,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 12,
  },
  hImage: {
    width: '100%',
    height: 110,
    resizeMode: 'cover',
  },
  hBody: {
    padding: 10,
  },
  hName: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  hCuisine: {
    color: COLORS.text2,
    fontSize: 11,
    marginBottom: 6,
  },
  hRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  hMeta: {
    color: COLORS.text3,
    fontSize: 11,
  },
  hDot: {
    color: COLORS.text3,
    fontSize: 11,
  },
});
