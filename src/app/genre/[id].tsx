import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Artwork } from '@/components/stream/artwork';
import { Icon } from '@/components/stream/icon';
import { Screen, ScreenHeader, T } from '@/components/stream/ui';
import { Colors, Spacing } from '@/constants/theme';
import { getGenre, getPlaylist } from '@/data/mock';

export default function GenreScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const genre = getGenre(id);

  return (
    <Screen>
      <ScreenHeader title={genre.title} />
      <View style={styles.grid}>
        {genre.playlistIds.map((pid, i) => {
          const p = getPlaylist(pid);
          return (
            <Pressable
              key={pid + i}
              onPress={() => router.push({ pathname: '/playlist/[id]', params: { id: p.id } })}
              style={({ pressed }) => [styles.cell, pressed && { opacity: 0.7 }]}>
              <Artwork art={p.art} fill radius={8} glowX={25 + (i % 3) * 25} />
              <View style={styles.play}>
                <Icon name="play" size={10} color={Colors.dark.accentText} />
              </View>
              <T variant="h3" style={styles.label} numberOfLines={2}>
                {p.title}
              </T>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.three },
  cell: { flexBasis: '47%', flexGrow: 1, aspectRatio: 1, borderRadius: 8, overflow: 'hidden', justifyContent: 'flex-end', padding: Spacing.two + 2 },
  label: { textShadowColor: 'rgba(0,0,0,0.5)', textShadowRadius: 6, maxWidth: '80%' },
  play: { position: 'absolute', right: Spacing.two, bottom: Spacing.two, width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.dark.accent, alignItems: 'center', justifyContent: 'center' },
});
