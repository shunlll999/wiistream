import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';
import { formatTime, getTrack, type Track } from '@/data/mock';
import { usePlayer } from '@/store/player';

import { Artwork } from './artwork';
import { Icon, type IconName } from './icon';

const C = Colors.dark;

/* ───────────── Typography ───────────── */

type Variant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'tiny' | 'button';
type Tone = 'text' | 'muted' | 'accent' | 'onAccent';

const VARIANTS: Record<Variant, TextStyle> = {
  display: { fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -0.5 },
  h1: { fontSize: 26, lineHeight: 32, fontWeight: '800' },
  h2: { fontSize: 20, lineHeight: 26, fontWeight: '700' },
  h3: { fontSize: 16, lineHeight: 22, fontWeight: '700' },
  body: { fontSize: 14, lineHeight: 21, fontWeight: '500' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '500' },
  tiny: { fontSize: 10, lineHeight: 14, fontWeight: '600' },
  button: { fontSize: 13, lineHeight: 18, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase' },
};
const TONES: Record<Tone, string> = { text: C.text, muted: C.textSecondary, accent: C.accent, onAccent: C.accentText };

export function T({ variant = 'body', tone = 'text', style, ...rest }: TextProps & { variant?: Variant; tone?: Tone }) {
  return <Text {...rest} style={[{ color: TONES[tone] }, VARIANTS[variant], style]} />;
}

/* ───────────── Layout ───────────── */

/** Space to keep clear at the bottom of tab screens: tab bar + mini player. */
export const MINI_PLAYER_HEIGHT = 64;
/** Height of the tab bar above the bottom safe-area inset (native only; web has a top bar). */
export const TAB_BAR_HEIGHT = Platform.OS === 'web' ? 0 : 56;
export function useTabInset() {
  const { bottom } = useSafeAreaInsets();
  const bar = TAB_BAR_HEIGHT;
  return { bar: bar + bottom, content: bar + bottom + MINI_PLAYER_HEIGHT + Spacing.three };
}

type ScreenProps = {
  children: ReactNode;
  scroll?: boolean;
  /** Reserve room for the tab bar + mini player. */
  tabs?: boolean;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  /** Content drawn behind everything (e.g. a hero image). */
  background?: ReactNode;
  edges?: { top?: boolean };
};

export function Screen({ children, scroll = true, tabs, padded = true, style, contentStyle, background, edges }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const inset = useTabInset();
  const pad = {
    paddingTop: edges?.top === false ? 0 : insets.top + Spacing.two,
    paddingBottom: tabs ? inset.content : insets.bottom + Spacing.three,
    paddingHorizontal: padded ? Spacing.three + Spacing.one : 0,
  };
  return (
    <View style={[styles.screen, style]}>
      {background}
      {scroll ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[pad, contentStyle]}>
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.flex, pad, contentStyle]}>{children}</View>
      )}
    </View>
  );
}

export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/home');
}

export function IconButton({
  name,
  onPress,
  size = 22,
  color,
  active,
  style,
  hitSlop = 10,
}: {
  name: IconName;
  onPress?: () => void;
  size?: number;
  color?: string;
  active?: boolean;
  style?: StyleProp<ViewStyle>;
  hitSlop?: number;
}) {
  return (
    <Pressable onPress={onPress} hitSlop={hitSlop} style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed, style]}>
      <Icon name={name} size={size} color={color ?? (active ? C.accent : C.text)} />
    </Pressable>
  );
}

export function ScreenHeader({ title, right, onBack = goBack, style }: { title?: string; right?: ReactNode; onBack?: () => void; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.header, style]}>
      <IconButton name="chevron-back" onPress={onBack} />
      <T variant="h3" numberOfLines={1} style={styles.headerTitle}>
        {title}
      </T>
      <View style={styles.headerRight}>{right}</View>
    </View>
  );
}

export function SectionTitle({ children, action, onAction }: { children: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionTitle}>
      <T variant="h2">{children}</T>
      {action ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <T variant="caption" tone="accent">
            {action}
          </T>
        </Pressable>
      ) : null}
    </View>
  );
}

/* ───────────── Controls ───────────── */

