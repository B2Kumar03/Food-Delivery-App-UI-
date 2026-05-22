import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SHADOW } from '../data/theme';

/* ── VegNonVeg dot indicator ── */
export function VegDot({ veg, size = 14 }) {
  const color = veg ? COLORS.success : COLORS.error;
  return (
    <View style={[styles.vegBox, { width: size, height: size, borderColor: color }]}>
      <View style={[styles.vegInner, { width: size * 0.46, height: size * 0.46, backgroundColor: color }]} />
    </View>
  );
}

/* ── Star rating ── */
export function StarRow({ rating, reviews, size = 12 }) {
  return (
    <View style={styles.starRow}>
      <Ionicons name="star" size={size} color={COLORS.accent} />
      <Text style={[styles.starText, { fontSize: size }]}>{rating}</Text>
      {reviews != null && (
        <Text style={[styles.reviewText, { fontSize: size - 1 }]}>({reviews.toLocaleString()})</Text>
      )}
    </View>
  );
}

/* ── Primary Button ── */
export function PrimaryButton({ title, onPress, disabled, loading, style, textStyle }) {
  return (
    <TouchableOpacity
      style={[styles.primaryBtn, disabled && styles.primaryBtnDisabled, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.85}
    >
      {loading
        ? <ActivityIndicator color={COLORS.white} size="small" />
        : <Text style={[styles.primaryBtnText, textStyle]}>{title}</Text>
      }
    </TouchableOpacity>
  );
}

/* ── Ghost Button ── */
export function GhostButton({ title, onPress, style, textStyle }) {
  return (
    <TouchableOpacity
      style={[styles.ghostBtn, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.ghostBtnText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
}

/* ── Item stepper (ADD / qty control) ── */
export function ItemStepper({ qty, onAdd, onRemove, size = 'md' }) {
  const small = size === 'sm';
  if (qty === 0) {
    return (
      <TouchableOpacity
        onPress={onAdd}
        style={[styles.addBtn, small && styles.addBtnSm]}
        activeOpacity={0.8}
      >
        <Text style={[styles.addBtnText, small && styles.addBtnTextSm]}>ADD</Text>
      </TouchableOpacity>
    );
  }
  return (
    <View style={[styles.stepper, small && styles.stepperSm]}>
      <TouchableOpacity onPress={onRemove} style={styles.stepBtn} activeOpacity={0.7}>
        <Text style={styles.stepBtnText}>−</Text>
      </TouchableOpacity>
      <Text style={styles.stepQty}>{qty}</Text>
      <TouchableOpacity onPress={onAdd} style={styles.stepBtn} activeOpacity={0.7}>
        <Text style={styles.stepBtnText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ── Tag pill ── */
export function TagPill({ label, color = COLORS.accent, bg }) {
  const bgColor = bg || color + '20';
  return (
    <View style={[styles.tagPill, { backgroundColor: bgColor, borderColor: color + '35' }]}>
      <Text style={[styles.tagText, { color }]}>{label}</Text>
    </View>
  );
}

/* ── Section header ── */
export function SectionHeader({ title, action, onAction }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && (
        <TouchableOpacity onPress={onAction} activeOpacity={0.7}>
          <Text style={styles.sectionAction}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

/* ── Empty state ── */
export function EmptyState({ emoji, title, subtitle, action, onAction }) {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyEmoji}>{emoji}</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      {subtitle && <Text style={styles.emptySubtitle}>{subtitle}</Text>}
      {action && (
        <PrimaryButton title={action} onPress={onAction} style={styles.emptyBtn} />
      )}
    </View>
  );
}

/* ── Card wrapper ── */
export function Card({ children, style }) {
  return (
    <View style={[styles.card, style]}>{children}</View>
  );
}

/* ── Back button ── */
export function BackButton({ onPress, style }) {
  return (
    <TouchableOpacity style={[styles.backBtn, style]} onPress={onPress} activeOpacity={0.8}>
      <Ionicons name="chevron-back" size={20} color={COLORS.text} />
    </TouchableOpacity>
  );
}

/* ── Divider ── */
export function Divider({ style }) {
  return <View style={[styles.divider, style]} />;
}

const styles = StyleSheet.create({
  vegBox: {
    borderWidth: 1.5,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vegInner: {
    borderRadius: 99,
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  starText: {
    color: COLORS.text,
    fontWeight: '700',
  },
  reviewText: {
    color: COLORS.text3,
    fontWeight: '400',
  },
  primaryBtn: {
    height: 54,
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW.sm,
  },
  primaryBtnDisabled: {
    opacity: 0.5,
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  ghostBtn: {
    height: 50,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostBtnText: {
    color: COLORS.text2,
    fontSize: 15,
    fontWeight: '600',
  },
  addBtn: {
    width: 88,
    height: 32,
    backgroundColor: COLORS.accent + '18',
    borderWidth: 1,
    borderColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnSm: {
    width: 72,
    height: 28,
  },
  addBtnText: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  addBtnTextSm: {
    fontSize: 11,
  },
  stepper: {
    width: 88,
    height: 32,
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  stepperSm: {
    width: 72,
    height: 28,
    paddingHorizontal: 6,
  },
  stepBtn: {
    padding: 2,
  },
  stepBtnText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '300',
    lineHeight: 22,
  },
  stepQty: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  tagPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  sectionAction: {
    color: COLORS.accent,
    fontSize: 13,
    fontWeight: '700',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyEmoji: {
    fontSize: 56,
    marginBottom: 16,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    color: COLORS.text2,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  emptyBtn: {
    paddingHorizontal: 32,
    width: 'auto',
    height: 46,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
});
