import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Artwork } from '@/components/stream/artwork';
import { IconButton, PrimaryButton, Screen, ScreenHeader, SearchBar, T } from '@/components/stream/ui';
import { Spacing } from '@/constants/theme';
import { PLAYLISTS } from '@/data/mock';

export default function PlaylistsScreen() {
  const [query, setQuery] = useState('');
  const list = PLAYLISTS.filter((p) => p.title.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <Screen>
      <ScreenHeader title="Playlist" right={<IconButton name="add" size={24} onPress={() => router.push('/create-playlist')} />} />
      <SearchBar value={query} onChangeText={setQuery} />
      <View style={styles.list}>
        {list.map((p) => (
          <Pressable
            key={p.id}
            onPress={() => router.push({ pathname: '/playlist/[id]', params: { id: p.id } })}
            style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}>
            <Artwork art={p.art} size={46} radius={8} />
            <View style={{ flex: 1 }}>
              <T variant="h3">{p.title}</T>
              <T variant="caption" tone="muted">
                {p.trackIds.length} songs
              </T>
            </View>
          </Pressable>
        ))}
      </View>
      <PrimaryButton label="Create playlist" variant="ghost" onPress={() => router.push('/create-playlist')} style={{ marginTop: Spacing.four }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { marginTop: Spacing.three, gap: Spacing.one },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.two },
});
