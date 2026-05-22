import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, RADIUS } from '../../data/theme';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Hero Image */}
      <View style={styles.heroContainer}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80&auto=format&fit=crop' }}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(15,15,15,0.05)', 'rgba(15,15,15,0.7)', '#0F0F0F']}
          style={StyleSheet.absoluteFill}
        />

        {/* Logo */}
        <View style={styles.logoRow}>
          <View style={styles.logoBox}>
            <Text style={styles.logoEmoji}>🔥</Text>
          </View>
          <Text style={styles.logoText}>SnapEats</Text>
        </View>

        {/* Floating pills */}
        <View style={styles.pills}>
          {[['🍔', 'Burgers'], ['🍕', 'Pizza'], ['🍜', 'Noodles']].map(([e, l]) => (
            <View key={l} style={styles.pill}>
              <Text style={styles.pillEmoji}>{e}</Text>
              <Text style={styles.pillText}>{l}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>DELIVERING HAPPINESS</Text>
        </View>

        <Text style={styles.headline}>
          Food you love,{'\n'}
          <Text style={styles.headlineAccent}>delivered fast</Text>
        </Text>

        <Text style={styles.sub}>
          Order from 500+ local restaurants and get fresh meals at your doorstep in minutes.
        </Text>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[['500+', 'Restaurants'], ['15 min', 'Avg delivery'], ['4.8 ★', 'Rating']].map(([v, l]) => (
            <View key={l} style={styles.stat}>
              <Text style={styles.statVal}>{v}</Text>
              <Text style={styles.statLabel}>{l}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.getStartedBtn}
          onPress={() => navigation.replace('Login')}
          activeOpacity={0.88}
        >
          <Text style={styles.getStartedText}>Get Started →</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.replace('Login')}
          activeOpacity={0.7}
          style={styles.signinLink}
        >
          <Text style={styles.signinText}>
            Already have an account?{' '}
            <Text style={styles.signinAccent}>Sign in</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  heroContainer: {
    height: height * 0.5,
    position: 'relative',
    backgroundColor: '#1A0E05',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  logoRow: {
    position: 'absolute',
    top: 56,
    left: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBox: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.accent,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji: { fontSize: 22 },
  logoText: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: -0.5,
  },
  pills: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    flexDirection: 'row',
    gap: 8,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  pillEmoji: { fontSize: 14 },
  pillText: { color: COLORS.white, fontSize: 12, fontWeight: '600' },
  content: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accent + '18',
    borderWidth: 1,
    borderColor: COLORS.accent + '30',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 16,
  },
  badgeText: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  headline: {
    fontSize: 34,
    fontWeight: '800',
    color: COLORS.text,
    lineHeight: 40,
    letterSpacing: -0.8,
    marginBottom: 12,
  },
  headlineAccent: { color: COLORS.accent },
  sub: {
    color: COLORS.text2,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 22,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  stat: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statVal: {
    color: COLORS.accent,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  statLabel: { color: COLORS.text3, fontSize: 10 },
  getStartedBtn: {
    backgroundColor: COLORS.accent,
    height: 54,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  getStartedText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  signinLink: { alignItems: 'center' },
  signinText: { color: COLORS.text3, fontSize: 13 },
  signinAccent: { color: COLORS.accent, fontWeight: '700' },
});
