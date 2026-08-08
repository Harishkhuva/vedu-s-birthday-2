import { useEffect, useState } from 'react';
import { Sparkles, FloatingHearts } from '@/components/effects';
import { Typewriter } from '@/components/ui/Typewriter';
const PHASES = [
    'Initializing Birthday Experience...',
    'Loading Memories...',
    'Loading Smiles...',
    'Loading Happiness...',
    'Loading Someone Special...',
];
export function LoadingScreen({ onEnter }) {
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState(0);
    const [done, setDone] = useState(false);
    useEffect(() => {
        let p = 0;
        const id = window.setInterval(() => {
            p += Math.random() * 7 + 2;
            if (p >= 100) {
                p = 100;
                clearInterval(id);
                setProgress(100);
                setTimeout(() => setDone(true), 500);
            }
            else {
                setProgress(p);
            }
            setPhase(Math.min(PHASES.length - 1, Math.floor((p / 100) * PHASES.length)));
        }, 220);
        return () => clearInterval(id);
    }, []);
    return (<div className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden bg-gradient-blush">
      {/* animated gradient wash */}
      <div className="pointer-events-none absolute inset-0 opacity-70" style={{
            background: 'linear-gradient(120deg, #FFF5F7, #FADADD, #F8BBD0, #FFC0CB, #FFF5F7)',
            backgroundSize: '300% 300%',
            animation: 'gradientShift 12s ease infinite',
        }}/>
      <Sparkles count={36}/>
      <FloatingHearts count={8} subtle={false}/>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p className="mb-6 font-script text-2xl text-blush-700/80">a little something...</p>

        <div className="mb-8 min-h-[7rem] sm:min-h-[8rem]">
          <Typewriter key={phase} lines={[PHASES[phase]]} typeSpeed={45} lineDelay={9999} startDelay={100} className="font-display text-2xl italic text-blush-700 sm:text-3xl" showCaret/>
        </div>

        {/* progress bar */}
        <div className="relative h-1.5 w-64 overflow-hidden rounded-full bg-white/60 sm:w-80">
          <div className="absolute left-0 top-0 h-full rounded-full transition-[width] duration-300 ease-out" style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #F8BBD0, #E91E63)',
            boxShadow: '0 0 14px rgba(233,30,99,0.6)',
        }}/>
        </div>
        <p className="mt-3 text-sm tracking-[0.3em] text-blush-700/70">
          {Math.round(progress)}%
        </p>

        {done && (<button onClick={onEnter} className="btn-premium mt-12 rounded-full bg-gradient-to-r from-blush-600 to-rose-gold px-12 py-4 font-display text-xl tracking-wide text-white shadow-glow-rose" data-cursor="hover" style={{ animation: 'breathe 3s ease-in-out infinite' }}>
            Enter
          </button>)}
      </div>
    </div>);
}
