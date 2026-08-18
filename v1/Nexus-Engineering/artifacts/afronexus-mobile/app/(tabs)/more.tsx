import { useClerk, useUser } from '@clerk/expo';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { BrandLockup, Header, Screen, SectionHeader, sharedStyles } from '@/components/ui';
import colors from '@/constants/colors';
import { useAfroNexus } from '@/lib/afronexus';

const palette = colors.light;

export default function MoreScreen() {
  const { signOut } = useClerk();
  const { user } = useUser();
  const { profile, addLinkedAccount, setPrimaryAccount } = useAfroNexus();
  const [biometrics, setBiometrics] = useState(true);
  const [privateMode, setPrivateMode] = useState(true);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountName, setAccountName] = useState('');
  const [institution, setInstitution] = useState('');
  const [last4, setLast4] = useState('');
  const [currency, setCurrency] = useState('ZAR');

  const initials = profile?.displayName.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'AN';

  function saveAccount() {
    if (!accountName.trim() || !institution.trim() || last4.length !== 4) return;
    addLinkedAccount({ name: accountName.trim(), institution: institution.trim(), last4, currency: currency.trim().toUpperCase() || 'ZAR' });
    setAccountName('');
    setInstitution('');
    setLast4('');
    setCurrency('ZAR');
    setAccountOpen(false);
  }

  return (
    <Screen>
      <Header eyebrow="YOUR AFRO NEXUS" title="More" rightIcon="settings-outline" />
      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}><Text style={styles.profileInitials}>{initials}</Text></View>
        <View style={{ flex: 1 }}><Text style={styles.profileName}>{profile?.displayName || 'AfroNexus member'}</Text><Text style={styles.profileEmail}>{profile?.email || user?.primaryEmailAddress?.emailAddress}</Text></View>
        <View style={styles.verified}><Ionicons name="checkmark" size={11} color={palette.ink} /><Text style={styles.verifiedText}>VERIFIED</Text></View>
      </View>
      <View style={styles.idCard}>
        <View><Text style={styles.idEyebrow}>AFRONEXUS USER ID</Text><Text style={styles.idValue}>{profile?.afronexusId ?? 'Loading…'}</Text><Text style={styles.idBody}>Your unique ID for sending and receiving money.</Text></View>
        <Ionicons name="finger-print-outline" size={23} color={palette.tint} />
      </View>
      <View style={styles.kycCard}><View style={styles.kycTop}><View><Text style={styles.kycEyebrow}>IDENTITY STATUS</Text><Text style={styles.kycTitle}>Level 2 verified</Text></View><Ionicons name="shield-checkmark" size={22} color={palette.tint} /></View><View style={styles.kycTrack}><View style={styles.kycFill} /></View><Text style={styles.kycMeta}>Your sign-in is managed securely. Financial verification can be added before live transfers.</Text></View>

      <SectionHeader title="Linked accounts" action="+ Add account" onAction={() => setAccountOpen(true)} />
      <View style={styles.accountsCard}>
        {(profile?.linkedAccounts ?? []).map((account) => (
          <View key={account.id} style={styles.accountRow}>
            <View style={[styles.accountIcon, { backgroundColor: account.isPrimary ? `${palette.accent}1e` : `${palette.teal}18` }]}><Ionicons name={account.isPrimary ? 'star' : 'card-outline'} size={18} color={account.isPrimary ? palette.accent : palette.teal} /></View>
            <View style={styles.settingCopy}><Text style={styles.settingTitle}>{account.name}</Text><Text style={styles.settingBody}>{account.institution} · •••• {account.last4} · {account.currency}</Text></View>
            {account.isPrimary ? <View style={styles.primaryPill}><Text style={styles.primaryPillText}>PRIMARY</Text></View> : <Pressable testID={`button-make-primary-${account.id}`} onPress={() => setPrimaryAccount(account.id)}><Text style={styles.makePrimary}>Make primary</Text></Pressable>}
          </View>
        ))}
        <Text style={styles.accountHint}>Your primary account is the default destination for incoming money and cash-out requests.</Text>
      </View>

      <SectionHeader title="Security centre" />
      <View style={styles.settingsCard}>
        <View style={styles.settingRow}><View style={[styles.settingIcon, { backgroundColor: `${palette.tint}1d` }]}><Ionicons name="finger-print-outline" size={18} color={palette.tint} /></View><View style={styles.settingCopy}><Text style={styles.settingTitle}>Biometric login</Text><Text style={styles.settingBody}>Use Face ID or fingerprint on this phone</Text></View><Switch testID="switch-biometrics" value={biometrics} onValueChange={setBiometrics} trackColor={{ false: palette.muted, true: `${palette.tint}75` }} thumbColor={biometrics ? palette.tint : palette.mutedForeground} /></View>
        <View style={styles.settingDivider} />
        <View style={styles.settingRow}><View style={[styles.settingIcon, { backgroundColor: `${palette.purple}1d` }]}><Ionicons name="eye-off-outline" size={18} color={palette.purple} /></View><View style={styles.settingCopy}><Text style={styles.settingTitle}>Private mode</Text><Text style={styles.settingBody}>Hide balances by default</Text></View><Switch testID="switch-private-mode" value={privateMode} onValueChange={setPrivateMode} trackColor={{ false: palette.muted, true: `${palette.purple}75` }} thumbColor={privateMode ? palette.purple : palette.mutedForeground} /></View>
        <View style={styles.settingDivider} />
        <Pressable testID="button-sign-out" onPress={() => void signOut()} style={({ pressed }) => [styles.signOutRow, pressed && sharedStyles.pressed]}><View style={[styles.settingIcon, { backgroundColor: `${palette.red}1d` }]}><Ionicons name="log-out-outline" size={18} color={palette.red} /></View><View style={styles.settingCopy}><Text style={[styles.settingTitle, { color: palette.red }]}>Sign out</Text><Text style={styles.settingBody}>End this device session securely</Text></View><Ionicons name="chevron-forward" size={18} color={palette.mutedForeground} /></Pressable>
      </View>
      <View style={styles.footer}><BrandLockup /><Text style={styles.footerText}>Built for Africa, with care.</Text></View>

      <Modal animationType="slide" transparent visible={accountOpen} onRequestClose={() => setAccountOpen(false)}>
        <View style={styles.modalBackdrop}><View style={styles.modalCard}>
          <View style={styles.modalHeader}><View><Text style={styles.modalEyebrow}>LINK AN ACCOUNT</Text><Text style={styles.modalTitle}>Add a linked account</Text></View><Pressable onPress={() => setAccountOpen(false)}><Ionicons name="close-circle-outline" size={27} color={palette.mutedForeground} /></Pressable></View>
          <Text style={styles.modalCopy}>Add a masked account for your money destinations. A full bank connection will be added when live payments are enabled.</Text>
          <Text style={styles.fieldLabel}>Account name</Text><TextInput testID="input-account-name" value={accountName} onChangeText={setAccountName} placeholder="e.g. Everyday bank" placeholderTextColor={palette.mutedForeground} style={styles.input} />
          <Text style={styles.fieldLabel}>Institution</Text><TextInput testID="input-account-institution" value={institution} onChangeText={setInstitution} placeholder="e.g. Standard Bank" placeholderTextColor={palette.mutedForeground} style={styles.input} />
          <View style={styles.inlineFields}><View style={{ flex: 1 }}><Text style={styles.fieldLabel}>Last 4 digits</Text><TextInput testID="input-account-last4" value={last4} onChangeText={(value) => setLast4(value.replace(/[^0-9]/g, '').slice(0, 4))} keyboardType="number-pad" placeholder="1234" placeholderTextColor={palette.mutedForeground} style={styles.input} /></View><View style={{ width: 90 }}><Text style={styles.fieldLabel}>Currency</Text><TextInput testID="input-account-currency" value={currency} onChangeText={setCurrency} autoCapitalize="characters" placeholder="ZAR" placeholderTextColor={palette.mutedForeground} style={styles.input} /></View></View>
          <Pressable testID="button-save-account" disabled={!accountName.trim() || !institution.trim() || last4.length !== 4} onPress={saveAccount} style={({ pressed }) => [styles.confirmButton, (!accountName.trim() || !institution.trim() || last4.length !== 4) && styles.disabled, pressed && sharedStyles.pressed]}><Text style={styles.confirmText}>Link account</Text><Ionicons name="link" size={17} color={palette.ink} /></Pressable>
        </View></View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 15, borderRadius: 18, backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border },
  profileAvatar: { width: 47, height: 47, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: `${palette.accent}30`, borderWidth: 1, borderColor: palette.accent },
  profileInitials: { fontFamily: 'Inter_700Bold', fontSize: 13, color: palette.accent },
  profileName: { fontFamily: 'Inter_700Bold', fontSize: 14, color: palette.foreground },
  profileEmail: { fontFamily: 'Inter_400Regular', fontSize: 10, color: palette.mutedForeground, marginTop: 4 },
  verified: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: 10, paddingHorizontal: 7, paddingVertical: 5, backgroundColor: `${palette.tint}22` },
  verifiedText: { fontFamily: 'Inter_700Bold', fontSize: 8, color: palette.tint },
  idCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderRadius: 17, backgroundColor: `${palette.tint}12`, borderWidth: 1, borderColor: `${palette.tint}40` },
  idEyebrow: { fontFamily: 'Inter_600SemiBold', fontSize: 8, letterSpacing: 1.4, color: palette.tint },
  idValue: { fontFamily: 'Inter_700Bold', fontSize: 18, letterSpacing: 1.3, color: palette.foreground, marginTop: 5 },
  idBody: { fontFamily: 'Inter_400Regular', fontSize: 10, color: palette.mutedForeground, marginTop: 4 },
  kycCard: { padding: 16, borderRadius: 18, backgroundColor: '#111d16', borderWidth: 1, borderColor: '#294231', gap: 11 },
  kycTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kycEyebrow: { fontFamily: 'Inter_600SemiBold', letterSpacing: 1.5, fontSize: 9, color: palette.tint },
  kycTitle: { fontFamily: 'Inter_700Bold', fontSize: 17, color: palette.foreground, marginTop: 5 },
  kycTrack: { height: 6, borderRadius: 3, backgroundColor: palette.muted, overflow: 'hidden' },
  kycFill: { width: '82%', height: '100%', borderRadius: 3, backgroundColor: palette.tint },
  kycMeta: { fontFamily: 'Inter_400Regular', fontSize: 10, lineHeight: 15, color: palette.mutedForeground },
  accountsCard: { paddingHorizontal: 14, borderRadius: 18, backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border },
  accountRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: palette.border },
  accountIcon: { height: 36, width: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  settingCopy: { flex: 1 },
  settingTitle: { fontFamily: 'Inter_700Bold', fontSize: 13, color: palette.foreground },
  settingBody: { fontFamily: 'Inter_400Regular', fontSize: 10, color: palette.mutedForeground, marginTop: 3 },
  primaryPill: { backgroundColor: `${palette.accent}1e`, paddingHorizontal: 7, paddingVertical: 5, borderRadius: 8 },
  primaryPillText: { fontFamily: 'Inter_700Bold', fontSize: 8, color: palette.accent, letterSpacing: 0.5 },
  makePrimary: { fontFamily: 'Inter_600SemiBold', fontSize: 9, color: palette.tint },
  accountHint: { fontFamily: 'Inter_400Regular', fontSize: 10, lineHeight: 15, color: palette.mutedForeground, paddingVertical: 12 },
  settingsCard: { paddingHorizontal: 14, borderRadius: 18, backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 13 },
  signOutRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 13 },
  settingIcon: { height: 36, width: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  settingDivider: { height: 1, backgroundColor: palette.border },
  footer: { alignItems: 'center', gap: 11, paddingTop: 8, paddingBottom: 10 },
  footerText: { fontFamily: 'Inter_500Medium', fontSize: 9, letterSpacing: 0.7, color: palette.mutedForeground },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: '#00000099' },
  modalCard: { borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border, padding: 20, gap: 9, paddingBottom: 30 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 3 },
  modalEyebrow: { fontFamily: 'Inter_600SemiBold', fontSize: 9, letterSpacing: 1.6, color: palette.tint },
  modalTitle: { fontFamily: 'Inter_700Bold', fontSize: 23, color: palette.foreground, marginTop: 4 },
  modalCopy: { fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 16, color: palette.mutedForeground },
  fieldLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 11, color: palette.mutedForeground, marginTop: 3 },
  input: { borderWidth: 1, borderColor: palette.input, borderRadius: 13, paddingHorizontal: 14, paddingVertical: 12, color: palette.foreground, fontFamily: 'Inter_400Regular', backgroundColor: palette.secondary },
  inlineFields: { flexDirection: 'row', gap: 10 },
  confirmButton: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: palette.tint, borderRadius: 15, paddingVertical: 15, marginTop: 7 },
  confirmText: { fontFamily: 'Inter_700Bold', fontSize: 13, color: palette.ink },
  disabled: { opacity: 0.42 },
});