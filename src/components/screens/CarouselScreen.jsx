import { useEffect, useState } from 'react';
import { SectionShell } from '@/components/ui/SectionShell';
import { PhotoPlaceholder } from '@/components/ui/PhotoPlaceholder';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { range, randomBetween } from '@/lib/utils';
const SLIDES = [
    { caption: 'frame one — the light you carry', ratio: 'cinematic' },
    { caption: 'frame two — a quiet kind of joy', ratio: 'cinematic' },
    { caption: 'frame three — somewhere we belong', ratio: 'cinematic' },
    { caption: 'frame four — the way you laugh', ratio: 'cinematic' },
    { caption: 'frame five — kept, gently', ratio: 'cinematic' },
];
const Z = range(SLIDES.length).map(() => randomBetween(0, 1));
export function CarouselScreen() {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    useEffect(() => {
        if (paused)
            return;
        const id = setInterval(() => setActive((a) => (a + 1) % SLIDES.length), 4200);
        return () => clearInterval(id);
    }, [paused]);
    function go(dir) {
        setActive((a) => (a + dir + SLIDES.length) % SLIDES.length);
    }
    return (<SectionShell id="carousel" reveal={false} petals sparkles background={<div className="pointer-events-none absolute inset-0" style={{
                background: 'radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.6), transparent 60%), linear-gradient(180deg, #FFF5F7, #FADADD)',
            }}/>}>
      <div className="mb-10 text-center">
        <p className="font-script text-2xl text-blush-700/80">cinematic</p>
        <h2 className="font-display text-4xl text-blush-700 sm:text-6xl">A Few Frames</h2>
      </div>

      <div className="relative mx-auto h-[42vh] w-full max-w-4xl" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {SLIDES.map((s, i) => {
            const offset = i - active;
            const norm = ((offset + SLIDES.length) % SLIDES.length) - 0;
            const dist = Math.min(Math.abs(norm), Math.abs(norm - SLIDES.length), Math.abs(norm + SLIDES.length));
            const isActive = i === active;
            const scale = isActive ? 1 : 0.78 - dist * 0.08;
            const translateX = offset * 60;
            const opacity = dist > 2 ? 0 : 1 - dist * 0.28;
            const blur = isActive ? 0 : 4 + dist * 2;
            return (<div key={i} className="absolute left-1/2 top-1/2 w-[88%] max-w-2xl" style={{
                    transform: `translate(-50%, -50%) translateX(${translateX}px) scale(${scale})`,
                    opacity,
                    filter: `blur(${blur}px)`,
                    zIndex: Math.round((1 - dist) * 10) + Z[i],
                    transition: 'all 0.9s cubic-bezier(0.22,1,0.36,1)',
                    pointerEvents: isActive ? 'auto' : 'none',
                }}>
              <div className="glass overflow-hidden rounded-3xl p-2 shadow-premium">
                <div className="overflow-hidden rounded-2xl">
                  <PhotoPlaceholder ratio={s.ratio} subtle className="transition-transform duration-[6000ms] ease-out"/>
                </div>
                <p className="py-4 text-center font-display text-lg italic text-blush-700">
                  {s.caption}
                </p>
              </div>
            </div>);
        })}
      </div>

      <div className="mt-10 flex items-center justify-center gap-6">
        <button onClick={() => go(-1)} className="btn-premium grid h-12 w-12 place-items-center rounded-full glass text-blush-700" aria-label="Previous" data-cursor="hover">
          <ChevronLeft className="h-6 w-6"/>
        </button>
        <div className="flex items-center gap-2">
          {SLIDES.map((_, i) => (<button key={i} onClick={() => setActive(i)} aria-label={`Go to frame ${i + 1}`} data-cursor="hover" className="h-2.5 rounded-full transition-all duration-300" style={{
                width: i === active ? 28 : 10,
                background: i === active ? '#E91E63' : 'rgba(233,30,99,0.3)',
            }}/>))}
        </div>
        <button onClick={() => go(1)} className="btn-premium grid h-12 w-12 place-items-center rounded-full glass text-blush-700" aria-label="Next" data-cursor="hover">
          <ChevronRight className="h-6 w-6"/>
        </button>
      </div>
    </SectionShell>);
}
