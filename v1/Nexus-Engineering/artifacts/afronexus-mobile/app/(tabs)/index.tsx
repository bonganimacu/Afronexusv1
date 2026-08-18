import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import {
  BalanceCard,
  BrandLockup,
  Header,
  QuickAction,
  Screen,
  SectionHeader,
  TransactionRow,
  sharedStyles,
} from '@/components/ui';
import colors from '@/constants/colors';
import { useAfroNexus } from '@/lib/afronexus';

const palette = colors.light;

export default function HomeScreen() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const { profile } = useAfroNexus();
  const firstName = profile?.displayName.split(' ')[0] || 'there';
  const initials = profile?.displayName.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'AN';
  const totalBalance = profile?.spaces.reduce((total, space) => total + space.balance, 0) ?? 0;

  return (
    <Screen>
      <View style={styles.topBrand}>
        <BrandLockup />
        <Pressable
          testID="button-profile"
          onPress={() => router.push('/(tabs)/more')}
          style={({ pressed }) => [sharedStyles.iconButton, pressed && sharedStyles.pressed]}
        >
          <Text style={styles.avatarText}>{initials}</Text>
        </Pressable>
      </View>
      <Header
        eyebrow={`GOOD MORNING, ${firstName.toUpperCase()}`}
        title="Your money, your way."
        onRightPress={() => setNotificationOpen((value) => !value)}
      />
      {notificationOpen ? (
        <View style={styles.notificationCard} testID="status-notifications">
          <Ionicons name="sparkles-outline" size={18} color={palette.accent} />
          <View style={styles.notificationCopy}>
            <Text style={styles.notificationTitle}>You’re right on track</Text>
            <Text style={styles.notificationBody}>A new insight is ready for your monthly review.</Text>
          </View>
          <Pressable testID="button-close-notifications" onPress={() => setNotificationOpen(false)}>
            <Ionicons name="close" size={17} color={palette.mutedForeground} />
          </Pressable>
        </View>
      ) : null}
      <BalanceCard
        amountText={balanceVisible ? `R ${totalBalance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'R ••••••'}
        onToggle={() => setBalanceVisible((value) => !value)}
        balanceMeta={`${profile?.spaces.length ?? 0} financial spaces · ${profile?.linkedAccounts.length ?? 0} linked accounts`}
      />
      {!balanceVisible ? (
        <View style={styles.hiddenNotice} testID="status-balance-hidden">
          <Ionicons name="eye-off-outline" size={16} color={palette.mutedForeground} />
          <Text style={styles.hiddenText}>Balances are hidden on this device</Text>
        </View>
      ) : null}
      <View style={styles.quickRow}>
        <QuickAction
          icon="send-outline"
          label="Send money"
          caption="To anyone, anywhere"
          color={palette.tint}
          onPress={() => router.push('/(tabs)/payments')}
        />
        <QuickAction
          icon="add-circle-outline"
          label="Add money"
          caption="Top up a space"
          color={palette.accent}
          onPress={() => router.push('/(tabs)/spaces')}
        />
        <QuickAction
          icon="qr-code-outline"
          label="Scan & pay"
          caption="Pay with AfroNexus"
          color={palette.purple}
          onPress={() => router.push('/(tabs)/payments')}
        />
      </View>
      <View style={styles.guideCard}>
        <View style={styles.guideBadge}>
          <Ionicons name="bulb-outline" size={19} color={palette.accent} />
        </View>
        <View style={styles.guideCopy}>
          <Text style={styles.guideEyebrow}>YOUR FINANCIAL GUIDE</Text>
          <Text style={styles.guideTitle}>A small nudge for this month</Text>
          <Text style={styles.guideBody}>
            You’ve spent less on transport this month. Setting aside R 1,200 now could build a calmer buffer.
          </Text>
          <Pressable
            testID="button-view-insight"
            onPress={() => router.push('/(tabs)/insights')}
            style={({ pressed }) => [styles.guideButton, pressed && sharedStyles.pressed]}
          >
            <Text style={styles.guideButtonText}>View insight</Text>
            <Ionicons name="arrow-forward" size={15} color={palette.ink} />
          </Pressable>
        </View>
      </View>
      <SectionHeader title="Recent activity" action="View all" onAction={() => router.push('/(tabs)/payments')} />
      <View style={styles.activityCard}>
        <TransactionRow icon="arrow-up-outline" title="M-KOPA Solar" meta="Bills · Today, 09:42" amount="-R 850" color={palette.red} />
        <TransactionRow icon="arrow-down-outline" title="Amina Wanjiku" meta="Family · Yesterday, 16:18" amount="+R 3,500" color={palette.teal} />
        <TransactionRow icon="cart-outline" title="Kilimani Fresh Market" meta="Groceries · Yesterday, 12:04" amount="-R 2,340" color={palette.accent} />
      </View>
      <View style={styles.demoBanner}>
        <Ionicons name="shield-checkmark-outline" size={17} color={palette.tint} />
        <Text style={styles.demoText}>DEMO MODE · Nothing here moves real money</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBrand: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  avatarText: { fontFamily: 'Inter_700Bold', fontSize: 11, color: palette.tint },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: `${palette.accent}44`,
    backgroundColor: `${palette.accent}12`,
    gap: 10,
  },
  notificationCopy: { flex: 1, gap: 3 },
  notificationTitle: { fontFamily: 'Inter_700Bold', fontSize: 12, color: palette.foreground },
  notificationBody: { fontFamily: 'Inter_400Regular', fontSize: 11, color: palette.mutedForeground },
  balanceCard: { marginTop: -3 },
  hiddenNotice: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: -10 },
  hiddenText: { fontFamily: 'Inter_400Regular', color: palette.mutedForeground, fontSize: 11 },
  quickRow: { flexDirection: 'row', gap: 9 },
  guideCard: {
    flexDirection: 'row',
    gap: 13,
    padding: 16,
    borderRadius: 18,
    backgroundColor: '#18201a',
    borderWidth: 1,
    borderColor: '#2b3e2c',
  },
  guideBadge: { width: 37, height: 37, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: `${palette.accent}20` },
  guideCopy: { flex: 1, gap: 7 },
  guideEyebrow: { fontFamily: 'Inter_600SemiBold', letterSpacing: 1.5, fontSize: 9, color: palette.accent },
  guideTitle: { fontFamily: 'Inter_700Bold', fontSize: 16, color: palette.foreground },
  guideBody: { fontFamily: 'Inter_400Regular', fontSize: 12, lineHeight: 18, color: '#b1c0b2' },
  guideButton: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 13, paddingVertical: 9, borderRadius: 12, backgroundColor: palette.tint },
  guideButtonText: { fontFamily: 'Inter_700Bold', fontSize: 11, color: palette.ink },
  activityCard: { backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border, borderRadius: 18, paddingHorizontal: 14 },
  demoBanner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingVertical: 5 },
  demoText: { fontFamily: 'Inter_600SemiBold', letterSpacing: 0.6, fontSize: 9, color: palette.mutedForeground },
});