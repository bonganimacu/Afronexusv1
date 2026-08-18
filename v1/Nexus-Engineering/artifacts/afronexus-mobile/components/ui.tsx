import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import colors from '@/constants/colors';

const palette = colors.light;

export function Screen({
  children,
  scroll = true,
  contentStyle,
}: {
  children: ReactNode;
  scroll?: boolean;
  contentStyle?: object;
}) {
  const insets = useSafeAreaInsets();
  const spacing = {
    paddingTop: Platform.OS === 'web' ? 67 : insets.top,
    paddingBottom: Platform.OS === 'web' ? 34 : Math.max(insets.bottom, 16),
  };

  if (!scroll) {
    return (
      <View style={[styles.screen, spacing, contentStyle]}>{children}</View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.scrollContent, spacing, contentStyle]}
      showsVerticalScrollIndicator={false}
      scrollEnabled
    >
      {children}
    </ScrollView>
  );
}

export function Header({
  eyebrow,
  title,
  rightIcon = 'notifications-outline',
  onRightPress,
}: {
  eyebrow: string;
  title: string;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightPress?: () => void;
}) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        testID="button-header-action"
        onPress={onRightPress}
        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
      >
        <Ionicons name={rightIcon} size={20} color={palette.foreground} />
        {rightIcon === 'notifications-outline' ? (
          <View style={styles.notificationDot} />
        ) : null}
      </Pressable>
    </View>
  );
}

