import { useState } from 'react';
import { SectionShell } from '@/components/ui/SectionShell';
import { Typewriter } from '@/components/ui/Typewriter';
import { Heart } from 'lucide-react';
const LINES = [
    'No expectations.',
    'No complaints.',
    'No questions.',
    'Just...',
    'Happy Birthday ❤',
];
export function LetterScreen() {
    const [open, setOpen] = useState(false);
    const [showLetter, setShowLetter] = useState(false);
    function handleOpen() {
        setOpen(true);
        setTimeout(() => setShowLetter(true), 900);
    }
    return (<SectionShell id="letter" reveal={false} petals sparkles background={<div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, #FFF5F7, #FADADD, #F8BBD0)' }}/>}>
      <div className="mb-10 text-center">
        <p className="font-script text-2xl text-blush-700/80">a letter</p>
        <h2 className="font-display text-4xl text-blush-700 sm:text-6xl">Open Me</h2>
        <p className="mt-3 text-blush-700/70">tap the envelope</p>
      </div>

      <div className="relative mx-auto flex min-h-[60vh] w-full max-w-xl items-center justify-center">
        {!open ? (<button onClick={handleOpen} className="btn-premium relative h-56 w-80 max-w-full" data-cursor="hover" aria-label="Open envelope">
            {/* envelope body */}
            <div className="absolute inset-0 overflow-hidden rounded-lg" style={{
                background: 'linear-gradient(160deg, #FADADD, #F48FB1)',
                boxShadow: '0 30px 60px -20px rgba(233,30,99,0.45)',
            }}>
              {/* flap */}
              <div className="absolute left-0 top-0 h-0 w-0" style={{
                borderLeft: '160px solid transparent',
                borderRight: '160px solid transparent',
                borderTop: '120px solid #F8BBD0',
                filter: 'drop-shadow(0 4px 8px rgba(233,30,99,0.25))',
            }}/>
              <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-2 text-white">
                <Heart className="h-8 w-8 fill-white/90"/>
                <span className="font-script text-xl">for you</span>
              </div>
            </div>
          </button>) : (<div className="relative w-full max-w-lg rounded-lg px-8 py-12 sm:px-14 sm:py-16" style={{
                background: 'rgba(255,253,252,0.97)',
                boxShadow: '0 40px 80px -20px rgba(233,30,99,0.4)',
                transform: showLetter ? 'scale(1)' : 'scale(0.6)',
                opacity: showLetter ? 1 : 0,
                transition: 'all 1s cubic-bezier(0.22,1,0.36,1)',
            }}>
            <div className="pointer-events-none absolute inset-0 rounded-lg" style={{
                background: 'repeating-linear-gradient(transparent, transparent 36px, rgba(248,187,208,0.25) 37px, rgba(248,187,208,0.25) 38px)',
            }}/>
            <div className="relative">
              <p className="mb-6 text-center font-script text-xl text-blush-700/70">dear vedu,</p>
              {showLetter && (<Typewriter lines={LINES} typeSpeed={75} lineDelay={900} className="text-center font-display text-2xl leading-[2] text-blush-700 sm:text-3xl"/>)}
              <p className="mt-10 text-right font-script text-lg text-blush-700/60">— always</p>
            </div>
          </div>)}
      </div>
    </SectionShell>);
}
