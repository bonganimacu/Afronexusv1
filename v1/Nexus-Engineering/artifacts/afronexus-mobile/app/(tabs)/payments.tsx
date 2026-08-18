import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BalanceCard, Header, QuickAction, Screen, SectionHeader, TransactionRow, sharedStyles } from '@/components/ui';
import colors from '@/constants/colors';
import { useAfroNexus } from '@/lib/afronexus';

const palette = colors.light;

export default function PaymentsScreen() {
  const { profile, recordTransfer } = useAfroNexus();
  const [transferOpen, setTransferOpen] = useState(false);
  const [receiveOpen, setReceiveOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const primaryAccount = profile?.linkedAccounts.find((account) => account.isPrimary);
  const totalBalance = profile?.spaces.reduce((total, space) => total + space.balance, 0) ?? 0;

  function finishTransfer() {
    const numericAmount = Number(amount.replace(/[^0-9.]/g, ''));
    if (!recipient.trim() || !numericAmount || numericAmount <= 0) return;
    recordTransfer({ recipientId: recipient.trim().toUpperCase(), amount: numericAmount, currency: primaryAccount?.currency ?? 'ZAR', direction: 'sent' });
    setSent(true);
    setTransferOpen(false);
    setRecipient('');
    setAmount('');
  }

  return (
    <Screen>
      <Header eyebrow="MONEY MOVEMENT" title="Payments" />
      <BalanceCard compact amountText={`R ${totalBalance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} balanceMeta={`Primary account · ${primaryAccount?.name ?? 'Not selected'}`} />
      <View style={styles.idCard}>
        <View style={styles.idIcon}><Ionicons name="finger-print-outline" size={20} color={palette.tint} /></View>
        <View style={{ flex: 1 }}><Text style={styles.idEyebrow}>YOUR AFRO NEXUS USER ID</Text><Text style={styles.idValue}>{profile?.afronexusId ?? 'Loading…'}</Text><Text style={styles.idBody}>Share this ID to receive money securely.</Text></View>
        <Ionicons name="qr-code-outline" size={24} color={palette.accent} />
      </View>
      <View style={styles.quickRow}>
        <QuickAction icon="send-outline" label="Send money" caption="Use a User ID" color={palette.tint} onPress={() => setTransferOpen(true)} />
        <QuickAction icon="download-outline" label="Receive" caption="Show my ID" color={palette.teal} onPress={() => setReceiveOpen(true)} />
        <QuickAction icon="card-outline" label="Pay bills" caption="Utilities & airtime" color={palette.accent} />
      </View>
      {sent ? (
        <View style={styles.successCard} testID="status-transfer-success">
          <Ionicons name="checkmark-circle" size={22} color={palette.tint} />
          <View style={{ flex: 1 }}><Text style={styles.successTitle}>Transfer saved</Text><Text style={styles.successBody}>The demo transfer is recorded against your {primaryAccount?.name ?? 'primary account'}.</Text></View>
          <Pressable testID="button-dismiss-success" onPress={() => setSent(false)}><Ionicons name="close" size={17} color={palette.mutedForeground} /></Pressable>
        </View>
      ) : null}
      <SectionHeader title="Recent payments" action="Filter" />
      <View style={styles.listCard}>
        {(profile?.transfers ?? []).slice(0, 4).map((transfer) => (
          <TransactionRow key={transfer.id} icon={transfer.direction === 'sent' ? 'arrow-up-outline' : 'arrow-down-outline'} title={transfer.recipientId} meta={`${transfer.direction === 'sent' ? 'Sent' : 'Received'} · ${new Date(transfer.createdAt).toLocaleDateString()}`} amount={`${transfer.direction === 'sent' ? '-' : '+'}${transfer.currency} ${transfer.amount.toLocaleString()}`} color={transfer.direction === 'sent' ? palette.red : palette.teal} />
        ))}
        {(profile?.transfers.length ?? 0) === 0 ? <><TransactionRow icon="arrow-up-outline" title="M-KOPA Solar" meta="Bills · Today, 09:42" amount="-R 850" color={palette.red} /><TransactionRow icon="arrow-down-outline" title="Amina Wanjiku" meta="Family · Yesterday, 16:18" amount="+R 3,500" color={palette.teal} /><TransactionRow icon="cart-outline" title="Kilimani Fresh Market" meta="Groceries · Yesterday, 12:04" amount="-R 2,340" color={palette.accent} /></> : null}
      </View>
      <View style={styles.protectionCard}><Ionicons name="lock-closed-outline" size={20} color={palette.tint} /><View style={{ flex: 1 }}><Text style={styles.protectionTitle}>Move money with confidence</Text><Text style={styles.protectionBody}>Transfers are addressed to an AfroNexus User ID and settle into your selected primary account in the full product.</Text></View></View>

      <Modal animationType="slide" transparent visible={transferOpen} onRequestClose={() => setTransferOpen(false)}>
        <View style={styles.modalBackdrop}><View style={styles.modalCard}>
          <View style={styles.modalHeader}><View><Text style={styles.modalEyebrow}>SEND BY AFRO NEXUS ID</Text><Text style={styles.modalTitle}>Send money</Text></View><Pressable testID="button-close-transfer" onPress={() => setTransferOpen(false)}><Ionicons name="close-circle-outline" size={27} color={palette.mutedForeground} /></Pressable></View>
          <Text style={styles.fieldLabel}>Recipient AfroNexus User ID</Text>
          <TextInput testID="input-recipient" autoCapitalize="characters" value={recipient} onChangeText={setRecipient} placeholder="ANX-XXXX-XXXX" placeholderTextColor={palette.mutedForeground} style={styles.input} />
          <Text style={styles.fieldLabel}>Amount</Text>
          <View style={styles.amountInput}><Text style={styles.currency}>{primaryAccount?.currency ?? 'R'}</Text><TextInput testID="input-amount" value={amount} onChangeText={setAmount} placeholder="0.00" placeholderTextColor={palette.mutedForeground} keyboardType="decimal-pad" style={styles.amountTextInput} /></View>
          <Text style={styles.demoCopy}>This safe preview records the transfer locally. No real money moves.</Text>
          <Pressable testID="button-confirm-transfer" onPress={finishTransfer} style={({ pressed }) => [styles.confirmButton, pressed && sharedStyles.pressed]}><Text style={styles.confirmText}>Review transfer</Text><Ionicons name="arrow-forward" size={17} color={palette.ink} /></Pressable>
        </View></View>
      </Modal>
      <Modal animationType="slide" transparent visible={receiveOpen} onRequestClose={() => setReceiveOpen(false)}>
        <View style={styles.modalBackdrop}><View style={styles.modalCard}>
          <View style={styles.modalHeader}><View><Text style={styles.modalEyebrow}>RECEIVE MONEY</Text><Text style={styles.modalTitle}>Your User ID</Text></View><Pressable onPress={() => setReceiveOpen(false)}><Ionicons name="close-circle-outline" size={27} color={palette.mutedForeground} /></Pressable></View>
          <Text style={styles.receiveId}>{profile?.afronexusId}</Text>
          <Text style={styles.demoCopy}>Give this ID to another AfroNexus member. Incoming money will use your primary account: {primaryAccount?.name ?? 'Set a primary account'}.</Text>
          <Pressable testID="button-close-receive" onPress={() => setReceiveOpen(false)} style={styles.confirmButton}><Text style={styles.confirmText}>Done</Text><Ionicons name="checkmark" size={17} color={palette.ink} /></Pressable>
        </View></View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  quickRow: { flexDirection: 'row', gap: 9 },
  idCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 14, borderRadius: 17, backgroundColor: `${palette.tint}12`, borderWidth: 1, borderColor: `${palette.tint}45` },
  idIcon: { width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: `${palette.tint}1c` },
  idEyebrow: { fontFamily: 'Inter_600SemiBold', fontSize: 8, letterSpacing: 1.3, color: palette.tint },
  idValue: { fontFamily: 'Inter_700Bold', fontSize: 16, letterSpacing: 1.1, color: palette.foreground, marginTop: 4 },
  idBody: { fontFamily: 'Inter_400Regular', fontSize: 10, color: palette.mutedForeground, marginTop: 3 },
  successCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 13, borderRadius: 16, backgroundColor: `${palette.tint}13`, borderWidth: 1, borderColor: `${palette.tint}45` },
  successTitle: { fontFamily: 'Inter_700Bold', fontSize: 12, color: palette.foreground },
  successBody: { fontFamily: 'Inter_400Regular', fontSize: 10, color: palette.mutedForeground, marginTop: 3 },
  listCard: { backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border, borderRadius: 18, paddingHorizontal: 14 },
  protectionCard: { flexDirection: 'row', gap: 11, padding: 15, borderRadius: 17, backgroundColor: '#111d16', borderWidth: 1, borderColor: '#294231' },
  protectionTitle: { fontFamily: 'Inter_700Bold', fontSize: 13, color: palette.foreground },
  protectionBody: { fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 16, color: palette.mutedForeground, marginTop: 5 },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: '#00000099' },
  modalCard: { borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border, padding: 20, gap: 10, paddingBottom: 30 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 },
  modalEyebrow: { fontFamily: 'Inter_600SemiBold', fontSize: 9, letterSpacing: 1.6, color: palette.tint },
  modalTitle: { fontFamily: 'Inter_700Bold', fontSize: 25, color: palette.foreground, marginTop: 4 },
  fieldLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 11, color: palette.mutedForeground, marginTop: 5 },
  input: { borderWidth: 1, borderColor: palette.input, borderRadius: 13, paddingHorizontal: 14, paddingVertical: 13, color: palette.foreground, fontFamily: 'Inter_400Regular', backgroundColor: palette.secondary },
  amountInput: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: palette.input, borderRadius: 13, backgroundColor: palette.secondary, paddingHorizontal: 14 },
  currency: { fontFamily: 'Inter_700Bold', fontSize: 18, color: palette.accent },
  amountTextInput: { flex: 1, paddingVertical: 13, paddingLeft: 9, color: palette.foreground, fontFamily: 'Inter_700Bold', fontSize: 18 },
  receiveId: { fontFamily: 'Inter_700Bold', fontSize: 26, letterSpacing: 2, color: palette.tint, textAlign: 'center', paddingVertical: 18 },
  demoCopy: { fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 16, color: palette.mutedForeground, marginVertical: 4 },
  confirmButton: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: palette.tint, borderRadius: 15, paddingVertical: 15, marginTop: 6 },
  confirmText: { fontFamily: 'Inter_700Bold', fontSize: 13, color: palette.ink },
});