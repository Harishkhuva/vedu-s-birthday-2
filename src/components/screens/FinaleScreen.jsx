import { useEffect, useState } from 'react';
import { Aurora, Petals, Sparkles, Butterflies, FloatingHearts } from '@/components/effects';
import { getParticleApi } from '@/components/effects/ParticleCanvas';
const LINES = [
    'Thank you...',
    'for being',
    'one of the most beautiful chapters',
    'of my life.',
];
export function FinaleScreen() {
    const [launched, setLaunched] = useState(false);
    const [showSmile, setShowSmile] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !launched) {
                setLaunched(true);
                launch();
            }
        }, { threshold: 0.5 });
        const el = document.getElementById('finale');
        if (el)
            obs.observe(el);
        return () => obs.disconnect();
    }, [launched]);
    useEffect(() => {
        const t = setTimeout(() => setShowSmile(true), 4200);
        return () => clearTimeout(t);
    }, []);
    function launch() {
        const api = getParticleApi();
        const w = window.innerWidth;
        const h = window.innerHeight;
        api?.confetti(w / 2, h * 0.5, 220);
        api?.hearts(w / 2, h * 0.55, 50);
        let i = 0;
        const fw = setInterval(() => {
            api?.firework(Math.random() * w, Math.random() * h * 0.5 + h * 0.1);
            i += 1;
            if (i > 8)
                clearInterval(fw);
        }, 500);
        // continuous petals handled by Petals component
    }
    return (<section id="finale" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* aurora background */}
      <div className="pointer-events-none absolute inset-0" style={{
            background: 'linear-gradient(180deg, #FFF5F7 0%, #FADADD 40%, #F8BBD0 70%, #FFC0CB 100%)',
        }}/>
      <Aurora />
      <CherryTree />
      <Petals count={28}/>
      <Butterflies count={5}/>
      <Sparkles count={30}/>
      <FloatingHearts count={16} subtle={false}/>

      <div className="relative z-10 flex flex-col items-center">
        <div className="space-y-2 font-display text-3xl leading-snug text-blush-700 sm:text-5xl md:text-6xl">
          {LINES.map((l, i) => (<p key={i} style={{
                opacity: 0,
                animation: `wishIn 1.2s ease ${i * 0.8 + 0.4}s forwards`,
            }}>
              {l}
            </p>))}
        </div>

        <h1 className="mt-8 font-script text-6xl text-gradient-rose sm:text-8xl" style={{
            opacity: 0,
            animation: 'wishIn 1.4s ease 3.6s forwards',
        }}>
          Happy Birthday, Vedu <span className="text-blush-600">❤</span>
        </h1>

        {showSmile && (<div className="mt-10" style={{ opacity: 0, animation: 'wishIn 1.4s ease 0.2s forwards' }}>
            <p className="font-display text-2xl italic text-blush-700/80 sm:text-3xl">
              Smile.
            </p>
            <p className="mt-2 font-display text-xl text-blush-700/70 sm:text-2xl">
              Because today... is your day.
            </p>
          </div>)}
      </div>
    </section>);
}
function CherryTree() {
    return (<div className="pointer-events-none absolute bottom-0 left-1/2 z-0 h-[70vh] w-[80vw] max-w-3xl -translate-x-1/2 opacity-40 sm:opacity-55">
      <svg viewBox="0 0 400 400" className="h-full w-full" preserveAspectRatio="xMidYMax meet">
        {/* trunk */}
        <path d="M195 400 C 198 320 200 280 205 240 C 210 200 200 170 210 140" stroke="#6b1f3a" strokeWidth="14" fill="none" strokeLinecap="round" opacity="0.7"/>
        {/* branches */}
        <path d="M208 180 C 230 160 250 150 270 140" stroke="#6b1f3a" strokeWidth="6" fill="none" opacity="0.7"/>
        <path d="M205 160 C 180 150 160 140 145 125" stroke="#6b1f3a" strokeWidth="6" fill="none" opacity="0.7"/>
        <path d="M210 140 C 220 120 215 110 225 95" stroke="#6b1f3a" strokeWidth="5" fill="none" opacity="0.7"/>
        <path d="M210 140 C 195 120 200 105 190 90" stroke="#6b1f3a" strokeWidth="5" fill="none" opacity="0.7"/>
        {/* blossoms */}
        {Array.from({ length: 60 }).map((_, i) => {
            const cx = 120 + Math.random() * 170;
            const cy = 70 + Math.random() * 110;
            const r = 8 + Math.random() * 10;
            return (<circle key={i} cx={cx} cy={cy} r={r} fill={['#FADADD', '#FFC0CB', '#F8BBD0', '#F48FB1'][i % 4]} opacity={0.75}/>);
        })}
      </svg>
    </div>);
}
