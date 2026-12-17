import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ArtScrim, Artwork } from '@/components/stream/artwork';
import { Icon } from '@/components/stream/icon';
import { IconButton, PlayFab, Screen, ScreenHeader, SectionTitle, T, TextField, TrackList } from '@/components/stream/ui';
import { Colors, Spacing } from '@/constants/theme';
import { COMMENTS, getTrack } from '@/data/mock';
import { usePlayer } from '@/store/player';

const C = Colors.dark;

export default function TrackDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const track = getTrack(id);
  const p = usePlayer();
  const [expanded, setExpanded] = useState(true);
  const liked = !!p.liked[track.id];

  const info = [
    ['Album', track.album],
    ['Artist', track.artist],
    ['Musician', 'Howard Lawrence'],
    ['Category', 'R&B'],
  ];

  return (
    <Screen
      background={
        <View style={styles.hero}>
          <Artwork art={track.art} fill radius={0} glowY={40} />
          <ArtScrim from={0.5} />
        </View>
      }>
      <ScreenHeader right={<IconButton name="share-outline" />} />
      <View style={styles.heroSpace}>
        <PlayFab
          playing={p.isPlaying && p.track.id === track.id}
          onPress={() => (p.track.id === track.id ? p.toggle() : p.play(track.id))}
          size={56}
        />
      </View>

      <View style={styles.titleRow}>
        <View style={{ flex: 1 }}>
          <T variant="h2">{track.title}</T>
          <T variant="caption" tone="muted">
            {track.artist}
          </T>
        </View>
        <Pressable onPress={() => p.toggleLike(track.id)} style={styles.likes} hitSlop={10}>
          <Icon name={liked ? 'heart' : 'heart-outline'} size={18} color={C.accent} />
          <T variant="caption">{liked ? '350 K+1' : '350 K'}</T>
        </Pressable>
      </View>

      {expanded ? (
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
      ) : null}
      <Pressable onPress={() => setExpanded((e) => !e)} hitSlop={10}>
        <T variant="tiny" tone="accent" style={{ marginTop: Spacing.two }}>
          {expanded ? 'Show Less ^' : 'Show More v'}
        </T>
      </Pressable>

      <SectionTitle>Suggestion</SectionTitle>
      <TrackList ids={['t5', 't6', 't7', 't8', 't9']} />

      <SectionTitle>Comment</SectionTitle>
      <TextField placeholder="Add your comment" icon="chatbubble-ellipses-outline" />
      <View style={{ gap: Spacing.three, marginTop: Spacing.three }}>
        {COMMENTS.map((c) => (
          <View key={c.id} style={styles.comment}>
            <Artwork art={c.art} size={36} circle />
            <View style={{ flex: 1 }}>
              <View style={styles.commentHead}>
                <T variant="caption" style={{ fontWeight: '700' }}>
                  {c.user}
                </T>
                <T variant="tiny" tone="muted">
                  {c.time}
                </T>
              </View>
              <T variant="caption" tone="muted">
                {c.text}
              </T>
            </View>
            <View style={styles.commentActions}>
              <Icon name="thumbs-up-outline" size={14} color={C.accent} />
              <T variant="tiny" tone="muted">
                {c.likes}
              </T>
              <Icon name="thumbs-down-outline" size={14} color={C.textSecondary} />
            </View>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { position: 'absolute', top: 0, left: 0, right: 0, height: 320 },
  heroSpace: { height: 130, alignItems: 'center', justifyContent: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  likes: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one },
  info: { marginTop: Spacing.three, gap: Spacing.one + 2 },
  infoRow: { flexDirection: 'row' },
  comment: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two + 4 },
  commentHead: { flexDirection: 'row', gap: Spacing.two, alignItems: 'baseline' },
  commentActions: { flexDirection: 'row', alignItems: 'center', gap: Spacing.one + 2 },
});
