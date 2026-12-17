import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Artwork } from '@/components/stream/artwork';
import { MenuRow, PrimaryButton, Screen, SectionTitle, T } from '@/components/stream/ui';
import { Colors, Spacing } from '@/constants/theme';
import { RECENT_ACTIVITY } from '@/data/mock';

const C = Colors.dark;

export default function AccountScreen() {
  return (
    <Screen tabs>
      <T variant="display">Account</T>

      <View style={styles.profile}>
        <Artwork art="rose" size={72} radius={8} glowY={35} />
        <View style={styles.stats}>
          <Stat value="22" label="Playlist" />
          <Stat value="360 K" label="Follower" />
          <Stat value="56" label="Following" />
        </View>
      </View>
      <PrimaryButton label="Edit" variant="ghost" style={styles.edit} />

      <SectionTitle>Library</SectionTitle>
      <MenuRow icon="musical-notes-outline" label="My playlist" onPress={() => router.push('/playlists')} />
      <MenuRow icon="disc-outline" label="Album" />
      <MenuRow icon="videocam-outline" label="MV" />
      <MenuRow icon="person-outline" label="Artist" />
      <MenuRow icon="download-outline" label="Download" />
      <MenuRow icon="musical-note-outline" label="Equalizer" onPress={() => router.push('/equalizer')} />

      <SectionTitle>Recent activity</SectionTitle>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.hrow}
        contentContainerStyle={styles.hrowContent}>
        {RECENT_ACTIVITY.map((art, i) => (
          <Artwork key={i} art={art} size={88} radius={8} glowX={30 + i * 8} />
        ))}
      </ScrollView>

      <PrimaryButton label="Sign out" variant="ghost" onPress={() => router.replace('/')} style={{ marginTop: Spacing.five }} />
    </Screen>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <T variant="h3">{value}</T>
      <T variant="tiny" tone="muted">
        {label}
      </T>
    </View>
  );
}

const styles = StyleSheet.create({
  profile: { flexDirection: 'row', alignItems: 'center', gap: Spacing.four, marginTop: Spacing.four },
  stats: { flex: 1, flexDirection: 'row', justifyContent: 'space-around' },
  edit: { height: 28, alignSelf: 'flex-start', marginTop: Spacing.two, backgroundColor: C.backgroundElement, borderWidth: 0, paddingHorizontal: Spacing.four },
  hrow: { marginHorizontal: -(Spacing.three + Spacing.one) },
  hrowContent: { paddingHorizontal: Spacing.three + Spacing.one, gap: Spacing.two },
});
