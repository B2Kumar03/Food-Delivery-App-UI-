import React from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Image, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, RADIUS } from '../../data/theme';
import { SAMPLE_ORDERS } from '../../data/appData';
import { useCart } from '../../context/CartContext';
import { EmptyState, Divider } from '../../components/UI';

const STATUS_COLOR = {
  Delivered: COLORS.success,
  Cancelled: COLORS.error,
  Preparing: COLORS.accent,
  'Out for Delivery': COLORS.info,
  Confirmed: COLORS.warning,
  'Order Placed': COLORS.text2,
};

function OrderCard({ order, onTrack, onReorder }) {
  const statusColor = STATUS_COLOR[order.status] || COLORS.accent;
  const isActive = !['Delivered', 'Cancelled'].includes(order.status);

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderLeft}>
          <Text style={styles.restName}>{order.restaurantName}</Text>
          <Text style={styles.orderId}>{order.id} · {order.date}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '18', borderColor: statusColor + '35' }]}>
          <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
          <Text style={[styles.statusText, { color: statusColor }]}>{order.status}</Text>
        </View>
      </View>

      <Divider style={{ marginVertical: 10 }} />

      {/* Items */}
      <Text style={styles.itemsText} numberOfLines={2}>
        {order.items.map(i => `${i.qty}× ${i.name}`).join('  ·  ')}
      </Text>

      {/* Active order progress mini */}
      {isActive && (
        <View style={styles.miniProgress}>
          {[1, 2, 3, 4, 5].map(s => (
            <View key={s} style={styles.miniStep}>
              <View style={[styles.miniDot, s <= order.step && styles.miniDotActive]} />
              {s < 5 && <View style={[styles.miniLine, s < order.step && styles.miniLineActive]} />}
            </View>
          ))}
        </View>
      )}

      {/* Footer */}
      <View style={styles.cardFooter}>
        <View>
          <Text style={styles.totalLabel}>Total paid</Text>
          <Text style={styles.totalVal}>₹{order.total}</Text>
        </View>
        <View style={styles.actions}>
          {isActive ? (
            <TouchableOpacity style={styles.trackBtn} onPress={onTrack} activeOpacity={0.85}>
              <Ionicons name="navigate-outline" size={14} color={COLORS.white} />
              <Text style={styles.trackBtnText}>Track Order</Text>
            </TouchableOpacity>
          ) : (
            <>
              {order.status !== 'Cancelled' && (
                <TouchableOpacity style={styles.reorderBtn} onPress={onReorder} activeOpacity={0.85}>
                  <Ionicons name="refresh-outline" size={14} color={COLORS.accent} />
                  <Text style={styles.reorderBtnText}>Reorder</Text>
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
      </View>
    </View>
  );
}

export default function OrdersScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { orders } = useCart();

  // Merge live orders (from context) + sample history
  const allOrders = [
    ...orders,
    ...SAMPLE_ORDERS,
  ];

  const handleTrack = (order) => {
    navigation.navigate('OrderTracking', { order });
  };

  const handleReorder = (order) => {
    navigation.navigate('Home', { screen: 'HomeMain' });
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Orders</Text>
        <TouchableOpacity style={styles.filterBtn} activeOpacity={0.7}>
          <Ionicons name="filter-outline" size={18} color={COLORS.text2} />
        </TouchableOpacity>
      </View>

      {allOrders.length === 0 ? (
        <EmptyState
          emoji="📦"
          title="No orders yet"
          subtitle="Order from your favourite restaurants and track them here."
          action="Browse Restaurants"
          onAction={() => navigation.navigate('Home')}
        />
      ) : (
        <FlatList
          data={allOrders}
          keyExtractor={(item, i) => item.id + i}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          renderItem={({ item }) => (
            <OrderCard
              order={item}
              onTrack={() => handleTrack(item)}
              onReorder={() => handleReorder(item)}
            />
          )}
          ListFooterComponent={<View style={{ height: 24 }} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 14, paddingBottom: 14,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  title: { color: COLORS.text, fontSize: 26, fontWeight: '800', letterSpacing: -0.5 },
  filterBtn: {
    width: 38, height: 38, backgroundColor: COLORS.surface,
    borderRadius: 11, borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', justifyContent: 'center',
  },
  list: { padding: 16 },
  card: {
    backgroundColor: COLORS.surface, borderRadius: 18,
    borderWidth: 1, borderColor: COLORS.border, padding: 14,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  cardHeaderLeft: { flex: 1, marginRight: 10 },
  restName: { color: COLORS.text, fontSize: 15, fontWeight: '700', marginBottom: 3 },
  orderId: { color: COLORS.text3, fontSize: 11 },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 9, paddingVertical: 4, borderRadius: 20, borderWidth: 1,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 10, fontWeight: '700' },
  itemsText: { color: COLORS.text2, fontSize: 12, lineHeight: 18, marginBottom: 10 },
  miniProgress: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.surface2, borderRadius: 8,
    padding: 10, marginBottom: 12,
  },
  miniStep: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  miniDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.border },
  miniDotActive: { backgroundColor: COLORS.accent },
  miniLine: { flex: 1, height: 2, backgroundColor: COLORS.border },
  miniLineActive: { backgroundColor: COLORS.accent },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  totalLabel: { color: COLORS.text3, fontSize: 11, marginBottom: 2 },
  totalVal: { color: COLORS.text, fontSize: 16, fontWeight: '800' },
  actions: { flexDirection: 'row', gap: 8 },
  trackBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: COLORS.accent, borderRadius: RADIUS.md,
    paddingHorizontal: 14, paddingVertical: 9,
  },
  trackBtnText: { color: COLORS.white, fontSize: 13, fontWeight: '700' },
  reorderBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: COLORS.accent + '14', borderRadius: RADIUS.md,
    borderWidth: 1, borderColor: COLORS.accent + '35',
    paddingHorizontal: 14, paddingVertical: 9,
  },
  reorderBtnText: { color: COLORS.accent, fontSize: 13, fontWeight: '700' },
});
