import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Header, Screen, SectionHeader, sharedStyles } from '@/components/ui';
import colors from '@/constants/colors';
import { SpaceType, useAfroNexus } from '@/lib/afronexus';

const palette = colors.light;
const spaceTypes: { type: SpaceType; label: string; icon: keyof typeof Ionicons.glyphMap; color: string }[] = [
  { type: 'personal', label: 'Personal', icon: 'person-outline', color: palette.tint },
  { type: 'business', label: 'Business', icon: 'business-outline', color: palette.blue },
  { type: 'goal', label: 'Goal', icon: 'flag-outline', color: palette.purple },
  { type: 'investment', label: 'Investment', icon: 'trending-up-outline', color: palette.accent },
  { type: 'community', label: 'Community', icon: 'people-outline', color: palette.teal },
];

export default function SpacesScreen() {
  const { profile, createSpace } = useAfroNexus();
  const [createOpen, setCreateOpen] = useState(false);
  const [type, setType] = useState<SpaceType>('personal');
  const [name, setName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [target, setTarget] = useState('');
  const [created, setCreated] = useState(false);

  function submitSpace() {
    if (!name.trim() || !purpose.trim()) return;
    createSpace({ type, name: name.trim(), purpose: purpose.trim(), target: target.trim() || undefined });
    setName('');
    setPurpose('');
    setTarget('');
    setCreateOpen(false);
    setCreated(true);
  }

  return (
    <Screen>
      <Header eyebrow="YOUR MONEY, ORGANIZED" title="Financial spaces" rightIcon="search-outline" />
      <Text style={styles.intro}>Give every part of your money a home. Tell AfroNexus what each space is for and keep your goals clear.</Text>
      <SectionHeader title="Your spaces" action="+ Create new" onAction={() => setCreateOpen(true)} />
      {created ? (
        <View style={styles.createdBanner} testID="status-space-created">
          <Ionicons name="checkmark-circle" size={18} color={palette.tint} />
          <Text style={styles.createdText}>Your new space is saved on this phone.</Text>
          <Pressable testID="button-dismiss-space" onPress={() => setCreated(false)}><Ionicons name="close" size={16} color={palette.mutedForeground} /></Pressable>
        </View>
      ) : null}
      <View style={styles.grid}>
        {(profile?.spaces ?? []).map((space) => {
          const meta = spaceTypes.find((item) => item.type === space.type) ?? spaceTypes[0];
          return (
            <Pressable key={space.id} testID={`card-space-${space.id}`} style={({ pressed }) => [styles.spaceCard, pressed && sharedStyles.pressed]}>
              <View style={styles.spaceTop}>
                <View style={[styles.spaceIcon, { backgroundColor: `${meta.color}20` }]}><Ionicons name={meta.icon} size={18} color={meta.color} /></View>
                <Text style={[styles.typeLabel, { color: meta.color }]}>{meta.label.toUpperCase()}</Text>
              </View>
              <Text style={styles.spaceTitle}>{space.name}</Text>
              <Text style={styles.spaceSubtitle}>{space.purpose}</Text>
              <Text style={styles.spaceBalance}>R {space.balance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
              <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${space.progress * 100}%`, backgroundColor: meta.color }]} /></View>
              <View style={styles.spaceFoot}><Text style={styles.spaceFootText}>{space.target ? `Target ${space.target}` : 'Monthly activity'}</Text><Text style={[styles.spaceFootText, { color: meta.color }]}>{Math.round(space.progress * 100)}%</Text></View>
            </Pressable>
          );
        })}
      </View>
      <SectionHeader title="Linked accounts" action="Manage in More" />
      <View style={styles.linkedList}>
        {(profile?.linkedAccounts ?? []).map((account) => (
          <View key={account.id} style={styles.accountRow}>
            <View style={styles.linkedIcon}><Ionicons name={account.isPrimary ? 'star' : 'link-outline'} size={18} color={account.isPrimary ? palette.accent : palette.teal} /></View>
            <View style={{ flex: 1 }}><Text style={styles.linkedTitle}>{account.name}</Text><Text style={styles.linkedBody}>{account.institution} · •••• {account.last4} · {account.currency}</Text></View>
            {account.isPrimary ? <View style={styles.primaryPill}><Text style={styles.primaryText}>PRIMARY</Text></View> : null}
          </View>
        ))}
      </View>
      <View style={styles.securityNote}><Ionicons name="shield-checkmark-outline" size={16} color={palette.tint} /><Text style={styles.securityText}>Your spaces are encrypted and private on this device.</Text></View>

      <Modal animationType="slide" transparent visible={createOpen} onRequestClose={() => setCreateOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}><View><Text style={styles.modalEyebrow}>NEW FINANCIAL SPACE</Text><Text style={styles.modalTitle}>What is this space for?</Text></View><Pressable onPress={() => setCreateOpen(false)}><Ionicons name="close-circle-outline" size={27} color={palette.mutedForeground} /></Pressable></View>
            <Text style={styles.fieldLabel}>Choose a type</Text>
            <View style={styles.typeGrid}>
              {spaceTypes.map((item) => <Pressable key={item.type} testID={`button-space-type-${item.type}`} onPress={() => setType(item.type)} style={[styles.typeButton, type === item.type && { borderColor: item.color, backgroundColor: `${item.color}18` }]}><Ionicons name={item.icon} size={18} color={type === item.type ? item.color : palette.mutedForeground} /><Text style={[styles.typeButtonText, type === item.type && { color: item.color }]}>{item.label}</Text></Pressable>)}
            </View>
            <Text style={styles.fieldLabel}>Space name</Text>
            <TextInput testID="input-space-name" value={name} onChangeText={setName} placeholder="e.g. School fees" placeholderTextColor={palette.mutedForeground} style={styles.input} />
            <Text style={styles.fieldLabel}>What will you use it for?</Text>
            <TextInput testID="input-space-purpose" value={purpose} onChangeText={setPurpose} placeholder="Describe the purpose" placeholderTextColor={palette.mutedForeground} style={styles.input} />
            <Text style={styles.fieldLabel}>Target amount (optional)</Text>
            <TextInput testID="input-space-target" value={target} onChangeText={setTarget} keyboardType="decimal-pad" placeholder="e.g. R 20,000" placeholderTextColor={palette.mutedForeground} style={styles.input} />
            <Pressable testID="button-save-space" disabled={!name.trim() || !purpose.trim()} onPress={submitSpace} style={({ pressed }) => [styles.confirmButton, (!name.trim() || !purpose.trim()) && styles.disabled, pressed && sharedStyles.pressed]}><Text style={styles.confirmText}>Create my space</Text><Ionicons name="arrow-forward" size={17} color={palette.ink} /></Pressable>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 19, color: palette.mutedForeground, marginTop: -5 },
  createdBanner: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, backgroundColor: `${palette.tint}13`, borderColor: `${palette.tint}40`, borderWidth: 1, borderRadius: 14 },
  createdText: { flex: 1, fontFamily: 'Inter_500Medium', fontSize: 11, color: palette.foreground },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  spaceCard: { width: '48.5%', minHeight: 188, padding: 14, borderRadius: 17, backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border },
  spaceTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  spaceIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  typeLabel: { fontFamily: 'Inter_700Bold', fontSize: 8, letterSpacing: 0.6 },
  spaceTitle: { fontFamily: 'Inter_700Bold', fontSize: 15, color: palette.foreground, marginTop: 17 },
  spaceSubtitle: { fontFamily: 'Inter_400Regular', fontSize: 10, color: palette.mutedForeground, marginTop: 4 },
  spaceBalance: { fontFamily: 'Inter_700Bold', fontSize: 15, color: palette.foreground, marginTop: 17 },
  progressTrack: { height: 5, borderRadius: 3, backgroundColor: palette.muted, marginTop: 14, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  spaceFoot: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 },
  spaceFootText: { fontFamily: 'Inter_500Medium', fontSize: 9, color: palette.mutedForeground },
  linkedList: { backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border, borderRadius: 18, paddingHorizontal: 14 },
  accountRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: palette.border },
  linkedIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: `${palette.teal}18`, alignItems: 'center', justifyContent: 'center' },
  linkedTitle: { fontFamily: 'Inter_700Bold', fontSize: 13, color: palette.foreground },
  linkedBody: { fontFamily: 'Inter_400Regular', fontSize: 10, color: palette.mutedForeground, marginTop: 3 },
  primaryPill: { backgroundColor: `${palette.accent}1e`, paddingHorizontal: 7, paddingVertical: 5, borderRadius: 8 },
  primaryText: { fontFamily: 'Inter_700Bold', fontSize: 8, color: palette.accent, letterSpacing: 0.5 },
  securityNote: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 7 },
  securityText: { fontFamily: 'Inter_500Medium', fontSize: 10, color: palette.mutedForeground },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: '#00000099' },
  modalCard: { borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border, padding: 20, gap: 9, paddingBottom: 30 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 5 },
  modalEyebrow: { fontFamily: 'Inter_600SemiBold', fontSize: 9, letterSpacing: 1.6, color: palette.tint },
  modalTitle: { fontFamily: 'Inter_700Bold', fontSize: 23, color: palette.foreground, marginTop: 4 },
  fieldLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 11, color: palette.mutedForeground, marginTop: 3 },
  typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  typeButton: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 9, borderRadius: 11, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.secondary },
  typeButtonText: { fontFamily: 'Inter_600SemiBold', fontSize: 10, color: palette.mutedForeground },
  input: { borderWidth: 1, borderColor: palette.input, borderRadius: 13, paddingHorizontal: 14, paddingVertical: 12, color: palette.foreground, fontFamily: 'Inter_400Regular', backgroundColor: palette.secondary },
  confirmButton: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: palette.tint, borderRadius: 15, paddingVertical: 15, marginTop: 7 },
  confirmText: { fontFamily: 'Inter_700Bold', fontSize: 13, color: palette.ink },
  disabled: { opacity: 0.42 },
});