import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Artwork } from '@/components/stream/artwork';
import { StationCard } from '@/components/stream/cards';
import { Icon } from '@/components/stream/icon';
import { Screen, SectionTitle, T } from '@/components/stream/ui';
import { Colors, Spacing } from '@/constants/theme';
import { STATIONS } from '@/data/mock';

export default function RadioScreen() {
  return (
    <Screen tabs>
      <T variant="display">Radio</T>

      <SectionTitle>Geez Radio Weekly</SectionTitle>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.hrow}
        contentContainerStyle={styles.hrowContent}>
        {STATIONS.map((s) => (
          <StationCard key={s.id} station={s} width={240} />
        ))}
      </ScrollView>

      <SectionTitle>Popular</SectionTitle>
      <View style={{ gap: Spacing.three }}>
        {STATIONS.map((s) => (
          <Pressable
            key={s.id}
            onPress={() => router.push({ pathname: '/radio/[id]', params: { id: s.id } })}
            style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}>
            <Artwork art={s.art} size={64} radius={6} glowY={50} />
            <View style={{ flex: 1 }}>
              <T variant="h3" numberOfLines={1}>
                {s.title}
              </T>
              <T variant="caption" tone="muted" numberOfLines={2}>
                {s.subtitle}
              </T>
            </View>
            <Icon name="play-circle" size={28} color={Colors.dark.accent} />
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hrow: { marginHorizontal: -(Spacing.three + Spacing.one) },
  hrowContent: { paddingHorizontal: Spacing.three + Spacing.one, gap: Spacing.three },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
});
