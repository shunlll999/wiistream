import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { goBack, T, TextField } from '@/components/stream/ui';
import { Colors, Spacing } from '@/constants/theme';

const C = Colors.dark;

export default function CreatePlaylistDialog() {
  const [name, setName] = useState('');

  return (
    <View style={styles.backdrop}>
      <Pressable style={StyleSheet.absoluteFill} onPress={goBack} />
      <View style={styles.dialog}>
        <T variant="button" style={styles.title}>
          Create playlist
        </T>
        <View style={styles.inputWrap}>
          <TextField placeholder="Enter your playlist name" value={name} onChangeText={setName} autoFocus />
        </View>
        <View style={styles.actions}>
          <Pressable style={styles.action} onPress={goBack}>
            <T variant="body" tone="muted">
              Cancel
            </T>
          </Pressable>
          <View style={styles.divider} />
          <Pressable style={styles.action} onPress={() => router.back()} disabled={!name.trim()}>
            <T variant="body" tone={name.trim() ? 'accent' : 'muted'} style={{ fontWeight: '800' }}>
              OK
            </T>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(5,3,16,0.75)', alignItems: 'center', justifyContent: 'center', padding: Spacing.four },
  dialog: { width: '100%', maxWidth: 320, borderRadius: 8, backgroundColor: C.backgroundElement, overflow: 'hidden' },
  title: { textAlign: 'center', paddingTop: Spacing.four },
  inputWrap: { padding: Spacing.three },
  actions: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: C.border },
  action: { flex: 1, alignItems: 'center', justifyContent: 'center', height: 44 },
  divider: { width: 1, backgroundColor: C.border },
});
