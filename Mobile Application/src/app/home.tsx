import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';

import { LostFound } from '@/components/feed/lost-found';
import { Marketplace } from '@/components/feed/marketplace';
import { SocialFeed } from '@/components/feed/social-feed';
import { ModeSwitch, type AppMode } from '@/components/mode-switch';
import { useAppTheme } from '@/contexts/app-theme';

export default function HomeScreen() {
  const [mode, setMode] = useState<AppMode>('social');
  const [selectedUniversityId, setSelectedUniversityId] = useState('aau');
  const { colorScheme, setColorScheme } = useAppTheme();
  const switcher = <ModeSwitch mode={mode} onChange={setMode} />;

  return (
    <>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      {mode === 'social' ? (
        <SocialFeed
          switcher={switcher}
          colorScheme={colorScheme}
          onChangeColorScheme={setColorScheme}
          selectedUniversityId={selectedUniversityId}
          onSelectUniversity={setSelectedUniversityId}
        />
      ) : null}
      {mode === 'lost' ? (
        <LostFound
          switcher={switcher}
          selectedUniversityId={selectedUniversityId}
          onSelectUniversity={setSelectedUniversityId}
        />
      ) : null}
      {mode === 'market' ? <Marketplace switcher={switcher} /> : null}
    </>
  );
}