export function PrimaryButton({
  label,
  onPress,
  style,
  variant = 'solid',
  disabled,
}: {
  label: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  variant?: 'solid' | 'ghost';
  disabled?: boolean;
}) {
  const solid = variant === 'solid';
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        solid ? styles.buttonSolid : styles.buttonGhost,
        (pressed || disabled) && styles.pressed,
        style,
      ]}>
      <T variant="button" tone={solid ? 'onAccent' : 'accent'}>
        {label}
      </T>
    </Pressable>
  );
}

export function Chip({ label, onPress, selected }: { label: string; onPress?: () => void; selected?: boolean }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.chip, selected && styles.chipSelected, pressed && styles.pressed]}>
      <T variant="caption" tone={selected ? 'onAccent' : 'accent'}>
        {label}
      </T>
    </Pressable>
  );
}

export function TextField({
  icon,
  secure,
  style,
  ...rest
}: TextInputProps & { icon?: IconName; secure?: boolean; style?: StyleProp<ViewStyle> }) {
  const [hidden, setHidden] = useState(!!secure);
  return (
    <View style={[styles.field, style]}>
      {icon ? <Icon name={icon} size={18} color={C.textSecondary} /> : null}
      <TextInput
        placeholderTextColor={C.textSecondary}
        selectionColor={C.accent}
        autoCapitalize="none"
        {...rest}
        secureTextEntry={secure ? hidden : rest.secureTextEntry}
        style={styles.fieldInput}
      />
      {secure ? (
        <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10}>
          <Icon name={hidden ? 'eye-off-outline' : 'eye-outline'} size={18} color={C.textSecondary} />
        </Pressable>
      ) : null}
    </View>
  );
}

export function SearchBar({
  value,
  onChangeText,
  onPress,
  onCancel,
  autoFocus,
  editable = true,
  placeholder = 'Search',
}: {
  value?: string;
  onChangeText?: (v: string) => void;
  onPress?: () => void;
  onCancel?: () => void;
  autoFocus?: boolean;
  editable?: boolean;
  placeholder?: string;
}) {
  const body = (
    <View style={styles.searchBar} pointerEvents={editable ? 'auto' : 'none'}>
      <Icon name="search" size={16} color={C.textSecondary} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        editable={editable}
        autoFocus={autoFocus}
        placeholder={placeholder}
        placeholderTextColor={C.textSecondary}
        selectionColor={C.accent}
        returnKeyType="search"
        style={styles.searchInput}
      />
      {value ? (
        <Pressable onPress={() => onChangeText?.('')} hitSlop={10}>
          <Icon name="close-circle" size={16} color={C.textSecondary} />
        </Pressable>
      ) : null}
    </View>
  );
  return (
    <View style={styles.searchRow}>
      {onPress ? (
        <Pressable onPress={onPress} style={styles.flex}>
          {body}
        </Pressable>
      ) : (
        <View style={styles.flex}>{body}</View>
      )}
      {onCancel ? (
        <Pressable onPress={onCancel} hitSlop={10}>
          <T variant="caption" tone="accent">
            Cancel
          </T>
        </Pressable>
      ) : null}
    </View>
  );
}

/** Tap-to-seek progress bar with thumb. */
export function ProgressBar({ ratio, onSeek }: { ratio: number; onSeek?: (ratio: number) => void }) {
  const [width, setWidth] = useState(0);
  const pct = `${Math.min(100, Math.max(0, ratio * 100))}%` as const;
  return (
    <Pressable
      hitSlop={{ top: 12, bottom: 12 }}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      onPress={(e) => width && onSeek?.(e.nativeEvent.locationX / width)}
      style={styles.progressHit}>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: pct }]} />
      </View>
      <View style={[styles.progressThumb, { left: pct }]} />
    </Pressable>
  );
}

export function TimeRow({ position, duration }: { position: number; duration: number }) {
  return (
    <View style={styles.timeRow}>
      <T variant="tiny" tone="muted">
        {formatTime(position)}
      </T>
      <T variant="tiny" tone="muted">
        {formatTime(duration)}
      </T>
    </View>
  );
}

/* ───────────── Rows & cards ───────────── */

