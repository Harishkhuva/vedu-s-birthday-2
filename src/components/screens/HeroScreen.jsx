import { useEffect, useMemo, useState } from 'react';
import { Petals, Sparkles, FloatingHearts, Butterflies } from '@/components/effects';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { range, randomBetween } from '@/lib/utils';
function Balloons() {
    const balloons = useMemo(() => range(7).map((i) => ({
        id: i,
        left: randomBetween(5, 90),
        size: randomBetween(40, 70),
        duration: randomBetween(7, 12),
        delay: randomBetween(0, 5),
        color: ['#FADADD', '#FFC0CB', '#F8BBD0', '#F48FB1', '#E91E63'][i % 5],
        drift: randomBetween(-30, 30),
    })), []);
    return (<div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {balloons.map((b) => (<div key={b.id} className="absolute bottom-[-15%]" style={{
                left: `${b.left}%`,
                animation: `balloonRise ${b.duration}s ease-in-out ${b.delay}s infinite`,
                // @ts-expect-error custom
                '--drift': `${b.drift}px`,
            }}>
          <svg width={b.size} height={b.size * 1.3} viewBox="0 0 60 78">
            <ellipse cx="30" cy="28" rx="22" ry="26" fill={b.color} opacity="0.92"/>
            <path d="M30 54 l-4 8 h8 z" fill={b.color} opacity="0.92"/>
            <path d="M30 62 q4 8 0 16" stroke="rgba(233,30,99,0.4)" strokeWidth="1" fill="none"/>
          </svg>
        </div>))}
      <style>{`@keyframes balloonRise {
        0% { transform: translateY(0) translateX(0); opacity: 0; }
        15% { opacity: 0.9; }
        100% { transform: translateY(-120vh) translateX(var(--drift)); opacity: 0; }
      }`}</style>
    </div>);
}
export function HeroScreen({ onBegin }) {
    const titleRef = useScrollReveal({ y: 40, duration: 1.4 });
    const [showSub, setShowSub] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setShowSub(true), 1600);
        return () => clearTimeout(t);
    }, []);
    return (<section id="hero" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-blush px-6 text-center">
      <div className="pointer-events-none absolute inset-0" style={{
            background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.7), transparent 50%), radial-gradient(circle at 70% 80%, rgba(248,187,208,0.5), transparent 55%)',
        }}/>
      <Petals count={22}/>
      <Sparkles count={30}/>
      <FloatingHearts count={10} subtle/>
      <Butterflies count={4}/>
      <Balloons />

      <div ref={titleRef} className="relative z-10 flex flex-col items-center">
        <p className="mb-4 font-script text-2xl text-blush-700/80 sm:text-3xl">
          a little gift, made just for you
        </p>
        <h1 className="font-display text-6xl leading-[1.05] text-blush-700 drop-shadow-[0_8px_30px_rgba(233,30,99,0.25)] sm:text-8xl md:text-9xl">
          <span className="block">Happy Birthday</span>
          <span className="mt-2 block font-script text-7xl text-gradient-rose sm:text-8xl md:text-9xl">
            Vedu <span className="text-blush-600">❤</span>
          </span>
        </h1>

        <p className={`mt-8 font-display text-xl italic text-blush-700/80 transition-all duration-1000 sm:text-2xl ${showSub ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          Today is all about you.
        </p>

        <button onClick={onBegin} className="btn-premium mt-12 rounded-full bg-gradient-to-r from-blush-600 to-rose-gold px-10 py-4 font-display text-lg tracking-wide text-white shadow-glow-rose" data-cursor="hover">
          Begin Journey
        </button>

        <div className="mt-16 flex flex-col items-center gap-1 text-blush-700/60">
          <span className="text-xs uppercase tracking-[0.4em]">scroll</span>
          <span className="animate-bounce text-lg">↓</span>
        </div>
      </div>
    </section>);
}
