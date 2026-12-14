import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';

import { LostFound } from '@/components/feed/lost-found';
import { Marketplace } from '@/components/feed/marketplace';
import { SocialFeed } from '@/components/feed/social-feed';
import { ModeSwitch, type AppMode } from '@/components/mode-switch';
import { useAppTheme } from '@/contexts/app-theme';
import { getRegisteredProfile } from '@/data/registered-profile';

export default function HomeScreen() {
  const [profile] = useState(() => getRegisteredProfile() ?? {
    name: 'Selamawit Tadesse',
    department: 'Software Engineering · Year 4',
    universityId: 'aau',
    email: 'selamawit.tadesse@aau.edu.et',
  });
  const [mode, setMode] = useState<AppMode>('social');
  const [selectedUniversityId, setSelectedUniversityId] = useState(profile.universityId);
  const { colorScheme, setColorScheme } = useAppTheme();
  const switcher = <ModeSwitch mode={mode} onChange={setMode} />;

  return (
    <>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      {mode === 'social' ? (
        <SocialFeed
          switcher={switcher}
          profile={profile}
          colorScheme={colorScheme}
          onChangeColorScheme={setColorScheme}
          selectedUniversityId={selectedUniversityId}
          onSelectUniversity={setSelectedUniversityId}
        />
      ) : null}
      {mode === 'lost' ? (
        <LostFound
          switcher={switcher}
          reporterName={profile.name}
          selectedUniversityId={selectedUniversityId}
          onSelectUniversity={setSelectedUniversityId}
        />
      ) : null}
      {mode === 'market' ? (
        <Marketplace
          switcher={switcher}
          selectedUniversityId={selectedUniversityId}
          memberUniversityId={profile.universityId}
          onSelectUniversity={setSelectedUniversityId}
        />
      ) : null}
    </>
  );
}
