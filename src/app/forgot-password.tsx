import { router } from 'expo-router';

import { PrimaryButton, Screen, ScreenHeader, T, TextField } from '@/components/stream/ui';
import { Spacing } from '@/constants/theme';

export default function ForgotPasswordScreen() {
  return (
    <Screen>
      <ScreenHeader />
      <T variant="h2">Forgot Password?</T>
      <T variant="caption" tone="muted" style={{ marginTop: Spacing.two, marginBottom: Spacing.four }}>
        If you need help resetting your password, we can help by sending you a link to reset it.
      </T>
      <TextField icon="lock-closed-outline" placeholder="Password" secure />
      <TextField icon="lock-closed-outline" placeholder="Confirm Password" secure />
      <PrimaryButton label="Change password" onPress={() => router.replace('/sign-in')} style={{ marginTop: Spacing.five }} />
    </Screen>
  );
}
