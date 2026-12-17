import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Artwork } from '@/components/stream/artwork';
import { PlaylistCard, StationCard } from '@/components/stream/cards';
import { IconButton, Screen, SearchBar, SectionTitle, T, TrackList } from '@/components/stream/ui';
import { Spacing } from '@/constants/theme';
import { PLAYLISTS, RECENT_ACTIVITY, STATIONS } from '@/data/mock';

export default function HomeScreen() {
  return (
    <Screen tabs>
      <View style={styles.top}>
        <View style={{ flex: 1 }}>
          <T variant="caption" tone="muted">
            Good evening
          </T>
          <T variant="h1">What do you want to hear?</T>
        </View>
        <IconButton name="notifications-outline" />
      </View>

      <SearchBar editable={false} onPress={() => router.push('/search')} />

      <SectionTitle action="See all" onAction={() => router.push('/explore')}>
        Popular playlists
      </SectionTitle>
      <HRow>
        {PLAYLISTS.slice(0, 6).map((p) => (
          <PlaylistCard key={p.id} playlist={p} />
        ))}
      </HRow>

      <SectionTitle>Suggestion</SectionTitle>
      <TrackList ids={['t5', 't6', 't7', 't8', 't9']} />

      <SectionTitle action="See all" onAction={() => router.push('/radio')}>
        Radio
      </SectionTitle>
      <HRow>
        {STATIONS.map((s) => (
          <StationCard key={s.id} station={s} />
        ))}
      </HRow>

      <SectionTitle>Recent activity</SectionTitle>
      <HRow>
        {RECENT_ACTIVITY.map((art, i) => (
          <Artwork key={i} art={art} size={88} radius={8} glowX={30 + i * 8} />
        ))}
      </HRow>
    </Screen>
  );
}

function HRow({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.hrow}
      contentContainerStyle={styles.hrowContent}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.three, marginBottom: Spacing.three },
  hrow: { marginHorizontal: -(Spacing.three + Spacing.one) },
  hrowContent: { paddingHorizontal: Spacing.three + Spacing.one, gap: Spacing.three },
});
