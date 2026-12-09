import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';

import { LostFound } from '@/components/feed/lost-found';
import { Marketplace } from '@/components/feed/marketplace';
import { SocialFeed } from '@/components/feed/social-feed';
import { ModeSwitch, type AppMode } from '@/components/mode-switch';

export default function HomeScreen() {
  const [mode, setMode] = useState<AppMode>('social');
  const switcher = <ModeSwitch mode={mode} onChange={setMode} />;

  return (
    <>
      <StatusBar style="dark" />
      {mode === 'social' ? <SocialFeed switcher={switcher} /> : null}
      {mode === 'lost' ? <LostFound switcher={switcher} /> : null}
      {mode === 'market' ? <Marketplace switcher={switcher} /> : null}
    </>
  );
}
