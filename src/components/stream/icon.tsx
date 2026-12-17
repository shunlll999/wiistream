import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

import { Colors } from '@/constants/theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

type Props = { name: IconName; size?: number; color?: string };

export function Icon({ name, size = 22, color = Colors.dark.text }: Props) {
  return <Ionicons name={name} size={size} color={color} />;
}
