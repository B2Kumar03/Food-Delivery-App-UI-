import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Image, Animated, StatusBar, Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, RADIUS } from '../../data/theme';
import { ORDER_TRACKING_STEPS } from '../../data/appData';
import { useCart } from '../../context/CartContext';
import { Divider } from '../../components/UI';

const STEP_LABELS = ['', 'Order Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
const STEP_DESCS = [
  '',
  'We received your order',
  'Restaurant confirmed your order',
  'Chef is preparing your food 🍳',
  'Your rider is on the way! 🚴',
  'Enjoy your meal! 🎉',
];
const STEP_ICONS = [
  '',
  'receipt-outline',
  'checkmark-circle-outline',
  'restaurant-outline',
  'bicycle-outline',
  'home-outline',
];

export default function OrderTrackingScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { updateOrderStep } = useCart();
  const { order: initialOrder } = route.params;
  const [currentStep, setCurrentStep] = useState(initialOrder.step || 1);
  const [isDelivered, setIsDelivered] = useState(initialOrder.step === 5);
  const [timeLeft, setTimeLeft] = useState(null);
  const progressAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const timerRef = useRef(null);

  // Simulate order progression
  useEffect(() => {
    if (initialOrder.step === 5 || initialOrder.status === 'Cancelled') return;

    // Start from step 1 and auto-advance
    let step = 1;
    setCurrentStep(step);

    const advance = () => {
      step++;
      if (step <= 5) {
        setCurrentStep(step);
        updateOrderStep(initialOrder.id, step);
        if (step === 5) {
          setIsDelivered(true);
          clearTimeout(timerRef.current);
        } else {
          const delay = [0, 3000, 5000, 8000, 6000][step] ?? 5000;
          timerRef.current = setTimeout(advance, delay);
        }
      }
    };
    timerRef.current = setTimeout(advance, 2500);

    return () => clearTimeout(timerRef.current);
  }, []);

  // Animate progress bar
  useEffect(() => {
    const target = ((currentStep - 1) / 4) * 100;
    Animated.spring(progressAnim, {
      toValue: target,
      useNativeDriver: false,
      damping: 12,
    }).start();
  }, [currentStep]);

  // Pulse animation for active step
  useEffect(() => {
    if (isDelivered) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.15, duration: 700, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [isDelivered]);

  const order = { ...initialOrder, step: currentStep };
  const isCancelled = initialOrder.status === 'Cancelled';

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('MainTabs')} activeOpacity={0.8}>
          <Ionicons name="chevron-back" size={20} color={COLORS.text} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle}>Track Order</Text>
          <Text style={styles.headerSub}>{order.id}</Text>
        </View>
        <View style={[styles.statusPill, { backgroundColor: isCancelled ? COLORS.error + '18' : COLORS.accent + '18', borderColor: isCancelled ? COLORS.error + '35' : COLORS.accent + '35' }]}>
          <Text style={[styles.statusText, { color: isCancelled ? COLORS.error : COLORS.accent }]}>
            {isCancelled ? 'Cancelled' : STEP_LABELS[currentStep]}
          </Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ── Hero status card ── */}
        {!isCancelled ? (
          <View style={styles.heroCard}>
            <LinearGradient
              colors={[COLORS.accent + '22', COLORS.accent + '06']}
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            />
            <Animated.View style={[styles.heroIconWrap, { transform: [{ scale: isDelivered ? 1 : pulseAnim }] }]}>
              <LinearGradient colors={[COLORS.accent, COLORS.accentDark]} style={styles.heroIcon}>
                <Ionicons name={STEP_ICONS[currentStep]} size={36} color={COLORS.white} />
              </LinearGradient>
            </Animated.View>
            <Text style={styles.heroStatus}>{STEP_LABELS[currentStep]}</Text>
            <Text style={styles.heroDesc}>{STEP_DESCS[currentStep]}</Text>
            {!isDelivered && (
              <View style={styles.etaRow}>
                <Ionicons name="time-outline" size={14} color={COLORS.accent} />
                <Text style={styles.etaText}>
                  Est. {order.estimatedTime} min • {order.restaurantName}
                </Text>
              </View>
            )}
          </View>
        ) : (
          <View style={[styles.heroCard, { borderColor: COLORS.error + '30' }]}>
            <View style={[styles.heroIcon, { backgroundColor: COLORS.error, alignSelf: 'center', marginBottom: 12 }]}>
              <Ionicons name="close-circle-outline" size={36} color={COLORS.white} />
            </View>
            <Text style={[styles.heroStatus, { color: COLORS.error }]}>Order Cancelled</Text>
            <Text style={styles.heroDesc}>This order was cancelled. Refund will be processed within 3–5 business days.</Text>
          </View>
        )}

        {/* ── Progress stepper ── */}
        {!isCancelled && (
          <View style={styles.stepperCard}>
            <Text style={styles.stepperTitle}>Order Progress</Text>
            {ORDER_TRACKING_STEPS.map((step, idx) => {
              const done = currentStep > step.id;
              const active = currentStep === step.id;
              const future = currentStep < step.id;
              return (
                <View key={step.id} style={styles.stepRow}>
                  {/* Line */}
                  <View style={styles.stepLineCol}>
                    <Animated.View
                      style={[
                        styles.stepDot,
                        done && styles.stepDotDone,
                        active && styles.stepDotActive,
                        future && styles.stepDotFuture,
                      ]}
                    >
                      {done ? (
                        <Ionicons name="checkmark" size={12} color={COLORS.white} />
                      ) : active ? (
                        <Animated.View style={[styles.stepDotInner, { transform: [{ scale: pulseAnim }] }]} />
                      ) : null}
                    </Animated.View>
                    {idx < ORDER_TRACKING_STEPS.length - 1 && (
                      <View style={[styles.stepConnector, done && styles.stepConnectorDone]} />
                    )}
                  </View>
                  {/* Content */}
                  <View style={styles.stepContent}>
                    <Text style={[styles.stepLabel, active && styles.stepLabelActive, future && styles.stepLabelFuture]}>
                      {step.label}
                    </Text>
                    <Text style={[styles.stepDesc, future && styles.stepDescFuture]}>{step.desc}</Text>
                    {active && (
                      <View style={styles.activeBadge}>
                        <Text style={styles.activeBadgeText}>In progress…</Text>
                      </View>
                    )}
                    {done && (
                      <Text style={styles.doneTime}>✓ Completed</Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* ── Rider card ── */}
        {order.riderName && !isCancelled && (
          <View style={styles.riderCard}>
            <Text style={styles.riderCardTitle}>Your Delivery Partner</Text>
            <View style={styles.riderRow}>
              <Image source={{ uri: order.riderImage }} style={styles.riderAvatar} />
              <View style={styles.riderInfo}>
                <Text style={styles.riderName}>{order.riderName}</Text>
                <View style={styles.riderRating}>
                  <Ionicons name="star" size={11} color={COLORS.accent} />
                  <Text style={styles.riderRatingText}>4.9 · 1.2k deliveries</Text>
                </View>
              </View>
              <View style={styles.riderActions}>
                <TouchableOpacity
                  style={styles.riderActionBtn}
                  onPress={() => Linking.openURL(`tel:${order.riderPhone}`)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="call-outline" size={18} color={COLORS.accent} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.riderActionBtn} activeOpacity={0.8}>
                  <Ionicons name="chatbubble-outline" size={18} color={COLORS.accent} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {/* ── Order items ── */}
        <View style={styles.itemsCard}>
          <Text style={styles.itemsTitle}>Order from {order.restaurantName}</Text>
          {order.items.map((item, i) => (
            <View key={i}>
              <View style={styles.orderItem}>
                <View style={styles.orderItemQty}>
                  <Text style={styles.orderItemQtyText}>{item.qty}×</Text>
                </View>
                <Text style={styles.orderItemName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.orderItemPrice}>₹{item.price * item.qty}</Text>
              </View>
              {i < order.items.length - 1 && <Divider />}
            </View>
          ))}
          <Divider style={{ marginTop: 4 }} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Paid</Text>
            <Text style={styles.totalVal}>₹{order.total}</Text>
          </View>
        </View>

        {/* ── Delivery address ── */}
        <View style={styles.addressCard}>
          <View style={styles.addressIcon}>
            <Ionicons name="location" size={18} color={COLORS.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.addressLabel}>Delivering to</Text>
            <Text style={styles.addressText}>{order.address}</Text>
          </View>
        </View>

        {/* ── Actions ── */}
        {isDelivered && (
          <View style={styles.actionsCard}>
            <Text style={styles.deliveredTitle}>🎉 Delivered! Enjoy your meal</Text>
            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={styles.actionBtnPrimary}
                onPress={() => navigation.navigate('MainTabs', { screen: 'Orders' })}
                activeOpacity={0.85}
              >
                <Ionicons name="receipt-outline" size={16} color={COLORS.white} />
                <Text style={styles.actionBtnPrimaryText}>View Receipt</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionBtnGhost}
                onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}
                activeOpacity={0.85}
              >
                <Ionicons name="restaurant-outline" size={16} color={COLORS.accent} />
                <Text style={styles.actionBtnGhostText}>Order Again</Text>
              </TouchableOpacity>
            </View>
            {/* Rating */}
            <View style={styles.rateSection}>
              <Text style={styles.rateTitle}>Rate your experience</Text>
              <View style={styles.stars}>
                {[1, 2, 3, 4, 5].map(s => (
                  <TouchableOpacity key={s} activeOpacity={0.7}>
                    <Ionicons name="star" size={28} color={COLORS.accent} />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        )}

        {isCancelled && (
          <TouchableOpacity
            style={styles.reorderBtn}
            onPress={() => navigation.navigate('MainTabs')}
            activeOpacity={0.85}
          >
            <Text style={styles.reorderBtnText}>Browse Restaurants</Text>
          </TouchableOpacity>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 11,
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { color: COLORS.text, fontSize: 17, fontWeight: '800' },
  headerSub: { color: COLORS.text3, fontSize: 12, marginTop: 1 },
  statusPill: {
    paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 20, borderWidth: 1,
  },
  statusText: { fontSize: 11, fontWeight: '700' },
  scroll: { padding: 16, gap: 12 },

  heroCard: {
    backgroundColor: COLORS.surface, borderRadius: 20,
    borderWidth: 1, borderColor: COLORS.accent + '30',
    padding: 20, alignItems: 'center', overflow: 'hidden',
  },
  heroIconWrap: { marginBottom: 16 },
  heroIcon: {
    width: 80, height: 80, borderRadius: 40,
    alignItems: 'center', justifyContent: 'center',
  },
  heroStatus: { color: COLORS.text, fontSize: 22, fontWeight: '800', marginBottom: 6, textAlign: 'center' },
  heroDesc: { color: COLORS.text2, fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 12 },
  etaRow: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: COLORS.accent + '12', borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 7,
    borderWidth: 1, borderColor: COLORS.accent + '25',
  },
  etaText: { color: COLORS.accent, fontSize: 12, fontWeight: '600' },

  stepperCard: {
    backgroundColor: COLORS.surface, borderRadius: 18,
    borderWidth: 1, borderColor: COLORS.border,
    padding: 16,
  },
  stepperTitle: { color: COLORS.text, fontSize: 15, fontWeight: '800', marginBottom: 16 },
  stepRow: { flexDirection: 'row', gap: 14, marginBottom: 4 },
  stepLineCol: { alignItems: 'center', width: 24 },
  stepDot: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: COLORS.surface2,
    borderWidth: 2, borderColor: COLORS.border,
    alignItems: 'center', justifyContent: 'center',
  },
  stepDotDone: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  stepDotActive: { backgroundColor: COLORS.accent + '22', borderColor: COLORS.accent, borderWidth: 2.5 },
  stepDotFuture: { backgroundColor: COLORS.surface2, borderColor: COLORS.border },
  stepDotInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.accent },
  stepConnector: { flex: 1, width: 2, backgroundColor: COLORS.border, marginVertical: 3, minHeight: 28 },
  stepConnectorDone: { backgroundColor: COLORS.accent },
  stepContent: { flex: 1, paddingBottom: 20 },
  stepLabel: { color: COLORS.text, fontSize: 14, fontWeight: '700', marginBottom: 2 },
  stepLabelActive: { color: COLORS.accent },
  stepLabelFuture: { color: COLORS.text3 },
  stepDesc: { color: COLORS.text2, fontSize: 12 },
  stepDescFuture: { color: COLORS.text3 },
  activeBadge: {
    alignSelf: 'flex-start', marginTop: 5,
    backgroundColor: COLORS.accent + '18', borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  activeBadgeText: { color: COLORS.accent, fontSize: 10, fontWeight: '700' },
  doneTime: { color: COLORS.success, fontSize: 11, marginTop: 3 },

  riderCard: {
    backgroundColor: COLORS.surface, borderRadius: 18,
    borderWidth: 1, borderColor: COLORS.border, padding: 14,
  },
  riderCardTitle: { color: COLORS.text, fontSize: 14, fontWeight: '700', marginBottom: 12 },
  riderRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  riderAvatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: COLORS.surface2 },
  riderInfo: { flex: 1 },
  riderName: { color: COLORS.text, fontSize: 15, fontWeight: '700', marginBottom: 3 },
  riderRating: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  riderRatingText: { color: COLORS.text3, fontSize: 12 },
  riderActions: { flexDirection: 'row', gap: 8 },
  riderActionBtn: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: COLORS.accent + '16', borderWidth: 1, borderColor: COLORS.accent + '30',
    alignItems: 'center', justifyContent: 'center',
  },

  itemsCard: {
    backgroundColor: COLORS.surface, borderRadius: 18,
    borderWidth: 1, borderColor: COLORS.border, padding: 14,
  },
  itemsTitle: { color: COLORS.text, fontSize: 14, fontWeight: '800', marginBottom: 12 },
  orderItem: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  orderItemQty: {
    width: 28, height: 28, borderRadius: 8,
    backgroundColor: COLORS.surface2, alignItems: 'center', justifyContent: 'center',
  },
  orderItemQtyText: { color: COLORS.accent, fontSize: 12, fontWeight: '800' },
  orderItemName: { flex: 1, color: COLORS.text, fontSize: 13, fontWeight: '500' },
  orderItemPrice: { color: COLORS.text, fontSize: 13, fontWeight: '700' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 10 },
  totalLabel: { color: COLORS.text, fontSize: 14, fontWeight: '800' },
  totalVal: { color: COLORS.accent, fontSize: 14, fontWeight: '800' },

  addressCard: {
    backgroundColor: COLORS.surface, borderRadius: 18,
    borderWidth: 1, borderColor: COLORS.border,
    padding: 14, flexDirection: 'row', gap: 12, alignItems: 'flex-start',
  },
  addressIcon: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: COLORS.accent + '18', alignItems: 'center', justifyContent: 'center',
  },
  addressLabel: { color: COLORS.text3, fontSize: 11, marginBottom: 4 },
  addressText: { color: COLORS.text, fontSize: 13, fontWeight: '500', lineHeight: 19 },

  actionsCard: {
    backgroundColor: COLORS.surface, borderRadius: 18,
    borderWidth: 1, borderColor: COLORS.accent + '30', padding: 16,
  },
  deliveredTitle: { color: COLORS.text, fontSize: 16, fontWeight: '800', textAlign: 'center', marginBottom: 16 },
  actionsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  actionBtnPrimary: {
    flex: 1, height: 46, backgroundColor: COLORS.accent, borderRadius: RADIUS.md,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7,
  },
  actionBtnPrimaryText: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
  actionBtnGhost: {
    flex: 1, height: 46, backgroundColor: COLORS.accent + '14',
    borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.accent + '35',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7,
  },
  actionBtnGhostText: { color: COLORS.accent, fontSize: 14, fontWeight: '700' },
  rateSection: { alignItems: 'center' },
  rateTitle: { color: COLORS.text2, fontSize: 13, marginBottom: 10 },
  stars: { flexDirection: 'row', gap: 8 },

  reorderBtn: {
    height: 52, backgroundColor: COLORS.accent, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  reorderBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
});
