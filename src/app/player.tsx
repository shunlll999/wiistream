import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ArtScrim, Artwork } from '@/components/stream/artwork';
import { Icon } from '@/components/stream/icon';
import { IconButton, PlayFab, ProgressBar, Screen, SectionTitle, T, TimeRow, Toast, TrackRow } from '@/components/stream/ui';
import { Colors, Spacing } from '@/constants/theme';
import { usePlayer } from '@/store/player';

const C = Colors.dark;

export default function PlayerScreen() {
  const p = usePlayer();
  const [toast, setToast] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(null);
  const liked = !!p.liked[p.track.id];

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const addToPlaylist = () => {
    setToast(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(false), 1600);
  };

  const suggestions = p.queue.filter((t) => t.id !== p.track.id).slice(0, 3);

  return (
    <Screen
      background={
        <View style={styles.bg}>
          <Artwork art={p.track.art} fill radius={0} glowY={25} style={{ opacity: 0.55 }} />
          <ArtScrim from={0.15} />
        </View>
      }>
      <View style={styles.top}>
        <IconButton name="chevron-down" onPress={() => router.back()} />
        <View style={styles.grabber} />
        <IconButton name="ellipsis-horizontal" />
      </View>

      <View style={styles.cover}>
        <Artwork art={p.track.art} size={190} circle glowY={30} style={styles.coverArt} />
      </View>

      <T variant="h1" style={styles.center}>
        {p.track.title}
      </T>
      <Pressable onPress={() => router.push({ pathname: '/artist/[id]', params: { id: 'one-republic' } })}>
        <T variant="body" tone="muted" style={styles.center}>
          {p.track.artist}
        </T>
      </Pressable>
      <T variant="tiny" tone="accent" style={[styles.center, { marginTop: Spacing.three }]}>
        It is a long established fact that a reader
      </T>

      <View style={styles.actions}>
        <IconButton name="share-social-outline" size={20} />
        <IconButton name="add" size={24} onPress={addToPlaylist} />
        <IconButton name={liked ? 'heart' : 'heart-outline'} size={22} active={liked} onPress={() => p.toggleLike()} />
        <IconButton name="download-outline" size={20} />
      </View>

      <ProgressBar ratio={p.position / p.track.duration} onSeek={p.seek} />
      <TimeRow position={p.position} duration={p.track.duration} />

      <View style={styles.controls}>
        <IconButton name="shuffle" size={20} active={p.shuffle} onPress={p.toggleShuffle} color={p.shuffle ? C.accent : C.text} />
        <IconButton name="play-skip-back" size={24} onPress={p.prev} />
        <PlayFab playing={p.isPlaying} onPress={p.toggle} size={64} />
        <IconButton name="play-skip-forward" size={24} onPress={p.next} />
        <IconButton name="repeat" size={20} active={p.repeat} onPress={p.toggleRepeat} color={p.repeat ? C.accent : C.text} />
      </View>

      <View style={styles.shortcuts}>
        <Shortcut icon="document-text-outline" label="Lyrics" onPress={() => router.push('/lyrics')} />
        <Shortcut icon="options-outline" label="Equalizer" onPress={() => router.push('/equalizer')} />
        <Shortcut icon="chatbubble-outline" label="Comments" onPress={() => router.push({ pathname: '/track/[id]', params: { id: p.track.id } })} />
      </View>

      <SectionTitle>Suggestion</SectionTitle>
      {suggestions.map((t, i) => (
        <TrackRow key={t.id} track={t} index={i} onPress={() => p.play(t.id)} />
      ))}

      <Toast visible={toast} message="Add this song to My Playlist" />
    </Screen>
  );
}

function Shortcut({ icon, label, onPress }: { icon: React.ComponentProps<typeof Icon>['name']; label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.shortcut, pressed && { opacity: 0.7 }]}>
      <Icon name={icon} size={18} color={C.accent} />
      <T variant="tiny" tone="muted">
        {label}
      </T>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bg: { position: 'absolute', top: 0, left: 0, right: 0, height: 520 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Spacing.three },
  grabber: { width: 36, height: 4, borderRadius: 2, backgroundColor: C.border },
  cover: { alignItems: 'center', marginVertical: Spacing.four },
  coverArt: { borderWidth: 6, borderColor: 'rgba(255,255,255,0.08)' },
  center: { textAlign: 'center' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: Spacing.four, marginVertical: Spacing.four },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Spacing.three },
  shortcuts: { flexDirection: 'row', justifyContent: 'space-around', marginTop: Spacing.four, paddingVertical: Spacing.three, borderRadius: 8, backgroundColor: C.backgroundElement },
  shortcut: { alignItems: 'center', gap: Spacing.one },
});