export function BrandMark({ size = 38 }: { size?: number }) {
  return (
    <View
      style={[
        styles.brandMark,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <View style={styles.brandTrunk} />
      <View style={[styles.brandLeaf, styles.brandLeafA]} />
      <View style={[styles.brandLeaf, styles.brandLeafB]} />
      <View style={[styles.brandLeaf, styles.brandLeafC]} />
      <View style={[styles.brandLeaf, styles.brandLeafD]} />
    </View>
  );
}

export function BrandLockup() {
  return (
    <View style={styles.lockup}>
      <BrandMark />
      <View>
        <Text style={styles.brandName}>AfroNexus</Text>
        <Text style={styles.brandTagline}>THE SMART WAY TO MANAGE YOUR MONEY</Text>
      </View>
    </View>
  );
}

export function SectionHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? (
        <Pressable
          testID={`button-${action.toLowerCase().replaceAll(' ', '-')}`}
          onPress={onAction}
          hitSlop={8}
        >
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function QuickAction({
  icon,
  label,
  caption,
  color,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  caption: string;
  color: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      testID={`button-quick-${label.toLowerCase().replaceAll(' ', '-')}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.quickAction,
        { borderColor: `${color}52` },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.quickIcon, { backgroundColor: `${color}20` }]}>
        <Ionicons name={icon} size={19} color={color} />
      </View>
      <Text style={styles.quickLabel}>{label}</Text>
      <Text style={styles.quickCaption}>{caption}</Text>
    </Pressable>
  );
}

export function BalanceCard({
  compact = false,
  onToggle,
  amountText = 'R 28,560.00',
  balanceMeta = 'Across 4 financial spaces',
}: {
  compact?: boolean;
  onToggle?: () => void;
  amountText?: string;
  balanceMeta?: string;
}) {
  return (
    <LinearGradient
      colors={['#162a1a', '#0e1718']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.balanceCard, compact && styles.balanceCardCompact]}
    >
      <View style={styles.balanceGlow} />
      <View style={styles.balanceTopline}>
        <Text style={styles.balanceEyebrow}>TOTAL BALANCE</Text>
        <Pressable
          testID="button-toggle-balance"
          onPress={onToggle}
          hitSlop={10}
        >
          <Ionicons name="eye-outline" size={18} color={palette.mutedForeground} />
        </Pressable>
      </View>
      <Text style={[styles.balanceAmount, compact && styles.balanceAmountCompact]}>
        {amountText}
      </Text>
      <Text style={styles.balanceMeta}>{balanceMeta}</Text>
      <View style={styles.balanceDivider} />
      <View style={styles.balanceFooter}>
        <View>
          <Text style={styles.balanceFootLabel}>THIS MONTH</Text>
          <Text style={styles.balanceFootValue}>+ 6.2%</Text>
        </View>
        <View style={styles.balanceSparkline}>
          {[12, 20, 16, 28, 22, 34, 30].map((height, index) => (
            <View
              key={index}
              style={[
                styles.sparkBar,
                { height, backgroundColor: index === 6 ? palette.accent : `${palette.tint}9e` },
              ]}
            />
          ))}
        </View>
      </View>
    </LinearGradient>
  );
}

export function TransactionRow({
  icon,
  title,
  meta,
  amount,
  color,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  meta: string;
  amount: string;
  color: string;
}) {
  return (
    <View style={styles.transactionRow} testID={`row-transaction-${title}`}>
      <View style={[styles.transactionIcon, { backgroundColor: `${color}1f` }]}>
        <Ionicons name={icon} size={17} color={color} />
      </View>
      <View style={styles.transactionCopy}>
        <Text style={styles.transactionTitle}>{title}</Text>
        <Text style={styles.transactionMeta}>{meta}</Text>
      </View>
      <View style={styles.transactionAmount}>
        <Text style={[styles.amountText, { color: amount.startsWith('+') ? palette.tint : palette.foreground }]}>
          {amount}
        </Text>
        <View style={styles.completedPill}>
          <View style={styles.completedDot} />
          <Text style={styles.completedText}>COMPLETED</Text>
        </View>
      </View>
    </View>
  );
}

export function Pill({
  label,
  color = palette.tint,
}: {
  label: string;
  color?: string;
}) {
  return (
    <View style={[styles.pill, { backgroundColor: `${color}1f` }]}>
      <View style={[styles.pillDot, { backgroundColor: color }]} />
      <Text style={[styles.pillText, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.background },
  scrollContent: { paddingHorizontal: 18, gap: 20 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  eyebrow: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    letterSpacing: 1.5,
    color: palette.mutedForeground,
  },
  headerTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 26,
    color: palette.foreground,
    marginTop: 4,
  },
  iconButton: {
    height: 42,
    width: 42,
    borderRadius: 21,
    backgroundColor: palette.card,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    height: 5,
    width: 5,
    borderRadius: 3,
    backgroundColor: palette.red,
  },
  pressed: { opacity: 0.72, transform: [{ scale: 0.98 }] },
  brandMark: {
    backgroundColor: palette.ink,
    borderWidth: 1,
    borderColor: palette.accent,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  brandTrunk: {
    width: 3,
    height: 17,
    borderRadius: 2,
    backgroundColor: palette.accent,
    position: 'absolute',
    bottom: 5,
  },
  brandLeaf: {
    width: 8,
    height: 8,
    borderRadius: 8,
    position: 'absolute',
  },
  brandLeafA: { backgroundColor: palette.tint, top: 7, left: 10 },
  brandLeafB: { backgroundColor: palette.red, top: 9, right: 9 },
  brandLeafC: { backgroundColor: palette.accent, top: 3, left: 16 },
  brandLeafD: { backgroundColor: palette.purple, top: 13, left: 15 },
  lockup: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 17,
    color: palette.foreground,
  },
  brandTagline: {
    fontFamily: 'Inter_500Medium',
    fontSize: 6,
    letterSpacing: 1,
    color: palette.mutedForeground,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 17,
    color: palette.foreground,
  },
  sectionAction: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    color: palette.tint,
  },
  balanceCard: {
    minHeight: 215,
    borderRadius: 22,
    padding: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2c4a2d',
  },
  balanceCardCompact: { minHeight: 178 },
  balanceGlow: {
    width: 170,
    height: 170,
    borderRadius: 90,
    position: 'absolute',
    top: -95,
    right: -42,
    borderWidth: 1,
    borderColor: `${palette.tint}34`,
    backgroundColor: `${palette.tint}09`,
  },
  balanceTopline: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceEyebrow: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 10,
    letterSpacing: 2,
    color: '#9bb5a2',
  },
  balanceAmount: {
    fontFamily: 'Inter_700Bold',
    fontSize: 35,
    letterSpacing: -1.4,
    color: palette.foreground,
    marginTop: 14,
  },
  balanceAmountCompact: { fontSize: 30 },
  balanceMeta: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#8fa296',
    marginTop: 5,
  },
  balanceDivider: {
    height: 1,
    backgroundColor: '#29402f',
    marginTop: 20,
    marginBottom: 14,
  },
  balanceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  balanceFootLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 9,
    letterSpacing: 1.3,
    color: '#789181',
  },
  balanceFootValue: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    color: palette.tint,
    marginTop: 4,
  },
  balanceSparkline: {
    height: 35,
    flexDirection: 'row',
    gap: 4,
    alignItems: 'flex-end',
  },
  sparkBar: { width: 5, borderRadius: 3 },
  quickAction: {
    flex: 1,
    minHeight: 112,
    padding: 12,
    borderRadius: 16,
    backgroundColor: palette.card,
    borderWidth: 1,
    gap: 7,
  },
  quickIcon: {
    height: 31,
    width: 31,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLabel: { fontFamily: 'Inter_700Bold', fontSize: 13, color: palette.foreground },
  quickCaption: { fontFamily: 'Inter_400Regular', fontSize: 10, color: palette.mutedForeground },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
    gap: 11,
  },
  transactionIcon: {
    height: 38,
    width: 38,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionCopy: { flex: 1 },
  transactionTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: palette.foreground },
  transactionMeta: { fontFamily: 'Inter_400Regular', fontSize: 10, color: palette.mutedForeground, marginTop: 3 },
  transactionAmount: { alignItems: 'flex-end', gap: 5 },
  amountText: { fontFamily: 'Inter_700Bold', fontSize: 13 },
  completedPill: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  completedDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: palette.tint },
  completedText: { fontFamily: 'Inter_600SemiBold', fontSize: 8, color: palette.mutedForeground, letterSpacing: 0.4 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 20 },
  pillDot: { height: 6, width: 6, borderRadius: 3 },
  pillText: { fontFamily: 'Inter_600SemiBold', fontSize: 10, letterSpacing: 0.4 },
});

export const sharedStyles = styles;