import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Artwork } from '@/components/stream/artwork';
import { Chip, goBack, Screen, SearchBar, SectionTitle, T, TrackRow } from '@/components/stream/ui';
import { Colors, Spacing } from '@/constants/theme';
import { ARTISTS, PLAYLISTS, SEARCH_HISTORY, SEARCH_TABS, TOP_SEARCHING, TRACKS, type SearchTab } from '@/data/mock';

const C = Colors.dark;

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<SearchTab>('All');
  const q = query.trim().toLowerCase();

  const result = useMemo(() => {
    const has = (s: string) => s.toLowerCase().includes(q);
    return {
      tracks: TRACKS.filter((t) => has(t.title) || has(t.artist)),
      artists: ARTISTS.filter((a) => has(a.name)),
      playlists: PLAYLISTS.filter((p) => has(p.title)),
    };
  }, [q]);

  const show = (t: SearchTab) => tab === 'All' || tab === t;
  const empty = !result.tracks.length && !result.artists.length && !result.playlists.length;

  return (
    <Screen>
      <SearchBar value={query} onChangeText={setQuery} onCancel={goBack} autoFocus />

      {!q ? (
        <>
          <SectionTitle>History</SectionTitle>
          <View style={styles.chips}>
            {SEARCH_HISTORY.map((h) => (
              <Chip key={h} label={h} onPress={() => setQuery(h)} />
            ))}
          </View>
          <SectionTitle>Top searching</SectionTitle>
          <View style={styles.chips}>
            {TOP_SEARCHING.map((h) => (
              <Chip key={h} label={h} onPress={() => setQuery(h)} />
            ))}
          </View>
        </>
      ) : (
        <>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs} contentContainerStyle={{ gap: Spacing.four }}>
            {SEARCH_TABS.map((t) => (
              <Pressable key={t} onPress={() => setTab(t)} style={[styles.tab, tab === t && styles.tabActive]}>
                <T variant="body" tone={tab === t ? 'text' : 'muted'} style={{ fontWeight: '700' }}>
                  {t}
                </T>
              </Pressable>
            ))}
          </ScrollView>

          {empty ? (
            <T variant="body" tone="muted" style={{ marginTop: Spacing.five, textAlign: 'center' }}>
              No results for “{query}”
            </T>
          ) : null}

          {show('Artist') && result.artists.length ? (
            <>
              <SectionTitle>Artist</SectionTitle>
              {result.artists.map((a) => (
                <Pressable
                  key={a.id}
                  onPress={() => router.push({ pathname: '/artist/[id]', params: { id: a.id } })}
                  style={styles.artistRow}>
                  <Artwork art={a.art} size={46} circle />
                  <T variant="h3">{a.name}</T>
                </Pressable>
              ))}
            </>
          ) : null}

          {show('Song') && result.tracks.length ? (
            <>
              <SectionTitle>Song</SectionTitle>
              {result.tracks.slice(0, tab === 'All' ? 5 : 30).map((t) => (
                <TrackRow key={t.id} track={t} />
              ))}
            </>
          ) : null}

          {show('Playlist') && result.playlists.length ? (
            <>
              <SectionTitle>Playlist</SectionTitle>
              {result.playlists.map((p) => (
                <Pressable
                  key={p.id}
                  onPress={() => router.push({ pathname: '/playlist/[id]', params: { id: p.id } })}
                  style={styles.artistRow}>
                  <Artwork art={p.art} size={46} radius={8} />
                  <View>
                    <T variant="h3">{p.title}</T>
                    <T variant="caption" tone="muted">
                      {p.trackIds.length} songs
                    </T>
                  </View>
                </Pressable>
              ))}
            </>
          ) : null}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  tabs: { marginTop: Spacing.four, flexGrow: 0 },
  tab: { paddingBottom: Spacing.two, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: C.accent },
  artistRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.two },
});
