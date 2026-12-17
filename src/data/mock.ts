/**
 * Mock data for the UI-only phase. Replace with API calls later —
 * keep the shapes here as the contract the screens expect.
 */

export type ArtKey = 'smoke' | 'neon' | 'blue' | 'rose' | 'violet' | 'forest' | 'sunset' | 'ocean';

/** [from, to, glow] gradient colors used for placeholder artwork. */
export const ART: Record<ArtKey, readonly [string, string, string]> = {
  smoke: ['#1E7F78', '#0A1E2B', '#5FE3C8'],
  neon: ['#14B85B', '#06210F', '#C6F432'],
  blue: ['#2D6BFF', '#07123A', '#7DB2FF'],
  rose: ['#FF2E63', '#2B0620', '#FF8FB0'],
  violet: ['#7A3CFF', '#150838', '#C09BFF'],
  forest: ['#3F9E6B', '#0B2418', '#9FE8BF'],
  sunset: ['#FF8A3D', '#3A0F2A', '#FFD08A'],
  ocean: ['#17A5D6', '#06203A', '#8FE3FF'],
};

export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  art: ArtKey;
  duration: number; // seconds
};

export const TRACKS: Track[] = [
  { id: 't1', title: 'Come to me', artist: 'One Republic', album: 'Native', art: 'smoke', duration: 185 },
  { id: 't2', title: 'Rescue Me', artist: 'One Republic', album: 'Native', art: 'blue', duration: 201 },
  { id: 't3', title: 'Rap Soul', artist: 'Shawn Mendes', album: 'Illuminate', art: 'rose', duration: 176 },
  { id: 't4', title: 'Pray For You', artist: 'The Weeknd', album: 'Walking on 01', art: 'neon', duration: 215 },
  { id: 't5', title: 'Run Run Run', artist: 'Aviici John', album: 'Stories', art: 'violet', duration: 194 },
  { id: 't6', title: 'Rulia and Remé', artist: 'Jenny Benny', album: 'Moon', art: 'rose', duration: 163 },
  { id: 't7', title: 'Roomate 01', artist: 'Chain Smoker', album: 'Closer', art: 'violet', duration: 208 },
  { id: 't8', title: 'Running on the rain', artist: 'Reena Hook', album: 'Storm', art: 'blue', duration: 189 },
  { id: 't9', title: 'Recuse', artist: 'One Republic', album: 'Native', art: 'ocean', duration: 177 },
  { id: 't10', title: 'Just For What', artist: 'Aviici John', album: 'Stories', art: 'violet', duration: 171 },
  { id: 't11', title: 'July and Remé', artist: 'Jenny Benny', album: 'Moon', art: 'forest', duration: 182 },
  { id: 't12', title: 'January 01', artist: 'Chain Smoker', album: 'Closer', art: 'rose', duration: 199 },
  { id: 't13', title: 'Jumping on the rain', artist: 'Reena Hook', album: 'Storm', art: 'smoke', duration: 168 },
  { id: 't14', title: 'Nice For What', artist: 'Aviici John', album: 'Stories', art: 'violet', duration: 190 },
  { id: 't15', title: 'Where can I get some?', artist: 'Aman Grande', album: 'Sweetener', art: 'blue', duration: 203 },
  { id: 't16', title: 'Why do we use it?', artist: 'Alan Walker', album: 'Faded', art: 'neon', duration: 186 },
];

export const getTrack = (id?: string) => TRACKS.find((t) => t.id === id) ?? TRACKS[0];
export const tracksByIds = (ids: string[]) => ids.map((id) => getTrack(id));

export type Playlist = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  art: ArtKey;
  trackIds: string[];
};

const LOREM =
  'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.';

export const PLAYLISTS: Playlist[] = [
  { id: 'rescue-me', title: 'Rescue Me', subtitle: 'One Republic', description: LOREM, art: 'blue', trackIds: ['t14', 't15', 't16', 't10', 't11'] },
  { id: 'rap-soul', title: 'Rap Soul', subtitle: 'Playlist', description: LOREM, art: 'rose', trackIds: ['t14', 't15', 't16', 't3', 't12'] },
  { id: 'rap-gangz', title: 'Rap Gangz', subtitle: 'Playlist', description: LOREM, art: 'smoke', trackIds: ['t5', 't7', 't8', 't9'] },
  { id: 'rap-party', title: 'Rap Party', subtitle: 'Playlist', description: LOREM, art: 'blue', trackIds: ['t2', 't3', 't6'] },
  { id: 'beats-rhymes', title: 'Beats & Rhymes', subtitle: 'Playlist', description: LOREM, art: 'violet', trackIds: ['t7', 't12', 't13'] },
  { id: 'rap-dizz', title: 'Rap Dizz', subtitle: 'Playlist', description: LOREM, art: 'sunset', trackIds: ['t4', 't5', 't6'] },
  { id: 'hip-hop-now', title: 'Hip-Hop Now', subtitle: 'Playlist', description: LOREM, art: 'forest', trackIds: ['t1', 't8', 't9'] },
  { id: 'smash-hits', title: 'Hip-Hop Smash Hits', subtitle: 'Playlist', description: LOREM, art: 'ocean', trackIds: ['t2', 't4', 't10'] },
  { id: 'top-hits', title: 'Top Hits', subtitle: 'Playlist', description: LOREM, art: 'rose', trackIds: ['t3', 't4', 't1'] },
  { id: 'trap-soul', title: 'Trap Soul', subtitle: 'Playlist', description: LOREM, art: 'neon', trackIds: ['t16', 't13', 't12'] },
];

