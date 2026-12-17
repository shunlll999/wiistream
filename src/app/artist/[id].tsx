import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ArtScrim, Artwork } from '@/components/stream/artwork';
import { PrimaryButton, Screen, ScreenHeader, SectionTitle, T, TrackList } from '@/components/stream/ui';
import { Spacing } from '@/constants/theme';
import { getArtist, PLAYLISTS, RECENT_ACTIVITY } from '@/data/mock';

export default function ArtistScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const artist = getArtist(id);
  const [following, setFollowing] = useState(false);

  return (
    <Screen
      background={
        <View style={styles.hero}>
          <Artwork art={artist.art} fill radius={0} glowX={60} glowY={35} />
          <ArtScrim from={0.4} />
        </View>
      }>
      <ScreenHeader />
      <View style={{ height: 150 }} />
      <T variant="display">{artist.name}</T>
      <PrimaryButton
        label={following ? 'Following' : 'Follow +'}
        variant={following ? 'ghost' : 'solid'}
        onPress={() => setFollowing((f) => !f)}
        style={styles.follow}
      />

      <View style={styles.stats}>
        <Stat value={String(artist.playlists)} label="Playlist" />
        <Stat value={artist.followers} label="Follower" />
        <Stat value={String(artist.following)} label="Following" />
      </View>

      <T variant="caption" tone="muted" style={{ lineHeight: 18, marginTop: Spacing.three }}>
        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution.
      </T>

      <SectionTitle>Song</SectionTitle>
      <TrackList ids={artist.trackIds} />

      <SectionTitle>Album</SectionTitle>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hrow} contentContainerStyle={styles.hrowContent}>
        {PLAYLISTS.slice(0, 5).map((p) => (
          <Pressable key={p.id} onPress={() => router.push({ pathname: '/playlist/[id]', params: { id: p.id } })}>
            <Artwork art={p.art} size={96} radius={8} />
            <T variant="caption" style={{ marginTop: Spacing.one }} numberOfLines={1}>
              {p.title}
            </T>
          </Pressable>
        ))}
      </ScrollView>

      <SectionTitle>MV</SectionTitle>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hrow} contentContainerStyle={styles.hrowContent}>
        {RECENT_ACTIVITY.slice(0, 4).map((art, i) => (
          <Artwork key={i} art={art} size={150} radius={8} style={{ height: 90 }} glowX={30 + i * 15} />
        ))}
      </ScrollView>
    </Screen>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View>
      <T variant="h2">{value}</T>
      <T variant="tiny" tone="muted">
        {label}
      </T>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { position: 'absolute', top: 0, left: 0, right: 0, height: 420 },
  follow: { height: 30, alignSelf: 'flex-start', marginTop: Spacing.two, paddingHorizontal: Spacing.three },
  stats: { flexDirection: 'row', gap: Spacing.five, marginTop: Spacing.three },
  hrow: { marginHorizontal: -(Spacing.three + Spacing.one) },
  hrowContent: { paddingHorizontal: Spacing.three + Spacing.one, gap: Spacing.three },
});
