import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/stream/icon';
import { PrimaryButton, Screen, ScreenHeader, T } from '@/components/stream/ui';
import { Colors, Spacing } from '@/constants/theme';

const C = Colors.dark;
const LENGTH = 4;
const KEYS = [
  ['1', ''],
  ['2', 'ABC'],
  ['3', 'DEF'],
  ['4', 'GHI'],
  ['5', 'JKL'],
  ['6', 'MNO'],
  ['7', 'PQRS'],
  ['8', 'TUV'],
  ['9', 'WXYZ'],
] as const;

export default function VerifyPhoneScreen() {
  const [code, setCode] = useState('');
  const press = (d: string) => setCode((c) => (c.length < LENGTH ? c + d : c));
  const back = () => setCode((c) => c.slice(0, -1));

  return (
    <Screen scroll={false}>
      <ScreenHeader />
      <T variant="h2">{'Verify phone\nnumber'}</T>

      <View style={styles.digits}>
        {Array.from({ length: LENGTH }).map((_, i) => (
          <View key={i} style={[styles.digit, i === code.length && styles.digitActive]}>
            <T variant="display" tone="accent">
              {code[i] ?? ''}
            </T>
          </View>
        ))}
      </View>

      <PrimaryButton
        label="Continue"
        disabled={code.length < LENGTH}
        onPress={() => router.replace('/home')}
        style={styles.cta}
      />
      <T variant="tiny" tone="accent" style={styles.resend}>
        Resent Code
      </T>

      <View style={styles.pad}>
        {KEYS.map(([d, sub]) => (
          <Key key={d} label={d} sub={sub} onPress={() => press(d)} />
        ))}
        <View style={styles.keySpacer} />
        <Key label="0" onPress={() => press('0')} />
        <Pressable onPress={back} style={({ pressed }) => [styles.key, styles.keyDark, pressed && { opacity: 0.6 }]}>
          <Icon name="backspace-outline" size={20} />
        </Pressable>
      </View>
    </Screen>
  );
}

function Key({ label, sub, onPress }: { label: string; sub?: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.key, pressed && { opacity: 0.6 }]}>
      <T variant="h2">{label}</T>
      {sub ? (
        <T variant="tiny" tone="muted" style={{ fontSize: 8 }}>
          {sub}
        </T>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  digits: { flexDirection: 'row', gap: Spacing.four, marginTop: Spacing.five, justifyContent: 'center' },
  digit: { width: 44, height: 56, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: C.border },
  digitActive: { borderBottomColor: C.accent },
  cta: { marginTop: Spacing.five },
  resend: { textAlign: 'center', marginTop: Spacing.three },
  pad: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 'auto' },
  key: { flexBasis: '32%', flexGrow: 1, height: 52, borderRadius: 6, backgroundColor: C.backgroundSelected, alignItems: 'center', justifyContent: 'center' },
  keyDark: { backgroundColor: C.backgroundElement },
  keySpacer: { flexBasis: '32%', flexGrow: 1, height: 52 },
});
