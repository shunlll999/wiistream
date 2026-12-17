import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { getTrack, TRACKS, type Track } from '@/data/mock';

type PlayerState = {
  track: Track;
  queue: Track[];
  isPlaying: boolean;
  /** seconds */
  position: number;
  liked: Record<string, boolean>;
  shuffle: boolean;
  repeat: boolean;
  play: (trackId?: string, queue?: Track[]) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (ratio: number) => void;
  toggleLike: (trackId?: string) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
};

const PlayerContext = createContext<PlayerState | null>(null);

/** UI-only player: simulates playback with a timer. Swap internals for a real audio engine later. */
export function PlayerProvider({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<Track[]>(TRACKS);
  const [track, setTrack] = useState<Track>(getTrack('t1'));
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  const step = useCallback(
    (dir: 1 | -1) => {
      const i = queue.findIndex((t) => t.id === track.id);
      const nextIndex = shuffle ? Math.floor(Math.random() * queue.length) : (i + dir + queue.length) % queue.length;
      setTrack(queue[nextIndex] ?? queue[0]);
      setPosition(0);
    },
    [queue, track.id, shuffle],
  );

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setPosition((p) => p + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    if (position < track.duration) return;
    if (repeat) setPosition(0);
    else step(1);
  }, [position, track.duration, repeat, step]);

  const value = useMemo<PlayerState>(
    () => ({
      track,
      queue,
      isPlaying,
      position,
      liked,
      shuffle,
      repeat,
      play: (trackId, nextQueue) => {
        if (nextQueue?.length) setQueue(nextQueue);
        if (trackId && trackId !== track.id) {
          setTrack(getTrack(trackId));
          setPosition(0);
        }
        setIsPlaying(true);
      },
      toggle: () => setIsPlaying((v) => !v),
      next: () => step(1),
      prev: () => (position > 3 ? setPosition(0) : step(-1)),
      seek: (ratio) => setPosition(Math.round(Math.min(1, Math.max(0, ratio)) * track.duration)),
      toggleLike: (id) => setLiked((l) => ({ ...l, [id ?? track.id]: !l[id ?? track.id] })),
      toggleShuffle: () => setShuffle((v) => !v),
      toggleRepeat: () => setRepeat((v) => !v),
    }),
    [track, queue, isPlaying, position, liked, shuffle, repeat, step],
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used inside <PlayerProvider>');
  return ctx;
}
