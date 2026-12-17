import { BlurTargetView, BlurView } from 'expo-blur';
import { TabList, TabSlot, Tabs, TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import { useRef, type ComponentRef, type ReactNode, type RefObject } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/stream/icon';
import { T, TAB_BAR_HEIGHT } from '@/components/stream/ui';
import { Colors } from '@/constants/theme';

const C = Colors.dark;
type BlurTarget = ComponentRef<typeof BlurTargetView> | null;

/**
 * Bottom tab bar with a backdrop blur on both platforms.
 * Android can only blur what sits inside a <BlurTargetView>, so the screens (TabSlot)
 * live inside the target and the bar is rendered next to it, never inside it.
 */
export default function AppTabs() {
  const targetRef = useRef<BlurTarget>(null);

  return (
    <Tabs>
      <BlurTargetView ref={targetRef} style={styles.flex}>
        <TabSlot style={styles.flex} />
      </BlurTargetView>
      <TabList asChild>
        <BlurBar targetRef={targetRef}>
          <TabTrigger name="home" href="/home" asChild>
            <TabItem icon="home-outline" activeIcon="home" label="Home" />
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabItem icon="compass-outline" activeIcon="compass" label="Explore" />
          </TabTrigger>
          <TabTrigger name="radio" href="/radio" asChild>
            <TabItem icon="radio-outline" activeIcon="radio" label="Radio" />
          </TabTrigger>
          <TabTrigger name="account" href="/account" asChild>
            <TabItem icon="person-outline" activeIcon="person" label="Account" />
          </TabTrigger>
        </BlurBar>
      </TabList>
    </Tabs>
  );
}

function BlurBar({ targetRef, children }: { targetRef: RefObject<BlurTarget>; children?: ReactNode }) {
  const { bottom } = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { height: TAB_BAR_HEIGHT + bottom, paddingBottom: bottom }]}>
      <BlurView
        blurTarget={targetRef}
        blurMethod="dimezisBlurView"
        tint="dark"
        intensity={70}
        style={StyleSheet.absoluteFill}
      />
      {/* Tint on top of the blur keeps labels readable over bright artwork. */}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.tint]} />
      <View style={styles.row}>{children}</View>
    </View>
  );
}

type TabItemProps = Omit<TabTriggerSlotProps, 'ref' | 'children'> & {
  icon: IconName;
  activeIcon: IconName;
  label: string;
};

function TabItem({ icon, activeIcon, label, isFocused, ...props }: TabItemProps) {
  const color = isFocused ? C.accent : C.textSecondary;
  return (
    <Pressable {...props} style={({ pressed }) => [styles.item, pressed && { opacity: 0.7 }]}>
      <Icon name={isFocused ? activeIcon : icon} size={22} color={color} />
      <T variant="tiny" style={{ color }}>
        {label}
      </T>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  bar: { position: 'absolute', left: 0, right: 0, bottom: 0, overflow: 'hidden', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: C.border },
  tint: { backgroundColor: 'rgba(13,9,33,0.55)' },
  row: { flex: 1, flexDirection: 'row' },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
});
