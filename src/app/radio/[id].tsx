import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ArtScrim, Artwork } from '@/components/stream/artwork';
import { IconButton, PlayFab, Screen, ScreenHeader, T } from '@/components/stream/ui';
import { Colors, Spacing } from '@/constants/theme';
import { getStation } from '@/data/mock';

const C = Colors.dark;

export default function StationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const station = getStation(id);
  const [playing, setPlaying] = useState(true);

  const info = [
    ['Program', station.title],
    ['Schedule', '9 AM – 11 AM'],
    ['Producer', 'Howard Lawrence'],
    ['Category', 'R&B'],
  ];

  return (
    <Screen
      background={
        <View style={styles.hero}>
          <Artwork art={station.art} fill radius={0} glowX={50} glowY={55} style={{ opacity: 0.8 }} />
          <ArtScrim from={0.3} />
        </View>
      }>
      <ScreenHeader right={<IconButton name="share-outline" />} />
      <View style={{ height: 180 }} />
      <View style={styles.controls}>
        <IconButton name="play-skip-back" size={20} />
        <PlayFab playing={playing} onPress={() => setPlaying((p) => !p)} size={60} />
        <IconButton name="play-skip-forward" size={20} />
      </View>

      <T variant="h1" style={{ marginTop: Spacing.four }}>
        {station.title}
      </T>
      <T variant="caption" tone="muted">
        {station.freq}
      </T>
      <T variant="caption" tone="muted" style={styles.desc}>
        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.
      </T>

      <View style={styles.info}>
        {info.map(([k, v]) => (
          <View key={k} style={styles.infoRow}>
            <T variant="caption" tone="muted" style={{ width: 80 }}>
              {k}
            </T>
            <T variant="caption">{v}</T>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { position: 'absolute', top: 0, left: 0, right: 0, height: 420 },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.five },
  desc: { marginTop: Spacing.three, lineHeight: 18 },
  info: { marginTop: Spacing.four, gap: Spacing.two, borderTopWidth: 1, borderTopColor: C.border, paddingTop: Spacing.three },
  infoRow: { flexDirection: 'row' },
});
