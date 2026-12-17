import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { usePlayer } from '@/store/player';

import { Artwork } from './artwork';
import { Icon } from './icon';
import { MINI_PLAYER_HEIGHT, T, useTabInset } from './ui';

const C = Colors.dark;

/** Floating lime mini player that sits above the tab bar. */
export function MiniPlayer() {
  const p = usePlayer();
  const { bar } = useTabInset();
  return (
    <Pressable onPress={() => router.push('/player')} style={[styles.wrap, { bottom: bar }]}>
      <Artwork art={p.track.art} size={36} circle />
      <View style={styles.meta}>
        <T variant="h3" tone="onAccent" numberOfLines={1}>
          {p.track.title}
        </T>
        <T variant="tiny" tone="onAccent" numberOfLines={1} style={{ opacity: 0.7 }}>
          {p.track.artist}
        </T>
      </View>
      <Pressable hitSlop={8} onPress={p.prev}>
        <Icon name="play-skip-back" size={18} color={C.accentText} />
      </Pressable>
      <Pressable hitSlop={8} onPress={p.toggle} style={styles.play}>
        <Icon name={p.isPlaying ? 'pause' : 'play'} size={18} color={C.accent} />
      </Pressable>
      <Pressable hitSlop={8} onPress={p.next}>
        <Icon name="play-skip-forward" size={18} color={C.accentText} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: MINI_PLAYER_HEIGHT - 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    backgroundColor: C.accent,
  },
  meta: { flex: 1 },
  play: { width: 30, height: 30, borderRadius: 15, backgroundColor: C.accentText, alignItems: 'center', justifyContent: 'center' },
});
