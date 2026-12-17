import { StyleSheet, View } from 'react-native';

import { ArtScrim, Artwork } from '@/components/stream/artwork';
import { PlayFab, ProgressBar, Screen, ScreenHeader, T, TimeRow } from '@/components/stream/ui';
import { Spacing } from '@/constants/theme';
import { LYRICS } from '@/data/mock';
import { usePlayer } from '@/store/player';

export default function LyricsScreen() {
  const p = usePlayer();
  // UI-only: highlight a line based on playback position.
  const active = Math.floor(p.position / 4) % LYRICS.length;

  return (
    <Screen
      scroll={false}
      background={
        <View style={StyleSheet.absoluteFill}>
          <Artwork art={p.track.art} fill radius={0} glowY={20} style={{ opacity: 0.45 }} />
          <ArtScrim from={0} />
        </View>
      }>
      <ScreenHeader title="Lyrics" />
      <View style={styles.lines}>
        {LYRICS.map((line, i) => (
          <T
            key={i}
            variant="h3"
            tone={i === active ? 'accent' : 'muted'}
            style={[styles.line, i !== active && { fontWeight: '500', fontSize: 14 }]}>
            {line || ' '}
          </T>
        ))}
      </View>
      <ProgressBar ratio={p.position / p.track.duration} onSeek={p.seek} />
      <TimeRow position={p.position} duration={p.track.duration} />
      <View style={styles.play}>
        <PlayFab playing={p.isPlaying} onPress={p.toggle} size={56} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  lines: { flex: 1, overflow: 'hidden', justifyContent: 'center', gap: Spacing.one },
  line: { textAlign: 'center' },
  play: { alignItems: 'center', marginTop: Spacing.three },
});
