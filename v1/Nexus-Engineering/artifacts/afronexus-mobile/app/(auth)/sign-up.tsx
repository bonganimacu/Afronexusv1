import { useSignUp } from '@clerk/expo';
import { type Href, Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { BrandLockup, sharedStyles } from '@/components/ui';
import colors from '@/constants/colors';

const palette = colors.light;

export default function SignUpScreen() {
  const { signUp, errors, fetchStatus } = useSignUp();
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [verificationSent, setVerificationSent] = useState(false);
  const [message, setMessage] = useState('');
  const busy = fetchStatus === 'fetching';

  async function startSignUp() {
    setMessage('');
    const result = await signUp.password({ emailAddress: emailAddress.trim(), password });
    if (result.error) {
      setMessage(result.error.message || 'We could not create your account yet.');
      return;
    }
    if (fullName.trim()) {
      const [firstName, ...rest] = fullName.trim().split(/\s+/);
      await signUp.update({ firstName, lastName: rest.join(' ') || undefined });
    }
    const verification = await signUp.verifications.sendEmailCode();
    if (verification.error) {
      setMessage(verification.error.message || 'We could not send the verification code.');
      return;
    }
    setVerificationSent(true);
  }

  async function verify() {
    setMessage('');
    const result = await signUp.verifications.verifyEmailCode({ code: code.trim() });
    if (result.error) {
      setMessage(result.error.message || 'That code is not valid. Try again.');
      return;
    }
    if (signUp.status === 'complete') {
      await signUp.finalize({
        navigate: ({ decorateUrl }) => router.replace(decorateUrl('/') as Href),
      });
    } else {
      setMessage('Your account still needs one more step before it can open.');
    }
  }

  return (
    <KeyboardAwareScrollViewCompat contentContainerStyle={styles.content}>
      <View style={styles.brand}><BrandLockup /></View>
      <View style={styles.hero}>
        <View style={styles.icon}><Ionicons name="sparkles-outline" size={22} color={palette.accent} /></View>
        <Text style={styles.eyebrow}>{verificationSent ? 'VERIFY YOUR EMAIL' : 'JOIN AFRO NEXUS'}</Text>
        <Text style={styles.title}>{verificationSent ? 'One last step.' : 'Build your money home.'}</Text>
        <Text style={styles.subtitle}>{verificationSent ? `We sent a code to ${emailAddress}. Enter it below to activate your account.` : 'Create a secure account and get your own unique AfroNexus User ID for sending and receiving money.'}</Text>
      </View>
      <View style={styles.form}>
        {!verificationSent ? (
          <>
            <Text style={styles.label}>Full name</Text>
            <TextInput testID="input-sign-up-name" value={fullName} onChangeText={setFullName} placeholder="Your name" placeholderTextColor={palette.mutedForeground} style={styles.input} />
            <Text style={styles.label}>Email address</Text>
            <TextInput testID="input-sign-up-email" autoCapitalize="none" keyboardType="email-address" value={emailAddress} onChangeText={setEmailAddress} placeholder="you@example.com" placeholderTextColor={palette.mutedForeground} style={styles.input} />
            <Text style={styles.label}>Password</Text>
            <TextInput testID="input-sign-up-password" secureTextEntry value={password} onChangeText={setPassword} placeholder="At least 8 characters" placeholderTextColor={palette.mutedForeground} style={styles.input} />
            {errors?.fields?.password?.message ? <Text style={styles.error}>{errors.fields.password.message}</Text> : null}
            <View nativeID="clerk-captcha" />
            <Pressable testID="button-sign-up" disabled={!emailAddress || !password || busy} onPress={() => void startSignUp()} style={({ pressed }) => [styles.primaryButton, (!emailAddress || !password || busy) && styles.disabled, pressed && sharedStyles.pressed]}>
              <Text style={styles.primaryText}>{busy ? 'Creating account…' : 'Create account'}</Text>
              <Ionicons name="arrow-forward" size={17} color={palette.ink} />
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.label}>Email verification code</Text>
            <TextInput testID="input-verification-code" keyboardType="number-pad" value={code} onChangeText={setCode} placeholder="Enter 6-digit code" placeholderTextColor={palette.mutedForeground} style={styles.input} />
            <Pressable testID="button-verify-email" disabled={!code || busy} onPress={() => void verify()} style={({ pressed }) => [styles.primaryButton, (!code || busy) && styles.disabled, pressed && sharedStyles.pressed]}>
              <Text style={styles.primaryText}>{busy ? 'Verifying…' : 'Verify and open AfroNexus'}</Text>
              <Ionicons name="checkmark" size={17} color={palette.ink} />
            </Pressable>
            <Pressable disabled={busy} onPress={() => void signUp.verifications.sendEmailCode()}><Text style={styles.resend}>Send me a new code</Text></Pressable>
          </>
        )}
        {message ? <Text style={styles.error}>{message}</Text> : null}
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account?</Text>
        <Link href={"/(auth)/sign-in" as Href} asChild><Pressable><Text style={styles.link}>Sign in</Text></Pressable></Link>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 44, paddingBottom: 30, backgroundColor: palette.background },
  brand: { alignItems: 'center', marginBottom: 46 },
  hero: { gap: 9, marginBottom: 25 },
  icon: { width: 45, height: 45, borderRadius: 15, backgroundColor: `${palette.accent}18`, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  eyebrow: { fontFamily: 'Inter_600SemiBold', fontSize: 10, letterSpacing: 1.8, color: palette.accent },
  title: { fontFamily: 'Inter_700Bold', fontSize: 29, lineHeight: 34, color: palette.foreground },
  subtitle: { fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 20, color: palette.mutedForeground, maxWidth: 340 },
  form: { gap: 10 },
  label: { fontFamily: 'Inter_600SemiBold', fontSize: 11, color: palette.mutedForeground, marginTop: 4 },
  input: { borderWidth: 1, borderColor: palette.input, borderRadius: 14, paddingHorizontal: 15, paddingVertical: 14, color: palette.foreground, backgroundColor: palette.secondary, fontFamily: 'Inter_400Regular', fontSize: 15 },
  primaryButton: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: palette.tint, borderRadius: 15, paddingVertical: 16, marginTop: 8 },
  primaryText: { fontFamily: 'Inter_700Bold', fontSize: 13, color: palette.ink },
  disabled: { opacity: 0.42 },
  error: { fontFamily: 'Inter_500Medium', fontSize: 11, lineHeight: 16, color: palette.red },
  resend: { fontFamily: 'Inter_600SemiBold', textAlign: 'center', fontSize: 12, color: palette.tint, paddingVertical: 10 },
  footer: { flexDirection: 'row', justifyContent: 'center', gap: 5, marginTop: 'auto', paddingTop: 28 },
  footerText: { fontFamily: 'Inter_400Regular', fontSize: 12, color: palette.mutedForeground },
  link: { fontFamily: 'Inter_700Bold', fontSize: 12, color: palette.tint },
});