export function TrackRow({
  track,
  index,
  onPress,
  onMore,
  size = 46,
}: {
  track: Track;
  index?: number;
  onPress?: () => void;
  onMore?: () => void;
  size?: number;
}) {
  const player = usePlayer();
  const active = player.track.id === track.id;
  return (
    <Pressable
      onPress={() => {
        if (onPress) return onPress();
        player.play(track.id);
        router.push('/player');
      }}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      {index !== undefined ? (
        <T variant="caption" tone="muted" style={styles.rowIndex}>
          {String(index + 1).padStart(2, '0')}
        </T>
      ) : null}
      <Artwork art={track.art} size={size} radius={8} />
      <View style={styles.flex}>
        <T variant="h3" tone={active ? 'accent' : 'text'} numberOfLines={1}>
          {track.title}
        </T>
        <T variant="caption" tone="muted" numberOfLines={1}>
          {track.artist}
        </T>
      </View>
      <IconButton name="ellipsis-horizontal" size={18} color={C.textSecondary} onPress={onMore} />
    </Pressable>
  );
}

export function TrackList({ ids, numbered }: { ids: string[]; numbered?: boolean }) {
  return (
    <View style={styles.list}>
      {ids.map((id, i) => (
        <TrackRow key={id + i} track={getTrack(id)} index={numbered ? i : undefined} />
      ))}
    </View>
  );
}

export function MenuRow({ icon, label, onPress, trailing }: { icon: IconName; label: string; onPress?: () => void; trailing?: ReactNode }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.menuRow, pressed && styles.pressed]}>
      <View style={styles.menuIcon}>
        <Icon name={icon} size={16} color={C.textSecondary} />
      </View>
      <T variant="body" style={styles.flex}>
        {label}
      </T>
      {trailing ?? <Icon name="chevron-forward" size={16} color={C.textSecondary} />}
    </Pressable>
  );
}

export function PlayFab({ playing, onPress, size = 64 }: { playing?: boolean; onPress?: () => void; size?: number }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.fab,
        { width: size, height: size, borderRadius: size / 2 },
        pressed && styles.pressed,
      ]}>
      <Icon name={playing ? 'pause' : 'play'} size={size * 0.45} color={C.accentText} />
    </Pressable>
  );
}

export function Toast({ message, visible }: { message: string; visible: boolean }) {
  if (!visible) return null;
  return (
    <View pointerEvents="none" style={styles.toast}>
      <T variant="caption" tone="onAccent" style={{ fontWeight: '700' }}>
        {message}
      </T>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: C.background },
  pressed: { opacity: 0.7 },
  iconBtn: { alignItems: 'center', justifyContent: 'center', minWidth: 28, minHeight: 28 },
  header: { flexDirection: 'row', alignItems: 'center', minHeight: 44, marginBottom: Spacing.three },
  headerTitle: { flex: 1, textAlign: 'center' },
  headerRight: { minWidth: 28, alignItems: 'flex-end', flexDirection: 'row', justifyContent: 'flex-end', gap: Spacing.three },
  sectionTitle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Spacing.four, marginBottom: Spacing.three },
  button: { height: 48, borderRadius: 4, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.three },
  buttonSolid: { backgroundColor: C.accent },
  buttonGhost: { borderWidth: 1, borderColor: C.accent },
  chip: { borderWidth: 1, borderColor: C.accent, borderRadius: 4, paddingHorizontal: Spacing.two + 2, paddingVertical: Spacing.one + 1 },
  chipSelected: { backgroundColor: C.accent },
  field: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two + 2, borderBottomWidth: 1, borderBottomColor: C.border, height: 48 },
  fieldInput: { flex: 1, color: C.text, fontSize: 14, height: '100%', outlineWidth: 0 },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two, backgroundColor: C.backgroundElement, borderRadius: 8, paddingHorizontal: Spacing.two + 4, height: 38 },
  searchInput: { flex: 1, color: C.text, fontSize: 14, height: '100%', outlineWidth: 0 },
  progressHit: { height: 20, justifyContent: 'center' },
  progressTrack: { height: 3, borderRadius: 2, backgroundColor: C.border, overflow: 'hidden' },
  progressFill: { height: 3, backgroundColor: C.accent },
  progressThumb: { position: 'absolute', width: 10, height: 10, borderRadius: 5, marginLeft: -5, backgroundColor: C.accent },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three - 2, paddingVertical: Spacing.two },
  rowIndex: { width: 20 },
  list: { gap: Spacing.half },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.three, paddingVertical: Spacing.three - 2 },
  menuIcon: { width: 22, alignItems: 'center' },
  fab: { backgroundColor: C.accent, alignItems: 'center', justifyContent: 'center' },
  toast: { position: 'absolute', alignSelf: 'center', top: '34%', backgroundColor: C.accent, borderRadius: 4, paddingHorizontal: Spacing.four, paddingVertical: Spacing.two },
});
