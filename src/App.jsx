import { useState } from 'react';
import { useLenis, scrollToId } from '@/hooks/useLenis';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { MusicControl } from '@/components/ui/MusicControl';
import { ParticleCanvas } from '@/components/effects/ParticleCanvas';
import { LoadingScreen } from '@/components/screens/LoadingScreen';
import { HeroScreen } from '@/components/screens/HeroScreen';
import { CatchHeartsGame } from '@/components/screens/CatchHeartsGame';
import { PhotoRevealScreen } from '@/components/screens/PhotoRevealScreen';
import { TimelineScreen } from '@/components/screens/TimelineScreen';
import { QuoteScreen } from '@/components/screens/QuoteScreen';
import { CarouselScreen } from '@/components/screens/CarouselScreen';
import { WritingScreen } from '@/components/screens/WritingScreen';
import { NightScreen } from '@/components/screens/NightScreen';
import { LetterScreen } from '@/components/screens/LetterScreen';
import { GalleryScreen } from '@/components/screens/GalleryScreen';
import { CakeScreen } from '@/components/screens/CakeScreen';
import { WishScreen } from '@/components/screens/WishScreen';
import { VaultScreen } from '@/components/screens/VaultScreen';
import { FinaleScreen } from '@/components/screens/FinaleScreen';
// Soft royalty-free piano ambience. Replace this URL to change the track later.
const MUSIC_SRC = 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_8e9a3b2b6a.mp3?filename=relaxing-mountains-rivers-streams-running-water-18178.mp3';
export default function App() {
    const [entered, setEntered] = useState(false);
    useLenis();
    return (<>
      <CustomCursor />
      <MusicControl src={MUSIC_SRC} start={entered}/>
      <ParticleCanvas active={entered}/>

      {!entered && <LoadingScreen onEnter={() => setEntered(true)}/>}

      <main className={entered ? 'block' : 'hidden'}>
        <HeroScreen onBegin={() => scrollToId('game')}/>
        <CatchHeartsGame onContinue={() => scrollToId('polaroids')}/>
        <PhotoRevealScreen />
        <TimelineScreen />
        <QuoteScreen />
        <CarouselScreen />
        <WritingScreen />
        <NightScreen />
        <LetterScreen />
        <GalleryScreen />
        <CakeScreen />
        <WishScreen />
        <VaultScreen />
        <FinaleScreen />
      </main>
    </>);
}
