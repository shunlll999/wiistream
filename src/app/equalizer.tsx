import { useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';

import { Chip, Screen, ScreenHeader, T } from '@/components/stream/ui';
import { Colors, Spacing } from '@/constants/theme';
import { EQ_BANDS, EQ_PRESETS } from '@/data/mock';

const C = Colors.dark;
const TRACK_HEIGHT = 220;

const PRESET_VALUES: Record<(typeof EQ_PRESETS)[number], number[]> = {
  Normal: [0.5, 0.5, 0.5, 0.5, 0.5],
  Pop: [0.4, 0.65, 0.7, 0.6, 0.35],
  Rock: [0.7, 0.55, 0.4, 0.6, 0.75],
  'Hip Hop': [0.8, 0.7, 0.5, 0.45, 0.55],
  Classical: [0.6, 0.5, 0.45, 0.55, 0.7],
  Jazz: [0.55, 0.6, 0.65, 0.5, 0.45],
};

export default function EqualizerScreen() {
  const [preset, setPreset] = useState<(typeof EQ_PRESETS)[number]>('Hip Hop');
  const [values, setValues] = useState(PRESET_VALUES['Hip Hop']);

  const choose = (name: (typeof EQ_PRESETS)[number]) => {
    setPreset(name);
    setValues(PRESET_VALUES[name]);
  };

  return (
    <Screen scroll={false}>
      <ScreenHeader title="Equalize" />
      <View style={styles.chips}>
        {EQ_PRESETS.map((n) => (
          <Chip key={n} label={n} selected={n === preset} onPress={() => choose(n)} />
        ))}
      </View>

      <View style={styles.bands}>
        {EQ_BANDS.map((label, i) => (
          <View key={label} style={styles.band}>
            <T variant="tiny" tone="muted">
              {Math.round((values[i] - 0.5) * 24)} dB
            </T>
            <VerticalSlider
              value={values[i]}
              onChange={(v) => setValues((cur) => cur.map((x, j) => (j === i ? v : x)))}
            />
            <T variant="tiny" tone="muted">
              {label}
            </T>
          </View>
        ))}
      </View>
    </Screen>
  );
}

function VerticalSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const latest = useRef({ value, onChange });
  const start = useRef(0);
  useEffect(() => {
    latest.current = { value, onChange };
  });

  const responder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
          start.current = latest.current.value;
        },
        onPanResponderMove: (_, g) => {
          const next = Math.min(1, Math.max(0, start.current - g.dy / TRACK_HEIGHT));
          latest.current.onChange(next);
        },
      }),
    [],
  );

  const fill = value * TRACK_HEIGHT;
  return (
    <View {...responder.panHandlers} style={styles.sliderHit}>
      <View style={styles.sliderTrack}>
        <View style={[styles.sliderFill, { height: fill }]} />
      </View>
      <View style={[styles.sliderThumb, { bottom: fill - 7 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  bands: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Spacing.five },
  band: { alignItems: 'center', gap: Spacing.three },
  sliderHit: { width: 40, height: TRACK_HEIGHT + 14, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 7 },
  sliderTrack: { width: 4, height: TRACK_HEIGHT, borderRadius: 2, backgroundColor: C.border, justifyContent: 'flex-end', overflow: 'hidden' },
  sliderFill: { width: 4, backgroundColor: C.accent },
  sliderThumb: { position: 'absolute', width: 14, height: 14, borderRadius: 7, backgroundColor: C.accent },
});
