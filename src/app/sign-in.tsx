import { Link, router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Artwork } from '@/components/stream/artwork';
import { IconButton, PrimaryButton, Screen, T, TextField } from '@/components/stream/ui';
import { Spacing } from '@/constants/theme';

const SOCIAL = [
  { icon: 'logo-facebook', color: '#1877F2' },
  { icon: 'logo-google', color: '#EA4335' },
  { icon: 'logo-twitter', color: '#1DA1F2' },
] as const;

export default function SignInScreen() {
  return (
    <Screen
      background={<Artwork art="smoke" fill radius={0} glowY={45} style={{ opacity: 0.45 }} />}
      contentStyle={styles.content}>
      <T variant="h1" style={styles.title}>
        SIGN IN
      </T>
      <TextField icon="at" placeholder="E-Mail" keyboardType="email-address" />
      <TextField icon="lock-closed-outline" placeholder="Password" secure />
      <Link href="/forgot-password" style={styles.forgot}>
        <T variant="caption" tone="muted">
          Forgot Password ?
        </T>
      </Link>

      <PrimaryButton label="Sign in" onPress={() => router.push('/verify-phone')} style={styles.cta} />

      <T variant="tiny" tone="muted" style={styles.or}>
        Or connect with
      </T>
      <View style={styles.social}>
        {SOCIAL.map((s) => (
          <View key={s.icon} style={[styles.socialBtn, { backgroundColor: s.color }]}>
            <IconButton name={s.icon} size={16} color="#fff" />
          </View>
        ))}
      </View>

      <T variant="caption" tone="muted" style={styles.signUp}>
        Don&apos;t have an account?{' '}
        <T variant="caption" tone="accent" style={{ fontWeight: '800' }}>
          Sign Up
        </T>
      </T>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 96, paddingHorizontal: Spacing.four },
  title: { marginBottom: Spacing.five, letterSpacing: 1 },
  forgot: { alignSelf: 'flex-end', marginTop: Spacing.three },
  cta: { marginTop: Spacing.five },
  or: { textAlign: 'center', marginTop: Spacing.five },
  social: { flexDirection: 'row', justifyContent: 'center', gap: Spacing.three, marginTop: Spacing.three },
  socialBtn: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  signUp: { textAlign: 'center', marginTop: Spacing.four },
});
