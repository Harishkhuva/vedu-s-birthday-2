import { useCallback, useEffect, useRef, useState } from 'react';
import { Petals, Sparkles } from '@/components/effects';
import { Heart } from 'lucide-react';
const TARGET = 5;
const HUES = ['#E91E63', '#F48FB1', '#F8BBD0', '#B76E79'];
export function CatchHeartsGame({ onContinue }) {
    const containerRef = useRef(null);
    const heartsRef = useRef([]);
    const idRef = useRef(0);
    const rafRef = useRef(0);
    const lastSpawn = useRef(0);
    const lastFrame = useRef(0);
    const [, force] = useState(0);
    const [caught, setCaught] = useState(0);
    const [won, setWon] = useState(false);
    const [showContinue, setShowContinue] = useState(false);
    const spawn = useCallback(() => {
        const c = containerRef.current;
        if (!c)
            return;
        const w = c.clientWidth;
        const size = 64 + Math.random() * 24;
        const h = {
            id: idRef.current++,
            x: Math.random() * (w - size) + size / 2,
            y: -size,
            vx: (Math.random() - 0.5) * 0.8,
            vy: 0.55 + Math.random() * 0.5,
            size,
            hue: HUES[Math.floor(Math.random() * HUES.length)],
            caught: false,
        };
        heartsRef.current.push(h);
    }, []);
    const catchHeart = useCallback((id) => {
        const arr = heartsRef.current;
        const idx = arr.findIndex((h) => h.id === id);
        if (idx === -1)
            return;
        const h = arr[idx];
        if (h.caught)
            return;
        h.caught = true;
        arr.splice(idx, 1);
        setCaught((c) => {
            const next = c + 1;
            if (next >= TARGET) {
                setWon(true);
                setTimeout(() => setShowContinue(true), 1400);
            }
            return next;
        });
    }, []);
    useEffect(() => {
        function loop(t) {
            const c = containerRef.current;
            if (!c) {
                rafRef.current = requestAnimationFrame(loop);
                return;
            }
            const dt = lastFrame.current ? Math.min(40, t - lastFrame.current) : 16;
            lastFrame.current = t;
            const h = c.clientHeight;
            const w = c.clientWidth;
            if (!won && t - lastSpawn.current > 700 && heartsRef.current.length < 4) {
                spawn();
                lastSpawn.current = t;
            }
            let mutated = false;
            for (const heart of heartsRef.current) {
                heart.vy += 0.004 * dt;
                heart.x += heart.vx * (dt / 16);
                heart.y += heart.vy * (dt / 16);
                if (heart.x < heart.size / 2 || heart.x > w - heart.size / 2)
                    heart.vx *= -0.8;
                if (heart.y > h + 40) {
                    heart.caught = true;
                    mutated = true;
                }
            }
            if (mutated)
                heartsRef.current = heartsRef.current.filter((x) => !x.caught);
            force((n) => (n + 1) % 1000000);
            rafRef.current = requestAnimationFrame(loop);
        }
        rafRef.current = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(rafRef.current);
    }, [spawn, won]);
    return (<section id="game" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blush-50 via-blush-100 to-blush-200 px-6 py-20">
      <Petals count={10}/>
      <Sparkles count={20}/>

      <div className="relative z-10 mb-6 text-center">
        <p className="font-script text-2xl text-blush-700/80">a little game</p>
        <h2 className="font-display text-4xl text-blush-700 sm:text-5xl">Catch the Hearts</h2>
        <p className="mt-2 text-blush-700/70">
          Tap {TARGET} floating hearts — they drift slowly, so take your time.
        </p>
      </div>

      <div className="relative z-10 mb-4 flex items-center gap-3 rounded-full glass px-5 py-2 text-blush-700">
        <Heart className="h-5 w-5 fill-blush-600 text-blush-600"/>
        <span className="font-display text-lg tracking-wide">
          {caught} / {TARGET}
        </span>
      </div>

      <div ref={containerRef} className="relative z-10 h-[55vh] w-full max-w-3xl overflow-hidden rounded-3xl glass shadow-premium">
        {won ? (<div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
            <p className="font-display text-4xl text-blush-700 sm:text-5xl">You did it.</p>
            {showContinue && (<p className="font-display text-xl italic text-blush-700/80">
                Now let&rsquo;s continue...
              </p>)}
            {showContinue && (<button onClick={onContinue} className="btn-premium mt-6 rounded-full bg-gradient-to-r from-blush-600 to-rose-gold px-10 py-3 text-white shadow-glow-rose" data-cursor="hover">
                Continue
              </button>)}
          </div>) : (heartsRef.current.map((h) => (<button key={h.id} onClick={() => catchHeart(h.id)} className="absolute grid place-items-center rounded-full transition-transform hover:scale-110" style={{
                left: h.x - h.size * 0.85,
                top: h.y - h.size * 0.85,
                width: h.size * 1.7,
                height: h.size * 1.7,
                filter: `drop-shadow(0 6px 14px ${h.hue}88)`,
            }} data-cursor="hover" aria-label="Catch heart">
              <Heart className="h-[60%] w-[60%] fill-blush-600 text-blush-600" style={{ color: h.hue }}/>
            </button>)))}
      </div>

      {!won && (<p className="relative z-10 mt-4 text-sm text-blush-700/50">
          they drift and bounce — be gentle with them
        </p>)}
    </section>);
}
