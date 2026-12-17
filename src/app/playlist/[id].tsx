import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ArtScrim, Artwork } from '@/components/stream/artwork';
import { IconButton, PlayFab, Screen, ScreenHeader, T, TrackList } from '@/components/stream/ui';
import { Spacing } from '@/constants/theme';
import { getPlaylist, tracksByIds } from '@/data/mock';
import { router } from 'expo-router';
import { usePlayer } from '@/store/player';

export default function PlaylistScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const playlist = getPlaylist(id);
  const player = usePlayer();
  const tracks = tracksByIds(playlist.trackIds);

  const playAll = () => {
    player.play(tracks[0].id, tracks);
    router.push('/player');
  };

  return (
    <Screen
      background={
        <View style={styles.hero}>
          <Artwork art={playlist.art} fill radius={0} glowX={55} glowY={30} />
          <ArtScrim from={0.35} />
        </View>
      }>
      <ScreenHeader right={<IconButton name="shuffle" />} />
      <View style={styles.spacer} />
      <View style={styles.titleRow}>
        <View style={{ flex: 1 }}>
          <T variant="h1">{playlist.title}</T>
          <T variant="caption" tone="muted">
            {playlist.subtitle}
          </T>
        </View>
        <PlayFab playing={false} onPress={playAll} size={56} />
      </View>
      <T variant="caption" tone="muted" numberOfLines={4} style={styles.desc}>
        {playlist.description}
      </T>
      <TrackList ids={playlist.trackIds} numbered />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { position: 'absolute', top: 0, left: 0, right: 0, height: 440 },
  spacer: { height: 200 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  desc: { marginVertical: Spacing.three, lineHeight: 18 },
});
