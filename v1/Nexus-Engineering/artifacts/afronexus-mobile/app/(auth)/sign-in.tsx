import { useSignIn } from '@clerk/expo';
import { type Href, Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { BrandLockup, sharedStyles } from '@/components/ui';
import colors from '@/constants/colors';

const palette = colors.light;

export default function SignInScreen() {
  const { signIn, errors, fetchStatus } = useSignIn();
  const router = useRouter();
  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const busy = fetchStatus === 'fetching';

  async function submit() {
    setMessage('');
    const result = await signIn.password({ emailAddress: emailAddress.trim(), password });
    if (result.error) {
      setMessage(result.error.message || 'We could not sign you in. Check your details.');
      return;
    }
    if (signIn.status === 'complete') {
      await signIn.finalize({
        navigate: ({ decorateUrl }) => router.replace(decorateUrl('/') as Href),
      });
    } else {
      setMessage('Additional verification is required before you can continue.');
    }
  }

  return (
    <KeyboardAwareScrollViewCompat contentContainerStyle={styles.content}>
      <View style={styles.brand}><BrandLockup /></View>
      <View style={styles.hero}>
        <View style={styles.icon}><Ionicons name="shield-checkmark-outline" size={22} color={palette.tint} /></View>
        <Text style={styles.eyebrow}>WELCOME BACK</Text>
        <Text style={styles.title}>Your money, your way.</Text>
        <Text style={styles.subtitle}>Sign in to manage your spaces, send money by AfroNexus ID, and keep your financial life together.</Text>
      </View>
      <View style={styles.form}>
        <Text style={styles.label}>Email address</Text>
        <TextInput testID="input-sign-in-email" autoCapitalize="none" keyboardType="email-address" value={emailAddress} onChangeText={setEmailAddress} placeholder="you@example.com" placeholderTextColor={palette.mutedForeground} style={styles.input} />
        <Text style={styles.label}>Password</Text>
        <TextInput testID="input-sign-in-password" secureTextEntry value={password} onChangeText={setPassword} placeholder="Your password" placeholderTextColor={palette.mutedForeground} style={styles.input} />
        {message ? <Text style={styles.error}>{message}</Text> : null}
        {errors?.fields?.identifier?.message ? <Text style={styles.error}>{errors.fields.identifier.message}</Text> : null}
        <Pressable testID="button-sign-in" disabled={!emailAddress || !password || busy} onPress={() => void submit()} style={({ pressed }) => [styles.primaryButton, (!emailAddress || !password || busy) && styles.disabled, pressed && sharedStyles.pressed]}>
          <Text style={styles.primaryText}>{busy ? 'Signing in…' : 'Sign in securely'}</Text>
          <Ionicons name="arrow-forward" size={17} color={palette.ink} />
        </Pressable>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>New to AfroNexus?</Text>
        <Link href={"/(auth)/sign-up" as Href} asChild><Pressable><Text style={styles.link}>Create an account</Text></Pressable></Link>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 58, paddingBottom: 34, backgroundColor: palette.background },
  brand: { alignItems: 'center', marginBottom: 62 },
  hero: { gap: 9, marginBottom: 28 },
  icon: { width: 45, height: 45, borderRadius: 15, backgroundColor: `${palette.tint}18`, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  eyebrow: { fontFamily: 'Inter_600SemiBold', fontSize: 10, letterSpacing: 1.8, color: palette.tint },
  title: { fontFamily: 'Inter_700Bold', fontSize: 30, lineHeight: 35, color: palette.foreground },
  subtitle: { fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 20, color: palette.mutedForeground, maxWidth: 340 },
  form: { gap: 10 },
  label: { fontFamily: 'Inter_600SemiBold', fontSize: 11, color: palette.mutedForeground, marginTop: 4 },
  input: { borderWidth: 1, borderColor: palette.input, borderRadius: 14, paddingHorizontal: 15, paddingVertical: 14, color: palette.foreground, backgroundColor: palette.secondary, fontFamily: 'Inter_400Regular', fontSize: 15 },
  error: { fontFamily: 'Inter_500Medium', fontSize: 11, lineHeight: 16, color: palette.red },
  primaryButton: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: palette.tint, borderRadius: 15, paddingVertical: 16, marginTop: 8 },
  primaryText: { fontFamily: 'Inter_700Bold', fontSize: 13, color: palette.ink },
  disabled: { opacity: 0.42 },
  footer: { flexDirection: 'row', justifyContent: 'center', gap: 5, marginTop: 'auto', paddingTop: 30 },
  footerText: { fontFamily: 'Inter_400Regular', fontSize: 12, color: palette.mutedForeground },
  link: { fontFamily: 'Inter_700Bold', fontSize: 12, color: palette.tint },
});