import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Artwork } from '@/components/stream/artwork';
import { Screen, SearchBar, SectionTitle, T } from '@/components/stream/ui';
import { Spacing } from '@/constants/theme';
import { GENRES } from '@/data/mock';

export default function ExploreScreen() {
  return (
    <Screen tabs>
      <T variant="h1" style={{ marginBottom: Spacing.three }}>
        Explore
      </T>
      <SearchBar editable={false} onPress={() => router.push('/search')} />

      <SectionTitle>Browse all</SectionTitle>
      <View style={styles.grid}>
        {GENRES.map((g, i) => (
          <Pressable
            key={g.id}
            onPress={() => router.push({ pathname: '/genre/[id]', params: { id: g.id } })}
            style={({ pressed }) => [styles.cell, pressed && { opacity: 0.7 }]}>
            <Artwork art={g.art} fill radius={10} glowX={20 + i * 12} glowY={30} />
            <T variant="h2" style={styles.cellTitle}>
              {g.title}
            </T>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.three },
  cell: { flexBasis: '47%', flexGrow: 1, height: 96, borderRadius: 10, overflow: 'hidden', padding: Spacing.three, justifyContent: 'flex-end' },
  cellTitle: { textShadowColor: 'rgba(0,0,0,0.4)', textShadowRadius: 6 },
});
