import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, StatusBar, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, RADIUS } from '../../data/theme';
import { useCart } from '../../context/CartContext';
import { VegDot, Divider, Card } from '../../components/UI';

export default function CartScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { items, restaurant, addItem, removeItem, totalPrice, placeOrder } = useCart();
  const [address, setAddress] = useState('14 Hill Road, Bandra West, Mumbai');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [placing, setPlacing] = useState(false);

  const cartItems = Object.values(items);
  const delivery = restaurant?.deliveryFee ?? 29;
  const discount = Math.round(totalPrice * 0.1);
  const total = totalPrice + delivery - discount;

  const handlePlaceOrder = async () => {
    if (!address.trim()) {
      Alert.alert('Address required', 'Please enter your delivery address.');
      return;
    }
    setPlacing(true);
    await new Promise(r => setTimeout(r, 1000));
    const order = placeOrder(address, paymentMethod);
    setPlacing(false);
    navigation.replace('OrderTracking', { order });
  };

  if (cartItems.length === 0) {
    return (
      <View style={[styles.root, styles.empty]}>
        <Text style={styles.emptyEmoji}>🛒</Text>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySub}>Add items from a restaurant to get started</Text>
        <TouchableOpacity
          style={styles.browseBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.85}
        >
          <Text style={styles.browseBtnText}>Browse Restaurants</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.8}>
          <Ionicons name="chevron-back" size={20} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Cart</Text>
        <Text style={styles.headerSub}>{restaurant?.name}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Delivery address */}
        <Card style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIcon}>
              <Ionicons name="location" size={18} color={COLORS.accent} />
            </View>
            <Text style={styles.cardTitle}>Delivery Address</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.changeText}>Change</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            style={styles.addressInput}
            value={address}
            onChangeText={setAddress}
            placeholder="Enter your address"
            placeholderTextColor={COLORS.text3}
            multiline
          />
        </Card>

        {/* Cart items */}
        <Card style={styles.card}>
          <Text style={styles.cardTitle2}>Order Summary</Text>
          {cartItems.map(({ item, qty }, idx) => (
            <View key={item.id}>
              <View style={styles.cartItem}>
                <VegDot veg={item.veg} />
                <Text style={styles.cartItemName} numberOfLines={1}>{item.name}</Text>
                <View style={styles.cartItemStepper}>
                  <TouchableOpacity
                    style={styles.stepBtn}
                    onPress={() => removeItem(item.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.stepBtnText}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.stepQty}>{qty}</Text>
                  <TouchableOpacity
                    style={styles.stepBtn}
                    onPress={() => addItem(item, restaurant)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.stepBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.cartItemPrice}>₹{item.price * qty}</Text>
              </View>
              {idx < cartItems.length - 1 && <Divider />}
            </View>
          ))}
        </Card>

        {/* Coupon */}
        <Card style={styles.card}>
          <View style={styles.couponRow}>
            <Ionicons name="pricetag-outline" size={18} color={COLORS.accent} />
            <TextInput
              style={styles.couponInput}
              placeholder="Enter promo code"
              placeholderTextColor={COLORS.text3}
            />
            <TouchableOpacity style={styles.applyBtn} activeOpacity={0.8}>
              <Text style={styles.applyText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Payment method */}
        <Card style={styles.card}>
          <Text style={styles.cardTitle2}>Payment Method</Text>
          <View style={styles.paymentRow}>
            {['UPI', 'Card', 'COD'].map(m => (
              <TouchableOpacity
                key={m}
                style={[styles.payBtn, paymentMethod === m && styles.payBtnActive]}
                onPress={() => setPaymentMethod(m)}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={m === 'UPI' ? 'phone-portrait-outline' : m === 'Card' ? 'card-outline' : 'cash-outline'}
                  size={16}
                  color={paymentMethod === m ? COLORS.accent : COLORS.text3}
                />
                <Text style={[styles.payBtnText, paymentMethod === m && styles.payBtnTextActive]}>{m}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Bill */}
        <Card style={[styles.card, { marginBottom: 24 }]}>
          <Text style={styles.cardTitle2}>Bill Details</Text>
          {[
            ['Item Total', `₹${totalPrice}`, COLORS.text2],
            ['Delivery Fee', delivery === 0 ? 'FREE' : `₹${delivery}`, delivery === 0 ? COLORS.success : COLORS.text2],
            ['Discount (10%)', `-₹${discount}`, COLORS.success],
          ].map(([l, v, c]) => (
            <View key={l} style={styles.billRow}>
              <Text style={styles.billLabel}>{l}</Text>
              <Text style={[styles.billVal, { color: c }]}>{v}</Text>
            </View>
          ))}
          <Divider style={{ marginVertical: 10 }} />
          <View style={styles.billRow}>
            <Text style={styles.billTotal}>Total</Text>
            <Text style={styles.billTotalVal}>₹{total}</Text>
          </View>
          <View style={styles.savingBadge}>
            <Ionicons name="checkmark-circle" size={14} color={COLORS.success} />
            <Text style={styles.savingText}>You save ₹{discount} on this order!</Text>
          </View>
        </Card>
      </ScrollView>

      {/* Place order */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 10 }]}>
        <TouchableOpacity
          style={[styles.placeBtn, placing && styles.placeBtnDisabled]}
          onPress={handlePlaceOrder}
          disabled={placing}
          activeOpacity={0.88}
        >
          <Text style={styles.placeBtnLeft}>Place Order</Text>
          <Text style={styles.placeBtnRight}>₹{total} →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  empty: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  emptyEmoji: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { color: COLORS.text, fontSize: 22, fontWeight: '800', marginBottom: 8 },
  emptySub: { color: COLORS.text2, fontSize: 14, textAlign: 'center', marginBottom: 28 },
  browseBtn: {
    backgroundColor: COLORS.accent, borderRadius: RADIUS.lg,
    paddingHorizontal: 28, height: 50, alignItems: 'center', justifyContent: 'center',
  },
  browseBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 11,
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { color: COLORS.text, fontSize: 18, fontWeight: '800', flex: 1 },
  headerSub: { color: COLORS.text3, fontSize: 12 },
  scroll: { padding: 16, gap: 12 },
  card: { padding: 14 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  cardIcon: {
    width: 34, height: 34, backgroundColor: COLORS.accent + '18',
    borderRadius: 10, alignItems: 'center', justifyContent: 'center',
  },
  cardTitle: { color: COLORS.text, fontSize: 14, fontWeight: '700', flex: 1 },
  cardTitle2: { color: COLORS.text, fontSize: 14, fontWeight: '800', marginBottom: 12 },
  changeText: { color: COLORS.accent, fontSize: 13, fontWeight: '700' },
  addressInput: {
    color: COLORS.text, fontSize: 13, backgroundColor: COLORS.surface2,
    borderRadius: RADIUS.md, padding: 12, borderWidth: 1, borderColor: COLORS.border,
    lineHeight: 20,
  },
  cartItem: {
    flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 11,
  },
  cartItemName: { color: COLORS.text, fontSize: 13, fontWeight: '500', flex: 1 },
  cartItemStepper: {
    flexDirection: 'row', alignItems: 'center', gap: 2,
    backgroundColor: COLORS.accent, borderRadius: 8, paddingHorizontal: 6,
    height: 28,
  },
  stepBtn: { padding: 4 },
  stepBtnText: { color: COLORS.white, fontSize: 18, fontWeight: '300', lineHeight: 20 },
  stepQty: { color: COLORS.white, fontSize: 13, fontWeight: '700', minWidth: 18, textAlign: 'center' },
  cartItemPrice: { color: COLORS.text, fontSize: 13, fontWeight: '700', minWidth: 46, textAlign: 'right' },
  couponRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  couponInput: { flex: 1, color: COLORS.text, fontSize: 14, height: 40 },
  applyBtn: {
    backgroundColor: COLORS.accent + '18', borderRadius: RADIUS.sm,
    borderWidth: 1, borderColor: COLORS.accent, paddingHorizontal: 14, paddingVertical: 7,
  },
  applyText: { color: COLORS.accent, fontSize: 13, fontWeight: '700' },
  paymentRow: { flexDirection: 'row', gap: 10 },
  payBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: COLORS.surface2, borderRadius: RADIUS.md,
    borderWidth: 1, borderColor: COLORS.border, height: 44,
  },
  payBtnActive: { backgroundColor: COLORS.accent + '18', borderColor: COLORS.accent },
  payBtnText: { color: COLORS.text3, fontSize: 13, fontWeight: '600' },
  payBtnTextActive: { color: COLORS.accent },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  billLabel: { color: COLORS.text2, fontSize: 13 },
  billVal: { fontSize: 13, fontWeight: '500' },
  billTotal: { color: COLORS.text, fontSize: 15, fontWeight: '800' },
  billTotalVal: { color: COLORS.accent, fontSize: 15, fontWeight: '800' },
  savingBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: COLORS.success + '12', borderRadius: RADIUS.sm,
    paddingHorizontal: 10, paddingVertical: 7,
    borderWidth: 1, borderColor: COLORS.success + '28', marginTop: 4,
  },
  savingText: { color: COLORS.success, fontSize: 12, fontWeight: '600' },
  footer: {
    backgroundColor: COLORS.surface, borderTopWidth: 1,
    borderTopColor: COLORS.border, paddingHorizontal: 16, paddingTop: 10,
  },
  placeBtn: {
    backgroundColor: COLORS.accent, borderRadius: 14, height: 52,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  placeBtnDisabled: { opacity: 0.6 },
  placeBtnLeft: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  placeBtnRight: { color: COLORS.white, fontSize: 15, fontWeight: '800' },
});
