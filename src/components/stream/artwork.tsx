import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { ART, type ArtKey } from '@/data/mock';

type Props = {
  art: ArtKey;
  size?: number;
  /** Fill the parent instead of using a fixed size. */
  fill?: boolean;
  circle?: boolean;
  radius?: number;
  /** Where the soft light blob sits, 0-100 (percent). */
  glowX?: number;
  glowY?: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

/**
 * Placeholder cover art built from CSS gradients — swap for <Image> once real artwork exists.
 */
export function Artwork({ art, size, fill, circle, radius = 10, glowX = 50, glowY = 32, style, children }: Props) {
  const [from, to, glow] = ART[art];
  return (
    <View
      style={[
        { backgroundImage: `linear-gradient(160deg, ${from}, ${to})`, overflow: 'hidden' },
        fill ? StyleSheet.absoluteFill : size ? { width: size, height: size } : null,
        { borderRadius: circle ? 9999 : radius },
        style,
      ]}>
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { backgroundImage: `radial-gradient(circle at ${glowX}% ${glowY}%, ${glow}66 0%, ${glow}00 55%)` },
        ]}
      />
      {children}
    </View>
  );
}

/** Darkens the bottom of full-bleed artwork so text on top stays readable. */
export function ArtScrim({ from = 0.2 }: { from?: number }) {
  return (
    <View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        {
          backgroundImage: `linear-gradient(180deg, rgba(13,9,33,0) ${Math.round(from * 100)}%, #0D0921 100%)`,
        },
      ]}
    />
  );
}
