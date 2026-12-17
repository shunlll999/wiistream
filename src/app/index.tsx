import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ArtScrim, Artwork } from '@/components/stream/artwork';
import { PrimaryButton, Screen, T } from '@/components/stream/ui';
import { Spacing } from '@/constants/theme';

export default function WelcomeScreen() {
  return (
    <Screen
      scroll={false}
      padded={false}
      edges={{ top: false }}
      background={
        <View style={styles.hero}>
          <Artwork art="neon" fill glowX={70} glowY={30} radius={0} />
          <ArtScrim from={0.3} />
        </View>
      }
      contentStyle={styles.content}>
      <View style={styles.dots}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
      <T variant="display">{'WELCOME TO\nWIISTREAM'}</T>
      <T variant="body" tone="muted" style={styles.copy}>
        Stream your favourite songs, radio and playlists — all in one place. Save your picks and pick up right where you left off.
      </T>
      <PrimaryButton label="Get started" onPress={() => router.push('/sign-in')} style={styles.cta} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { position: 'absolute', top: 0, left: 0, right: 0, bottom: '30%' },
  content: { flex: 1, justifyContent: 'flex-end', paddingHorizontal: Spacing.four, paddingBottom: Spacing.five },
  dots: { flexDirection: 'row', gap: Spacing.one, marginBottom: Spacing.three },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#3A3466' },
  dotActive: { backgroundColor: '#C6F432', width: 18 },
  copy: { marginTop: Spacing.two, maxWidth: 300 },
  cta: { marginTop: Spacing.four },
});
