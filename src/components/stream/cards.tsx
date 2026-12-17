import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import type { Playlist, Station } from '@/data/mock';

import { Artwork } from './artwork';
import { Icon } from './icon';
import { T } from './ui';

const C = Colors.dark;

export function PlaylistCard({ playlist, size = 140 }: { playlist: Playlist; size?: number }) {
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/playlist/[id]', params: { id: playlist.id } })}
      style={({ pressed }) => [{ width: size }, pressed && { opacity: 0.7 }]}>
      <Artwork art={playlist.art} size={size} radius={10}>
        <View style={styles.badge}>
          <Icon name="play" size={10} color={C.accentText} />
        </View>
      </Artwork>
      <T variant="h3" numberOfLines={1} style={styles.title}>
        {playlist.title}
      </T>
      <T variant="caption" tone="muted" numberOfLines={1}>
        {playlist.subtitle}
      </T>
    </Pressable>
  );
}

export function StationCard({ station, width = 200 }: { station: Station; width?: number }) {
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/radio/[id]', params: { id: station.id } })}
      style={({ pressed }) => [{ width }, pressed && { opacity: 0.7 }]}>
      <Artwork art={station.art} size={width} radius={10} style={{ height: width * 0.62 }} glowY={55} />
      <T variant="h3" numberOfLines={1} style={styles.title}>
        {station.title}
      </T>
      <T variant="caption" tone="muted" numberOfLines={1}>
        {station.freq}
      </T>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: Spacing.two },
  badge: {
    position: 'absolute',
    right: Spacing.two,
    bottom: Spacing.two,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: C.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
