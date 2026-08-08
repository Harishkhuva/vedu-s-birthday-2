import { useEffect, useRef, useState } from 'react';
import { useLenis, scrollToId } from '@/hooks/useLenis';

import { CustomCursor } from '@/components/ui/CustomCursor';
import { MusicControl } from '@/components/ui/MusicControl';
import { ParticleCanvas } from '@/components/effects/ParticleCanvas';

import { LoadingScreen } from '@/components/screens/LoadingScreen';
import { HeroScreen } from '@/components/screens/HeroScreen';
import { CatchHeartsGame } from '@/components/screens/CatchHeartsGame';
import { QuoteScreen } from '@/components/screens/QuoteScreen';
import { WritingScreen } from '@/components/screens/WritingScreen';
import { NightScreen } from '@/components/screens/NightScreen';
import { LetterScreen } from '@/components/screens/LetterScreen';
import { GalleryScreen } from '@/components/screens/GalleryScreen';
import { CakeScreen } from '@/components/screens/CakeScreen';
import { WishScreen } from '@/components/screens/WishScreen';
import { VaultScreen } from '@/components/screens/VaultScreen';
import { FinaleScreen } from '@/components/screens/FinaleScreen';

export default function App() {
  const [entered, setEntered] = useState(false);

  // 🎵 Main song: A Thousand Years
  const mainMusic = useRef(null);

  useLenis();

  // 🎵 Start A Thousand Years when Enter is clicked
  function handleEnter() {
    if (!mainMusic.current) {
      mainMusic.current = new Audio(
        '/music/A%20Thousand%20Years.mp3'
      );

      mainMusic.current.loop = true;
      mainMusic.current.volume = 0.7;
    }

    mainMusic.current.currentTime = 0;

    mainMusic.current
      .play()
      .catch((error) => {
        console.log('Main music could not start:', error);
      });

    setEntered(true);
  }

  // 🎂 Stop A Thousand Years before Happy Birthday starts
  function stopMainMusic() {
    if (mainMusic.current) {
      mainMusic.current.pause();
      mainMusic.current.currentTime = 0;
    }
  }

  // 🧹 Cleanup music when app is unmounted
  useEffect(() => {
    return () => {
      if (mainMusic.current) {
        mainMusic.current.pause();
        mainMusic.current.currentTime = 0;
      }
    };
  }, []);

  return (
    <>
      {/* Global effects */}
      <CustomCursor />
      <ParticleCanvas />

      {/* Loading / Enter screen */}
      {!entered && (
        <LoadingScreen onEnter={handleEnter} />
      )}

      {/* Main birthday experience */}
      <main className={entered ? 'block' : 'hidden'}>
        <HeroScreen
          onBegin={() => scrollToId('game')}
        />

        <CatchHeartsGame
          onContinue={() => scrollToId('polaroids')}
        />

        <QuoteScreen />

        <WritingScreen />

        <NightScreen />

        <LetterScreen />

        <GalleryScreen />

        <CakeScreen
          onBirthdayStart={stopMainMusic}
        />

        <WishScreen />

        <VaultScreen />

        <FinaleScreen />
      </main>
    </>
  );
}