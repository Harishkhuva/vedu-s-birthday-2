import { useEffect, useState } from 'react';
import { Typewriter } from '@/components/ui/Typewriter';

const PHASES = [
  'Initializing Birthday Experience...',
  'Loading Memories...',
  'Loading Smiles...',
  'Loading Happiness...',
  'Loading Someone Special...',
];

export function LoadingScreen({ onEnter }) {
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  const handleProgress = (localProgress) => {
    // Each message represents 20% of the total progress.
    const totalProgress =
      ((phase + localProgress / 100) / PHASES.length) * 100;

    setProgress(Math.min(totalProgress, 100));
  };

  const handlePhaseDone = () => {
    if (phase < PHASES.length - 1) {
      // Small pause before starting the next message
      setTimeout(() => {
        setPhase((current) => current + 1);
      }, 500);
    } else {
      // All messages are completed
      setProgress(100);

      setTimeout(() => {
        setDone(true);
      }, 700);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-blush-50">

      {/* Animated gradient background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'linear-gradient(120deg, #FFF5F7, #FADADD, #F8BBD0, #FFC0CB, #FFF5F7)',
          backgroundSize: '300% 300%',
          animation: 'gradientShift 12s ease infinite',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">

        <p className="mb-6 font-script text-2xl text-blush-700/80">
          a little something...
        </p>

        {/* Typewriter message */}
        <div className="mb-8 min-h-[7rem] sm:min-h-[8rem]">

          <Typewriter
            key={phase}
            lines={[PHASES[phase]]}
            typeSpeed={75}
            lineDelay={500}
            startDelay={300}
            showCaret
            onProgress={handleProgress}
            onDone={handlePhaseDone}
            className="font-display text-2xl italic text-blush-700 sm:text-3xl"
          />

        </div>

        {/* Progress bar */}
        <div className="relative h-1.5 w-64 overflow-hidden rounded-full bg-white/60 sm:w-80">

          <div
            className="absolute left-0 top-0 h-full rounded-full transition-[width] duration-200 ease-out"
            style={{
              width: `${progress}%`,
              background:
                'linear-gradient(90deg, #F8BBD0, #E91E63)',
              boxShadow:
                '0 0 14px rgba(233,30,99,0.6)',
            }}
          />

        </div>

        {/* Percentage */}
        <p className="mt-3 text-sm tracking-[0.3em] text-blush-700/70">
          {Math.round(progress)}%
        </p>

        {/* Enter button */}
        {done && (
          <button
            onClick={onEnter}
            className="btn-premium mt-12 rounded-full bg-gradient-to-r from-blush-600 to-rose-gold px-12 py-4 font-display text-xl tracking-wide text-white shadow-glow-rose"
            data-cursor="hover"
            style={{
              animation: 'breathe 3s ease-in-out infinite',
            }}
          >
            Enter
          </button>
        )}

      </div>
    </div>
  );
}