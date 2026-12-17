import { View } from 'react-native';

import AppTabs from '@/components/app-tabs';
import { MiniPlayer } from '@/components/stream/mini-player';

export default function TabsLayout() {
  return (
    <View style={{ flex: 1 }}>
      <AppTabs />
      <MiniPlayer />
    </View>
  );
}