export const getPlaylist = (id?: string) => PLAYLISTS.find((p) => p.id === id) ?? PLAYLISTS[0];

export type Genre = { id: string; title: string; art: ArtKey; playlistIds: string[] };

export const GENRES: Genre[] = [
  { id: 'hip-hop', title: 'Hip Hop', art: 'violet', playlistIds: ['rap-gangz', 'rap-party', 'beats-rhymes', 'rap-dizz', 'hip-hop-now', 'smash-hits', 'top-hits', 'trap-soul'] },
  { id: 'pop', title: 'Pop', art: 'rose', playlistIds: ['top-hits', 'rap-party', 'rescue-me', 'rap-soul'] },
  { id: 'chill', title: 'Chill', art: 'smoke', playlistIds: ['rap-gangz', 'hip-hop-now', 'trap-soul', 'rescue-me'] },
  { id: 'electronic', title: 'Electronic', art: 'neon', playlistIds: ['trap-soul', 'smash-hits', 'rap-dizz', 'beats-rhymes'] },
  { id: 'rock', title: 'Rock', art: 'sunset', playlistIds: ['rap-dizz', 'top-hits', 'rap-soul', 'rap-gangz'] },
  { id: 'indie', title: 'Indie', art: 'ocean', playlistIds: ['hip-hop-now', 'rescue-me', 'smash-hits', 'trap-soul'] },
];

export const getGenre = (id?: string) => GENRES.find((g) => g.id === id) ?? GENRES[0];

export type Station = { id: string; title: string; subtitle: string; art: ArtKey; freq: string };

export const STATIONS: Station[] = [
  { id: 'geez-weekly', title: 'Geez Radio Weekly', subtitle: 'Geez Radio Weekly', art: 'ocean', freq: 'GeezFM 98Hz' },
  { id: 'boney', title: 'Boney radio', subtitle: 'Collection of the best Radio stations', art: 'rose', freq: 'GeezFM 98Hz' },
  { id: 'live-peep', title: 'Live peep show', subtitle: 'Collection of the best Radio stations, constantly updated weekly', art: 'violet', freq: 'PeepFM 101Hz' },
  { id: 'night-drive', title: 'Night Drive', subtitle: 'Synthwave all night long', art: 'smoke', freq: 'NightFM 88Hz' },
];

export const getStation = (id?: string) => STATIONS.find((s) => s.id === id) ?? STATIONS[1];

export type Artist = { id: string; name: string; art: ArtKey; playlists: number; followers: string; following: number; trackIds: string[] };

export const ARTISTS: Artist[] = [
  { id: 'suji-wong', name: 'Suji Wong', art: 'forest', playlists: 22, followers: '360 K', following: 56, trackIds: ['t14', 't15', 't16'] },
  { id: 'one-republic', name: 'One Republic', art: 'smoke', playlists: 14, followers: '1.2 M', following: 31, trackIds: ['t1', 't2', 't9'] },
];

export const getArtist = (id?: string) => ARTISTS.find((a) => a.id === id) ?? ARTISTS[0];

export type Comment = { id: string; user: string; text: string; time: string; likes: number; art: ArtKey };

export const COMMENTS: Comment[] = [
  { id: 'c1', user: 'Guillermo Raffaele', text: 'Very good! I like it so much!!!', time: '2 mins', likes: 12, art: 'blue' },
  { id: 'c2', user: 'Iida Niskanen', text: 'Very good! I like it so much!!!', time: '1 hour', likes: 4, art: 'rose' },
  { id: 'c3', user: 'Miyah Myles', text: 'Very good! I like it so much!!!', time: 'November 2', likes: 1, art: 'forest' },
];

export const SEARCH_HISTORY = ['Fall out boy', 'Good girl'];
export const TOP_SEARCHING = ['Girl generation', 'Imagine Dragon'];

export const SEARCH_TABS = ['All', 'Artist', 'MV', 'Album', 'Song', 'Playlist'] as const;
export type SearchTab = (typeof SEARCH_TABS)[number];

export const LYRICS = [
  'It is a long established fact that a reader',
  'will be distracted by the readable content',
  'of a page when looking at its layout.',
  '',
  'The point of using Lorem Ipsum is that it has',
  'a more-or-less normal distribution of letters,',
  'as opposed to using content here, content here,',
  'making it look like readable English.',
  '',
  'Many desktop publishing packages and web page',
  'editors now use Lorem Ipsum as their default',
  'model text, and a search for lorem ipsum',
  'will uncover many web sites still in their infancy.',
  '',
  'Various versions have evolved over the years,',
  'sometimes by accident, sometimes on purpose.',
];

export const RECENT_ACTIVITY: ArtKey[] = ['neon', 'rose', 'violet', 'blue', 'sunset', 'forest'];

export const EQ_BANDS = ['60 HZ', '170 HZ', '400 HZ', '1 KHZ', '2.4 KHZ'];
export const EQ_PRESETS = ['Normal', 'Pop', 'Rock', 'Hip Hop', 'Classical', 'Jazz'] as const;

export const formatTime = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
